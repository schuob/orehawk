/**
 * Shared pieces for the player's jet engine sounds: the interface every engine variant
 * implements, the speed/thrust follower, and a few small Web Audio helpers.
 */

export type EngineMode = 'fly' | 'walker' | 'off';

/** One engine sound. Driven every frame by Sfx.engine; `at` lets callers schedule ahead. */
export interface EngineSound {
  /** Follow the jet: mode, speed 0..1, hauling a unit, and whether sound is on (M). */
  set(mode: EngineMode, speed: number, hauling: boolean, audible: boolean, at?: number): void;
  /** Fade out and stop for good (used when switching variants). */
  dispose(at?: number): void;
  /** Final gain of each layer, by name. Lets offline tools solo a layer; not used in game. */
  readonly layers: Readonly<Record<string, GainNode>>;
}

/** What a variant's pure target function returns for one moment. */
export interface EngineTargets {
  /** The main pitch the ear follows (Hz). Rises with speed in flight. */
  pitch: number;
  /** Layer levels by name (all 0 when off). */
  gains: Record<string, number>;
  /** Every other frequency the variant sets (Hz). */
  hz: Record<string, number>;
}

export type TargetsFn = (mode: EngineMode, speed: number, thrust: number, hauling: boolean) => EngineTargets;

export function clamp01(v: number): number {
  return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0;
}

/**
 * Smoothed speed plus "thrust": a fast and a slow follower of speed; the fast one running ahead
 * of the slow one means the jet is speeding up. Time comes from the caller, so it can run ahead.
 */
export class Follower {
  fast = 0;
  private slow = 0;
  private last = -1;

  update(speed: number, at: number): { speed: number; thrust: number } {
    const dt = this.last < 0 || !Number.isFinite(at) ? 0 : Math.min(0.25, Math.max(0, at - this.last));
    if (Number.isFinite(at)) this.last = at;
    const s = clamp01(speed);
    this.fast += (s - this.fast) * Math.min(1, dt * 10);
    this.slow += (s - this.slow) * Math.min(1, dt * 1.5);
    return { speed: this.fast, thrust: clamp01((this.fast - this.slow) * 4) };
  }
}

/** Smoothly move an AudioParam toward v (never a step). Ignores non-finite targets. */
export function glide(p: AudioParam, v: number, at: number, tau: number): void {
  if (Number.isFinite(v) && Number.isFinite(at)) p.setTargetAtTime(v, at, tau);
}

/**
 * A looped noise buffer. 'brown' is integrated white noise (most energy low down: a roar, not a
 * hiss), normalised to peak 1. Seeded, so every run sounds the same.
 */
export function noiseLoop(ctx: BaseAudioContext, seconds: number, colour: 'white' | 'brown', seed = 987654321): AudioBufferSourceNode {
  const len = Math.max(1, Math.floor(ctx.sampleRate * seconds));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let s = seed;
  let b = 0;
  let peak = 1e-9;
  for (let i = 0; i < len; i++) {
    s = (s * 16807) % 2147483647;
    const w = (s / 2147483647) * 2 - 1;
    if (colour === 'brown') {
      b = b * 0.995 + w * 0.1;
      d[i] = b;
    } else d[i] = w;
    peak = Math.max(peak, Math.abs(d[i] ?? 0));
  }
  if (colour === 'brown') for (let i = 0; i < len; i++) d[i] = (d[i] ?? 0) / peak;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  return src;
}

export function osc(ctx: BaseAudioContext, type: OscillatorType, hz: number): OscillatorNode {
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.value = hz;
  return o;
}

export function filter(ctx: BaseAudioContext, type: BiquadFilterType, hz: number, q: number): BiquadFilterNode {
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = hz;
  f.Q.value = q;
  return f;
}

export function gain(ctx: BaseAudioContext, v: number): GainNode {
  const g = ctx.createGain();
  g.gain.value = v;
  return g;
}

/**
 * Base for an engine variant: owns the output gain, the follower and the sources, and turns a
 * set() call into targets + apply(). Subclasses build their graph and map targets to params.
 */
export abstract class EngineBase implements EngineSound {
  protected out: GainNode;
  protected follow = new Follower();
  protected sources: AudioScheduledSourceNode[] = [];
  readonly layers: Record<string, GainNode> = {};
  private dead = false;

  constructor(
    protected ctx: BaseAudioContext,
    dest: AudioNode,
    trim: number,
    private targets: TargetsFn,
  ) {
    this.out = gain(ctx, trim);
    this.out.connect(dest);
  }

  /** Make a layer gain (starts silent) feeding the output. */
  protected layer(name: string): GainNode {
    const g = gain(this.ctx, 0);
    g.connect(this.out);
    this.layers[name] = g;
    return g;
  }

  protected start(): void {
    for (const s of this.sources) s.start();
  }

  set(mode: EngineMode, speed: number, hauling: boolean, audible: boolean, at = this.ctx.currentTime): void {
    if (this.dead) return;
    const f = this.follow.update(mode === 'off' ? 0 : speed, at);
    const k = this.targets(audible ? mode : 'off', f.speed, f.thrust, hauling);
    let total = 0;
    for (const v of Object.values(k.gains)) total += v;
    this.apply(k, at, total === 0);
  }

  /** Map targets to the graph. `fading` is true when every layer is going silent. */
  protected abstract apply(k: EngineTargets, at: number, fading: boolean): void;

  dispose(at = this.ctx.currentTime): void {
    if (this.dead) return;
    this.dead = true;
    glide(this.out.gain, 0, at, 0.08);
    for (const s of this.sources) s.stop(at + 0.8);
    this.sources[0]?.addEventListener('ended', () => this.out.disconnect());
  }
}

/** Ramp time constants (s): pitch and colour glide, volume swells, and a gentle fade-out. */
export const GLIDE = 0.18;
export const SWELL = 0.12;
export const FADE = 0.3;
