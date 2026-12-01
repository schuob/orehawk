/**
 * Weapon fire sounds: one synthesised voice per shot, each weapon with its own character.
 *
 *  - cannon (your jet): a short soft "thup", a sine dropping in pitch plus a puff of band-passed noise;
 *  - rival (the other jet): the same cannon, a little lower and from where that jet is;
 *  - drone: a small soft "plink";
 *  - scout: a light, dry tick;
 *  - crawler: a deep thump, a low sine drop with a short rumbling noise tail;
 *  - flak: an airy "pff" at launch and a soft pop when the shell bursts.
 *
 * Everything is low-passed (nothing bright above ~4 kHz) and goes through one weapons bus with a
 * gentle compressor, so heavy fire evens out instead of piling up. Each weapon has a minimum gap
 * between shots and a voice cap, and there is a cap on all land-unit voices together. Every shot
 * varies a little in pitch and level, and gets quieter with distance from the camera.
 */

export type WeaponKind = 'cannon' | 'rival' | 'drone' | 'scout' | 'crawler' | 'flak';

export const WEAPON_KINDS: readonly WeaponKind[] = ['cannon', 'rival', 'drone', 'scout', 'crawler', 'flak'];

interface WeaponSpec {
  /** Minimum seconds between two shots of this weapon. */
  gap: number;
  /** Most voices of this weapon sounding at once. */
  max: number;
  /** How long one voice lasts (s), for voice counting. */
  dur: number;
  /** Peak level at full volume, before the bus. */
  level: number;
  /** Random pitch spread, as a fraction (0.06 = ±6%). */
  pitchVar: number;
  /** True for your own jet: not counted against the shared cap, so your gun never goes quiet. */
  own?: boolean;
}

export const WEAPON_SPECS: Record<WeaponKind, WeaponSpec> = {
  cannon: { gap: 0.06, max: 3, dur: 0.16, level: 0.34, pitchVar: 0.05, own: true },
  rival: { gap: 0.08, max: 2, dur: 0.16, level: 0.3, pitchVar: 0.05 },
  drone: { gap: 0.09, max: 2, dur: 0.08, level: 0.28, pitchVar: 0.08 },
  scout: { gap: 0.07, max: 3, dur: 0.07, level: 0.42, pitchVar: 0.08 },
  crawler: { gap: 0.14, max: 2, dur: 0.4, level: 0.75, pitchVar: 0.06 },
  flak: { gap: 0.1, max: 3, dur: 0.42, level: 0.3, pitchVar: 0.07 },
};

/** Most land-unit and rival-jet voices sounding at once, all weapons together. */
export const SHARED_VOICES = 8;

/** Quieter than this (after distance) and the shot isn't played at all. */
const MIN_VOL = 0.03;

/**
 * Loudness by distance (world units) from the camera's focus: full at the centre, half at about
 * the edge of the screen's short side, and silent by 30 units, smoothly.
 */
export function falloff(d: number): number {
  if (!Number.isFinite(d)) return 0;
  const a = Math.abs(d);
  const near = 1 / (1 + (a / 10) ** 2);
  const t = Math.max(0, Math.min(1, (30 - a) / 10));
  return near * t * t * (3 - 2 * t);
}

/** Stereo position for a sound dx world units right of the camera's focus (kept gentle). */
export function panFor(dx: number): number {
  if (!Number.isFinite(dx)) return 0;
  return Math.max(-1, Math.min(1, dx / 18)) * 0.5;
}

/** Level and pitch for one shot; r1 and r2 are random numbers in 0..1. Always finite. */
export function shotParams(kind: WeaponKind, vol: number, r1: number, r2: number): { gain: number; pitch: number } {
  const s = WEAPON_SPECS[kind];
  const v = Number.isFinite(vol) ? Math.max(0, Math.min(1, vol)) : 0;
  const a = Number.isFinite(r1) ? Math.max(0, Math.min(1, r1)) : 0.5;
  const b = Number.isFinite(r2) ? Math.max(0, Math.min(1, r2)) : 0.5;
  return { gain: s.level * v * (0.88 + 0.24 * b), pitch: 1 + (a * 2 - 1) * s.pitchVar };
}

/** Decides whether a shot may start a voice now: per-weapon gap and cap, plus the shared cap. */
export class VoiceGate {
  private ends = new Map<WeaponKind, number[]>();
  private last = new Map<WeaponKind, number>();

  admit(kind: WeaponKind, now: number): boolean {
    if (!Number.isFinite(now)) return false;
    const s = WEAPON_SPECS[kind];
    if (now - (this.last.get(kind) ?? Number.NEGATIVE_INFINITY) < s.gap) return false;
    this.prune(now);
    const mine = this.ends.get(kind) ?? [];
    if (mine.length >= s.max) return false;
    if (!s.own && this.shared(now) >= SHARED_VOICES) return false;
    mine.push(now + s.dur);
    this.ends.set(kind, mine);
    this.last.set(kind, now);
    return true;
  }

  /** Voices of one weapon still sounding. */
  active(kind: WeaponKind, now: number): number {
    this.prune(now);
    return this.ends.get(kind)?.length ?? 0;
  }

  /** Voices counted against the shared cap (everything but your own jet). */
  shared(now: number): number {
    this.prune(now);
    let n = 0;
    for (const [k, e] of this.ends) if (!WEAPON_SPECS[k].own) n += e.length;
    return n;
  }

  private prune(now: number): void {
    for (const [k, e] of this.ends) {
      const keep = e.filter((t) => t > now);
      if (keep.length !== e.length) this.ends.set(k, keep);
    }
  }
}

interface Voice {
  out: GainNode;
  tail: AudioNode;
  parts: number;
}

