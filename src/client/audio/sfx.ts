import { Music } from './music';

type Ctx = AudioContext;

/**
 * Sound effects, and the audio graph: sfx bus and music bus mix into the
 * master gain (the M toggle), then a compressor. Audio starts on the first
 * key press or click.
 */
export class Sfx {
  private ctx: Ctx | null = null;
  /** Master gain; M mutes it. */
  private main: GainNode | null = null;
  /** Bus all sound effects play through. */
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private noise: AudioBuffer | null = null;
  readonly music = new Music();
  private engineOsc: OscillatorNode | null = null;
  private engineOsc2: OscillatorNode | null = null;
  private engineGain: GainNode | null = null;
  private engineFilter: BiquadFilterNode | null = null;
  private last = new Map<string, number>();
  private on = false;
  onChange: ((on: boolean) => void) | null = null;

  get enabled(): boolean {
    return this.on;
  }

  unlock(): void {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') void this.ctx.resume();
      return;
    }
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;
    this.main = ctx.createGain();
    this.main.gain.value = 0.5;
    const comp = ctx.createDynamicsCompressor();
    this.main.connect(comp).connect(ctx.destination);
    this.master = ctx.createGain();
    this.master.connect(this.main);
    this.musicBus = ctx.createGain();
    this.musicBus.connect(this.main);
    const len = ctx.sampleRate;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    let s = 12345;
    for (let i = 0; i < len; i++) {
      s = (s * 16807) % 2147483647;
      d[i] = (s / 2147483647) * 2 - 1;
    }
    this.on = true;
    this.music.attach(ctx, this.musicBus, this.noise);
    this.onChange?.(true);
  }

  toggle(): void {
    if (!this.ctx) {
      this.unlock();
      return;
    }
    this.on = !this.on;
    if (this.main) this.main.gain.setTargetAtTime(this.on ? 0.5 : 0, this.ctx.currentTime, 0.02);
    this.onChange?.(this.on);
  }

  private ok(key: string, gapMs: number): Ctx | null {
    const ctx = this.ctx;
    if (!ctx || !this.on || !this.master) return null;
    const now = ctx.currentTime * 1000;
    if (now - (this.last.get(key) ?? -1e9) < gapMs) return null;
    this.last.set(key, now);
    return ctx;
  }

  private env(ctx: Ctx, peak: number, attack: number, decay: number, t0 = ctx.currentTime): GainNode {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
    if (this.master) g.connect(this.master);
    return g;
  }

  private tone(ctx: Ctx, type: OscillatorType, f0: number, f1: number, peak: number, dur: number, delay = 0): void {
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(f0, t0);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    o.connect(this.env(ctx, peak, 0.005, dur, t0));
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }

  private burst(ctx: Ctx, freq: number, q: number, peak: number, dur: number, type: BiquadFilterType = 'lowpass', sweepTo = 0): void {
    if (!this.noise) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, ctx.currentTime);
    if (sweepTo > 0) f.frequency.exponentialRampToValueAtTime(sweepTo, ctx.currentTime + dur);
    f.Q.value = q;
    src.connect(f).connect(this.env(ctx, peak, 0.004, dur));
    src.start(ctx.currentTime, Math.random() * 0.5);
    src.stop(ctx.currentTime + dur + 0.05);
  }

  shot(vol = 1): void {
    const ctx = this.ok('shot', 60);
    if (!ctx) return;
    this.tone(ctx, 'square', 900, 260, 0.08 * vol, 0.08);
    this.burst(ctx, 3000, 0.8, 0.05 * vol, 0.05, 'highpass');
  }

  laser(vol = 1): void {
    const ctx = this.ok('laser', 45);
    if (!ctx) return;
    this.tone(ctx, 'sawtooth', 1500 + Math.random() * 300, 500, 0.035 * vol, 0.09);
  }

  explosion(size: number, vol = 1): void {
    const ctx = this.ok('boom' + (size > 1.2 ? 'L' : 'S'), 70);
    if (!ctx) return;
    const v = Math.min(1, vol);
    this.burst(ctx, 900 * size, 0.7, 0.5 * v * Math.min(1.3, size), 0.35 + 0.35 * size, 'lowpass', 80);
    this.tone(ctx, 'sine', 110, 35, 0.4 * v * Math.min(1.2, size), 0.3 + 0.25 * size);
  }

  /** Short airburst thump for flak shells. */
  flak(vol = 1): void {
    const ctx = this.ok('flak', 60);
    if (!ctx) return;
    const v = Math.min(1, vol);
    this.burst(ctx, 1400, 0.8, 0.22 * v, 0.16, 'lowpass', 200);
    this.tone(ctx, 'sine', 180, 60, 0.18 * v, 0.12);
  }

  pickup(): void {
    const ctx = this.ok('pick', 80);
    if (!ctx) return;
    this.tone(ctx, 'triangle', 440, 660, 0.15, 0.09);
    this.tone(ctx, 'triangle', 660, 990, 0.15, 0.12, 0.08);
  }

  drop(): void {
    const ctx = this.ok('drop', 80);
    if (!ctx) return;
    this.tone(ctx, 'triangle', 660, 440, 0.15, 0.09);
    this.tone(ctx, 'triangle', 440, 300, 0.15, 0.14, 0.08);
  }

  claim(good: boolean): void {
    const ctx = this.ok('claim', 200);
    if (!ctx) return;
    const notes = good ? [523, 659, 784, 1047] : [440, 370, 311];
    notes.forEach((f, i) => this.tone(ctx, 'triangle', f, f * 1.01, 0.16, 0.16, i * 0.09));
  }

  alert(): void {
    const ctx = this.ok('alert', 600);
    if (!ctx) return;
    for (let i = 0; i < 2; i++) {
      this.tone(ctx, 'square', 880, 880, 0.08, 0.12, i * 0.28);
      this.tone(ctx, 'square', 660, 660, 0.08, 0.12, i * 0.28 + 0.14);
    }
  }

  blip(good: boolean): void {
    const ctx = this.ok('blip' + good, 150);
    if (!ctx) return;
    if (good) this.tone(ctx, 'sine', 880, 1320, 0.12, 0.12);
    else this.tone(ctx, 'square', 200, 150, 0.08, 0.15);
  }

  engine(mode: 'fly' | 'walker' | 'off', speed: number, hauling: boolean): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    if (!this.engineOsc) {
      this.engineOsc = ctx.createOscillator();
      this.engineOsc2 = ctx.createOscillator();
      this.engineOsc.type = 'sawtooth';
      this.engineOsc2.type = 'triangle';
      this.engineFilter = ctx.createBiquadFilter();
      this.engineFilter.type = 'lowpass';
      this.engineFilter.Q.value = 2;
      this.engineGain = ctx.createGain();
      this.engineGain.gain.value = 0;
      this.engineOsc.connect(this.engineFilter);
      this.engineOsc2.connect(this.engineFilter);
      this.engineFilter.connect(this.engineGain).connect(this.master);
      this.engineOsc.start();
      this.engineOsc2.start();
    }
    const t = ctx.currentTime;
    const base = mode === 'fly' ? 70 + speed * 30 + (hauling ? -8 : 0) : 45 + speed * 10;
    this.engineOsc.frequency.setTargetAtTime(base, t, 0.1);
    this.engineOsc2?.frequency.setTargetAtTime(base * 2.01, t, 0.1);
    this.engineFilter?.frequency.setTargetAtTime(mode === 'fly' ? 380 + speed * 500 : 220, t, 0.1);
    const g = mode === 'off' ? 0 : mode === 'fly' ? 0.045 + speed * 0.03 : 0.02 + speed * 0.03;
    this.engineGain?.gain.setTargetAtTime(this.on ? g : 0, t, 0.08);
  }
}
