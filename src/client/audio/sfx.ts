import type { EngineMode, EngineSound } from './engine-kit';
import { DEMO_SECONDS, type EngineId, type EngineVariant, demoFlight, engineVariant, initialEngine, nextEngine, saveEngine } from './engine-variants';
import { Music } from './music';
import { type WeaponKind, WeaponSfx } from './weapons';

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
  private jet: EngineSound | null = null;
  /** Title-screen audition of the engine (V), separate from the in-game engine. */
  private demo: EngineSound | null = null;
  private engineId: EngineId = initialEngine();
  private weapons: WeaponSfx | null = null;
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
    if (this.weapons) this.weapons.enabled = this.on;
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

  /**
   * One weapon shot. vol 0..1 already includes distance from the camera; pan -1..1.
   * Silent while sound is muted (M).
   */
  weapon(kind: WeaponKind, vol: number, pan = 0): void {
    const ctx = this.ctx;
    if (!ctx || !this.on || !this.master || !this.noise) return;
    if (!this.weapons) this.weapons = new WeaponSfx(ctx, this.master, this.noise);
    this.weapons.enabled = this.on;
    this.weapons.fire(kind, vol, pan);
  }

  explosion(size: number, vol = 1): void {
    const ctx = this.ok('boom' + (size > 1.2 ? 'L' : 'S'), 70);
    if (!ctx) return;
    const v = Math.min(1, vol);
    this.burst(ctx, 900 * size, 0.7, 0.5 * v * Math.min(1.3, size), 0.35 + 0.35 * size, 'lowpass', 80);
    this.tone(ctx, 'sine', 110, 35, 0.4 * v * Math.min(1.2, size), 0.3 + 0.25 * size);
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

  /** The jet engine sound in use. */
  get engineVariant(): EngineVariant {
    return engineVariant(this.engineId);
  }

  /** Switch to the next engine sound (V). The old one fades out; the new one starts next frame. */
  cycleEngine(): EngineVariant {
    this.engineId = nextEngine(this.engineId);
    saveEngine(this.engineId);
    this.jet?.dispose();
    this.jet = null;
    return this.engineVariant;
  }

  /** Player jet engine, called every frame. */
  engine(mode: EngineMode, speed: number, hauling: boolean): void {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;
    if (!this.jet) {
      if (mode === 'off') return;
      this.jet = this.engineVariant.create(ctx, this.master);
    }
    this.jet.set(mode, speed, hauling, this.on);
  }

  /** Play a short rev of the current engine sound (for picking one on the title screen). */
  engineDemo(): void {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.on) return;
    this.demo?.dispose();
    const d = this.engineVariant.create(ctx, this.master);
    this.demo = d;
    const t0 = ctx.currentTime + 0.05;
    for (let t = 0; t <= DEMO_SECONDS; t += 1 / 60) {
      const [mode, speed] = demoFlight(t);
      d.set(mode, speed, false, true, t0 + t);
    }
    d.set('off', 0, false, true, t0 + DEMO_SECONDS);
    d.dispose(t0 + DEMO_SECONDS + 1.2);
  }
}