/** The weapons bus and the synth voices. */
export class WeaponSfx {
  /** False while sound is muted (M): no voices are made at all. */
  enabled = true;
  private bus: GainNode;
  private gate = new VoiceGate();

  constructor(
    private ctx: BaseAudioContext,
    dest: AudioNode,
    private noise: AudioBuffer,
    private rand: () => number = Math.random,
  ) {
    // Overall weapons level: sits under the music (see the offline level check in the notes).
    this.bus = ctx.createGain();
    this.bus.gain.value = 0.2;
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 5000;
    soft.Q.value = 0.5;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.knee.value = 12;
    comp.ratio.value = 3;
    comp.attack.value = 0.003;
    comp.release.value = 0.15;
    this.bus.connect(soft).connect(comp).connect(dest);
  }

  /** Fire one shot. vol 0..1 (already including distance), pan -1..1. Returns true if it played. */
  fire(kind: WeaponKind, vol: number, pan = 0): boolean {
    if (!this.enabled) return false;
    const { gain, pitch } = shotParams(kind, vol, this.rand(), this.rand());
    if (!(gain >= WEAPON_SPECS[kind].level * MIN_VOL)) return false;
    const t = this.ctx.currentTime;
    if (!this.gate.admit(kind, t)) return false;
    const out = this.ctx.createGain();
    out.gain.value = gain;
    let tail: AudioNode = out;
    const p = Number.isFinite(pan) ? Math.max(-1, Math.min(1, pan)) : 0;
    if (p !== 0 && 'createStereoPanner' in this.ctx) {
      const sp = this.ctx.createStereoPanner();
      sp.pan.value = p;
      out.connect(sp);
      tail = sp;
    }
    tail.connect(this.bus);
    // Unhook the voice's own nodes once its last part has finished, so long matches don't pile up nodes.
    const v: Voice = { out, tail, parts: 0 };
    const t0 = t + 0.005;
    switch (kind) {
      case 'cannon':
      case 'rival': {
        const k = kind === 'rival' ? pitch * 0.85 : pitch;
        this.tone(v, 'sine', t0, 260 * k, 85 * k, 0.07, 1, 0.002, 0.03);
        this.puff(v, t0, 'bandpass', 1100 * k, 480 * k, 0.8, 0.07, 0.55, 0.001, 0.018);
        break;
      }
      case 'drone':
        this.tone(v, 'triangle', t0, 1150 * pitch, 760 * pitch, 0.04, 0.7, 0.002, 0.012);
        this.puff(v, t0, 'bandpass', 2300 * pitch, 2300 * pitch, 1.4, 0.02, 0.35, 0.001, 0.006);
        break;
      case 'scout':
        this.puff(v, t0, 'bandpass', 2100 * pitch, 1700 * pitch, 2.2, 0.03, 1, 0.001, 0.008);
        this.tone(v, 'sine', t0, 1500 * pitch, 1050 * pitch, 0.03, 0.35, 0.001, 0.01);
        break;
      case 'crawler':
        this.tone(v, 'sine', t0, 135 * pitch, 42 * pitch, 0.18, 1, 0.003, 0.07);
        this.tone(v, 'triangle', t0, 68 * pitch, 36 * pitch, 0.2, 0.3, 0.004, 0.08);
        // a short mid "thock" so the thump still reads on laptop speakers
        this.tone(v, 'triangle', t0, 260 * pitch, 120 * pitch, 0.06, 0.8, 0.002, 0.035);
        this.puff(v, t0, 'lowpass', 900 * pitch, 140, 0.25, 0.7, 0.55, 0.003, 0.07);
        break;
      case 'flak':
        // launch "pff", then the shell's pop a beat later where it bursts
        this.puff(v, t0, 'bandpass', 700 * pitch, 450 * pitch, 1, 0.05, 0.4, 0.002, 0.02);
        this.puff(v, t0 + 0.05, 'lowpass', 2200 * pitch, 320, 0.25, 0.7, 1, 0.004, 0.06);
        this.tone(v, 'sine', t0 + 0.05, 170 * pitch, 62 * pitch, 0.14, 0.6, 0.003, 0.05);
        break;
    }
    return true;
  }

  private ended(v: Voice, g: GainNode): void {
    g.disconnect();
    if (--v.parts > 0) return;
    v.out.disconnect();
    if (v.tail !== v.out) v.tail.disconnect();
  }

  /** A pitched blip: f0 sliding to f1 over `slide` s, quick attack, smooth exponential decay. */
  private tone(v: Voice, type: OscillatorType, t: number, f0: number, f1: number, slide: number, peak: number, attack: number, tau: number): void {
    const o = this.ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, f0), t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + slide);
    const g = this.env(t, peak, attack, tau);
    o.connect(g).connect(v.out);
    v.parts++;
    o.onended = () => this.ended(v, g);
    o.start(t);
    o.stop(t + attack + tau * 6);
  }

  /** A filtered noise puff whose filter sweeps f0 to f1 over `slide` s. */
  private puff(v: Voice, t: number, type: BiquadFilterType, f0: number, f1: number, q: number, slide: number, peak: number, attack: number, tau: number): void {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    const f = this.ctx.createBiquadFilter();
    f.type = type;
    f.Q.value = q;
    f.frequency.setValueAtTime(Math.max(20, f0), t);
    f.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + slide);
    const g = this.env(t, peak, attack, tau);
    src.connect(f).connect(g).connect(v.out);
    v.parts++;
    src.onended = () => this.ended(v, g);
    const span = Math.max(0, (this.noise.duration || 1) - 0.5);
    src.start(t, this.rand() * span);
    src.stop(t + attack + tau * 6);
  }

  private env(t: number, peak: number, attack: number, tau: number): GainNode {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + attack);
    g.gain.setTargetAtTime(0, t + attack, tau);
    return g;
  }
}
