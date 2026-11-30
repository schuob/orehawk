/**
 * Orehawk's music, composed in code and synthesised live with WebAudio: a
 * small step sequencer driving simple synth voices. No samples or recordings.
 *
 * - Title theme: calm D minor pads, a slow delayed arpeggio and a soft sub.
 * - Match theme: A minor at 120 BPM, with bass line, drums, chord stabs and a lead.
 * - Short end jingles for victory and defeat.
 *
 * Tracks loop seamlessly because every note time comes from one running step
 * clock. Switching tracks crossfades the old one out and the new one in.
 */

export type TrackName = 'title' | 'match' | 'none';

const STORE = 'orehawk.music';
const FADE = 1.6;

function hz(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

interface Voices {
  ctx: AudioContext;
  noise: AudioBuffer;
}

/** A gain envelope: fast attack to peak, hold, exponential release. */
function envGain(ctx: AudioContext, out: AudioNode, t: number, attack: number, peak: number, hold: number, release: number): GainNode {
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.linearRampToValueAtTime(peak, t + attack);
  g.gain.setValueAtTime(peak, t + attack + hold);
  g.gain.exponentialRampToValueAtTime(0.0001, t + attack + hold + release);
  g.connect(out);
  return g;
}

function osc(ctx: AudioContext, type: OscillatorType, freq: number, t: number, stop: number, out: AudioNode, detune = 0): OscillatorNode {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.detune.value = detune;
  o.connect(out);
  o.start(t);
  o.stop(stop);
  return o;
}

function noiseSrc(v: Voices, t: number, dur: number, out: AudioNode): void {
  const s = v.ctx.createBufferSource();
  s.buffer = v.noise;
  s.connect(out);
  s.start(t, Math.random() * 0.8);
  s.stop(t + dur + 0.02);
}

function pad(v: Voices, out: AudioNode, t: number, notes: number[], dur: number, level: number): void {
  const { ctx } = v;
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.setValueAtTime(700, t);
  f.frequency.linearRampToValueAtTime(1300, t + dur * 0.5);
  f.frequency.linearRampToValueAtTime(800, t + dur);
  f.Q.value = 0.4;
  const g = envGain(ctx, out, t, 1.6, level / notes.length, Math.max(0, dur - 1.6), 2.2);
  f.connect(g);
  const end = t + dur + 2.4;
  for (const n of notes) {
    osc(ctx, 'sawtooth', hz(n), t, end, f, -9);
    osc(ctx, 'sawtooth', hz(n), t, end, f, 9);
  }
}

function bell(v: Voices, out: AudioNode, send: AudioNode, t: number, n: number, level: number, decay: number): void {
  const { ctx } = v;
  const g = envGain(ctx, out, t, 0.008, level, 0, decay);
  g.connect(send);
  osc(ctx, 'triangle', hz(n), t, t + decay + 0.1, g);
  const g2 = envGain(ctx, out, t, 0.004, level * 0.25, 0, decay * 0.5);
  g2.connect(send);
  osc(ctx, 'sine', hz(n + 12), t, t + decay + 0.1, g2);
}

function sub(v: Voices, out: AudioNode, t: number, n: number, dur: number, level: number): void {
  const g = envGain(v.ctx, out, t, 1.0, level, Math.max(0, dur - 1), 1.5);
  osc(v.ctx, 'sine', hz(n), t, t + dur + 1.7, g);
}

function bass(v: Voices, out: AudioNode, t: number, n: number, len: number): void {
  const { ctx } = v;
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.Q.value = 5;
  f.frequency.setValueAtTime(220, t);
  f.frequency.linearRampToValueAtTime(1400, t + 0.012);
  f.frequency.exponentialRampToValueAtTime(260, t + len);
  const g = envGain(ctx, out, t, 0.005, 0.2, len * 0.5, len * 0.6);
  f.connect(g);
  osc(ctx, 'sawtooth', hz(n), t, t + len * 1.3, f);
  osc(ctx, 'square', hz(n - 12), t, t + len * 1.3, f);
}

function kick(v: Voices, out: AudioNode, t: number): void {
  const { ctx } = v;
  const g = envGain(ctx, out, t, 0.002, 0.85, 0.02, 0.3);
  const o = osc(ctx, 'sine', 150, t, t + 0.4, g);
  o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 3000;
  hp.connect(envGain(ctx, out, t, 0.001, 0.12, 0, 0.015));
  noiseSrc(v, t, 0.03, hp);
}

function snare(v: Voices, out: AudioNode, t: number, level = 1): void {
  const { ctx } = v;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = 1900;
  bp.Q.value = 0.7;
  bp.connect(envGain(ctx, out, t, 0.002, 0.32 * level, 0.01, 0.15));
  noiseSrc(v, t, 0.2, bp);
  const o = osc(ctx, 'triangle', 210, t, t + 0.12, envGain(ctx, out, t, 0.002, 0.16 * level, 0, 0.08));
  o.frequency.exponentialRampToValueAtTime(150, t + 0.08);
}

function hat(v: Voices, out: AudioNode, t: number, open: boolean, level: number): void {
  const { ctx } = v;
  const hp = ctx.createBiquadFilter();
  hp.type = 'highpass';
  hp.frequency.value = 7600;
  hp.connect(envGain(ctx, out, t, 0.001, level, 0, open ? 0.22 : 0.04));
  noiseSrc(v, t, open ? 0.26 : 0.06, hp);
}

function stab(v: Voices, out: AudioNode, send: AudioNode, t: number, notes: number[]): void {
  const { ctx } = v;
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.Q.value = 2;
  f.frequency.setValueAtTime(3200, t);
  f.frequency.exponentialRampToValueAtTime(700, t + 0.2);
  const g = envGain(ctx, out, t, 0.004, 0.11, 0.03, 0.18);
  g.connect(send);
  f.connect(g);
  for (const n of notes) {
    osc(ctx, 'square', hz(n), t, t + 0.3, f, -6);
    osc(ctx, 'sawtooth', hz(n), t, t + 0.3, f, 6);
  }
}

function lead(v: Voices, out: AudioNode, send: AudioNode, t: number, n: number, len: number): void {
  const { ctx } = v;
  const f = ctx.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 2600;
  f.Q.value = 1;
  const g = envGain(ctx, out, t, 0.01, 0.075, Math.max(0, len - 0.06), 0.12);
  g.connect(send);
  f.connect(g);
  const o1 = osc(ctx, 'square', hz(n), t, t + len + 0.2, f);
  const o2 = osc(ctx, 'sawtooth', hz(n), t, t + len + 0.2, f, 8);
  // A touch of delayed vibrato on held notes.
  if (len > 0.3) {
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 5.5;
    const depth = ctx.createGain();
    depth.gain.setValueAtTime(0, t);
    depth.gain.linearRampToValueAtTime(12, t + len);
    lfo.connect(depth);
    depth.connect(o1.detune);
    depth.connect(o2.detune);
    lfo.start(t);
    lfo.stop(t + len + 0.2);
  }
}

/** A feedback echo: returns the input node to send into. */
function echo(ctx: AudioContext, out: AudioNode, time: number, feedback: number, wet: number): GainNode {
  const input = ctx.createGain();
  const d = ctx.createDelay(2);
  d.delayTime.value = time;
  const fb = ctx.createGain();
  fb.gain.value = feedback;
  const lp = ctx.createBiquadFilter();
  lp.type = 'lowpass';
  lp.frequency.value = 2400;
  const w = ctx.createGain();
  w.gain.value = wet;
  input.connect(d);
  d.connect(lp);
  lp.connect(fb);
  fb.connect(d);
  lp.connect(w);
  w.connect(out);
  return input;
}

interface Track {
  bpm: number;
  /** Sixteenth-note steps per loop. */
  steps: number;
  play(step: number, t: number): void;
}

/** Calm title theme in D minor, 70 BPM, 8 bars: pads, slow arpeggio, sub. */
function titleTrack(v: Voices, out: AudioNode): Track {
  const bpm = 70;
  const step = 15 / bpm;
  const send = echo(v.ctx, out, step * 3, 0.42, 0.4);
  const chords = [
    { pad: [57, 60, 64, 65], root: 38, arp: [62, 65, 69, 72, 76, 77] },
    { pad: [53, 57, 62, 65], root: 34, arp: [58, 62, 65, 69, 72, 74] },
    { pad: [53, 57, 58, 62], root: 31, arp: [55, 58, 62, 65, 69, 70] },
    { pad: [55, 57, 62, 64], root: 33, arp: [57, 62, 64, 67, 69, 73] },
  ];
  const pattern = [0, 2, 4, 2, 3, 1, 2, -1, 0, 2, 4, 5, 4, 2, 1, -1];
  return {
    bpm,
    steps: 128,
    play(s, t) {
      const c = chords[Math.floor(s / 32) % 4];
      if (!c) return;
      const inChord = s % 32;
      if (inChord === 0) {
        pad(v, out, t, c.pad, step * 32, 0.16);
        sub(v, out, t, c.root, step * 32, 0.1);
      }
      if (s % 2 === 0) {
        const p = pattern[(inChord / 2) % 16] ?? -1;
        const n = c.arp[p];
        if (p >= 0 && n !== undefined) bell(v, out, send, t, n, 0.07, 1.1);
      }
      // A high shimmer note every four bars.
      if (s % 64 === 40) bell(v, out, send, t, (c.arp[5] ?? 72) + 12, 0.035, 2.2);
    },
  };
}

/** Driving match theme in A minor, 120 BPM, 8 bars. */
function matchTrack(v: Voices, out: AudioNode): Track {
  const bpm = 120;
  const step = 15 / bpm;
  const send = echo(v.ctx, out, step * 3, 0.3, 0.28);
  const drums = v.ctx.createGain();
  drums.gain.value = 0.9;
  drums.connect(out);
  // Am F C G | Am F G E
  const roots = [45, 41, 48, 43, 45, 41, 43, 40];
  const stabs = [
    [57, 60, 64],
    [57, 60, 65],
    [55, 60, 64],
    [55, 59, 62],
    [57, 60, 64],
    [57, 60, 65],
    [55, 59, 62],
    [56, 59, 64],
  ];
  const bassPat = [0, 0, 12, 0, 0, 12, 0, 7];
  // Lead line for bars 5-8: [step within the 4 bars, midi note, length in steps].
  const melody: [number, number, number][] = [
    [0, 76, 2], [2, 74, 2], [4, 72, 2], [6, 69, 4], [12, 72, 2], [14, 74, 2],
    [16, 77, 4], [20, 76, 2], [22, 72, 2], [24, 69, 6], [30, 72, 2],
    [32, 74, 2], [34, 71, 2], [36, 67, 4], [40, 74, 2], [42, 76, 2], [44, 79, 4],
    [48, 80, 6], [54, 76, 2], [56, 74, 2], [58, 71, 2], [60, 68, 4],
  ];
  const mel = new Map<number, [number, number]>();
  for (const [s, n, l] of melody) mel.set(s, [n, l]);
  return {
    bpm,
    steps: 128,
    play(s, t) {
      const bar = Math.floor(s / 16);
      const b = s % 16;
      const root = roots[bar] ?? 45;
      // Drums.
      if (b === 0 || b === 8 || (b === 11 && bar % 2 === 1) || (b === 14 && bar === 7)) kick(v, drums, t);
      if (b === 4 || b === 12) snare(v, drums, t);
      if (bar === 7 && b >= 13) snare(v, drums, t, 0.55 + (b - 13) * 0.2);
      if (b % 2 === 0) hat(v, drums, t, b === 14 && bar % 2 === 0, 0.07);
      else if (bar >= 4) hat(v, drums, t, false, 0.035);
      // Bass on eighths, with octave pops.
      if (b % 2 === 0) bass(v, out, t, root + (bassPat[b / 2] ?? 0), step * 1.7);
      if (b === 15 && bar % 2 === 1) bass(v, out, t, root + 12, step * 0.9);
      // Syncopated chord stabs; fewer under the lead.
      const chord = stabs[bar];
      if (chord && (bar < 4 ? b === 2 || b === 7 || b === 10 : b === 2)) stab(v, out, send, t, chord);
      if (bar >= 4) {
        const m = mel.get(s - 64);
        if (m) lead(v, out, send, t, m[0], m[1] * step);
      }
    },
  };
}

interface Inst {
  name: TrackName;
  track: Track;
  gain: GainNode;
  step: number;
  next: number;
  stopAt: number;
}

export class Music {
  private ctx: AudioContext | null = null;
  private bus: GainNode | null = null;
  private voices: Voices | null = null;
  private want: TrackName | 'end' = 'none';
  private insts: Inst[] = [];
  private timer: ReturnType<typeof setInterval> | null = null;
  private endTimer: ReturnType<typeof setTimeout> | null = null;
  private vol = 0.6;
  private muted = false;
  onChange: (() => void) | null = null;

  constructor() {
    try {
      const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(STORE);
      if (raw) {
        const s = JSON.parse(raw) as { vol?: unknown; muted?: unknown };
        if (typeof s.vol === 'number' && s.vol >= 0 && s.vol <= 1) this.vol = s.vol;
        if (typeof s.muted === 'boolean') this.muted = s.muted;
      }
    } catch {
      // Storage unavailable: keep defaults.
    }
  }

  /** Music is not muted with N. */
  get enabled(): boolean {
    return !this.muted;
  }

  /** Music volume, 0 to 1. */
  get volume(): number {
    return this.vol;
  }

  /** Called once audio is unlocked by the first key press or click. */
  attach(ctx: AudioContext, bus: GainNode, noise: AudioBuffer): void {
    if (this.ctx === ctx) return;
    this.ctx = ctx;
    this.bus = bus;
    this.voices = { ctx, noise };
    this.applyGain(0);
    const w = this.want;
    if (w === 'title' || w === 'match') this.start(w);
  }

  toggleMute(): void {
    this.muted = !this.muted;
    this.changed();
  }

  setVolume(v: number): void {
    this.vol = Math.max(0, Math.min(1, Math.round(v * 100) / 100));
    if (this.vol > 0 && this.muted) this.muted = false;
    this.changed();
  }

  private changed(): void {
    this.applyGain(0.05);
    try {
      localStorage.setItem(STORE, JSON.stringify({ vol: this.vol, muted: this.muted }));
    } catch {
      // Ignore storage errors.
    }
    this.onChange?.();
  }

  private applyGain(tc: number): void {
    if (!this.ctx || !this.bus) return;
    const g = this.muted ? 0 : this.vol * this.vol * 0.9;
    if (tc > 0) this.bus.gain.setTargetAtTime(g, this.ctx.currentTime, tc);
    else this.bus.gain.value = g;
  }

  /** Switch to a track, crossfading from whatever is playing. */
  play(name: TrackName): void {
    if (this.endTimer) {
      clearTimeout(this.endTimer);
      this.endTimer = null;
    }
    if (this.want === name) return;
    this.want = name;
    if (this.ctx) this.start(name);
  }

  /** Victory or defeat: fade the match out, play a short jingle, then bring the title theme back. */
  jingle(won: boolean): void {
    if (this.endTimer) clearTimeout(this.endTimer);
    if (!this.ctx || !this.voices || !this.bus) {
      this.want = 'title';
      return;
    }
    this.want = 'end';
    this.start('none');
    const v = this.voices;
    const t = this.ctx.currentTime + 0.25;
    const out = this.ctx.createGain();
    out.gain.value = 1;
    out.connect(this.bus);
    const send = echo(this.ctx, out, 0.24, 0.35, 0.35);
    if (won) {
      [72, 76, 79, 84].forEach((n, i) => lead(v, out, send, t + i * 0.11, n, i === 3 ? 0.9 : 0.1));
      pad(v, out, t + 0.33, [60, 64, 67, 72, 76], 2.2, 0.22);
      sub(v, out, t + 0.33, 36, 2.2, 0.14);
      kick(v, out, t + 0.33);
      hat(v, out, t + 0.33, true, 0.08);
      bell(v, out, send, t + 0.9, 88, 0.05, 2.2);
    } else {
      [69, 67, 64].forEach((n, i) => bell(v, out, send, t + i * 0.36, n, 0.09, 1.2));
      pad(v, out, t + 1.0, [57, 60, 64], 2.6, 0.2);
      sub(v, out, t + 1.0, 33, 2.6, 0.14);
    }
    this.endTimer = setTimeout(() => {
      this.endTimer = null;
      if (this.want === 'end') {
        this.want = 'title';
        this.start('title');
      }
    }, 5200);
  }

  private start(name: TrackName): void {
    const ctx = this.ctx;
    const v = this.voices;
    const bus = this.bus;
    if (!ctx || !v || !bus) return;
    const now = ctx.currentTime;
    for (const i of this.insts) {
      if (i.stopAt !== Infinity) continue;
      i.gain.gain.cancelScheduledValues(now);
      i.gain.gain.setValueAtTime(i.gain.gain.value, now);
      i.gain.gain.linearRampToValueAtTime(0.0001, now + FADE);
      i.stopAt = now + FADE + 0.1;
    }
    if (name !== 'none') {
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, now);
      // The match theme has drums and runs hotter; level it with the title theme.
      gain.gain.linearRampToValueAtTime(name === 'match' ? 0.7 : 1, now + FADE);
      gain.connect(bus);
      const track = name === 'title' ? titleTrack(v, gain) : matchTrack(v, gain);
      this.insts.push({ name, track, gain, step: 0, next: now + 0.1, stopAt: Infinity });
    }
    if (!this.timer) this.timer = setInterval(() => this.schedule(), 40);
    this.schedule();
  }

  private schedule(): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    let w = 0;
    for (const i of this.insts) {
      if (now > i.stopAt) {
        const g = i.gain;
        setTimeout(() => g.disconnect(), 3000);
        continue;
      }
      this.insts[w++] = i;
      // After the tab was in the background, skip ahead rather than cramming notes in.
      if (i.next < now - 0.1) i.next = now + 0.05;
      const dt = 15 / i.track.bpm;
      while (i.next < now + 0.25 && i.next < i.stopAt) {
        i.track.play(i.step % i.track.steps, i.next);
        i.step++;
        i.next += dt;
      }
    }
    this.insts.length = w;
    if (w === 0 && this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }
}
