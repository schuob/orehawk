/**
 * The player's jet engine: a smooth three-layer synth that follows speed and thrust.
 *
 *  - air rush: looped noise through a band-pass whose centre rises with speed, then a gentle
 *    low-pass so the top end never hisses;
 *  - turbine whine: a slightly detuned pair of sines (beating once every couple of seconds,
 *    a slow shimmer rather than a wobble) with a soft triangle an octave below for body;
 *  - rumble: a low sine.
 *
 * Every parameter moves with setTargetAtTime, so nothing steps. Thrust is how fast the jet is
 * speeding up; it brightens the rush and lifts the whine a little while it lasts.
 */

export type EngineMode = 'fly' | 'walker' | 'off';

/** Engine settings for one moment: speed and thrust in 0..1. Exported for tests. */
export function engineTargets(mode: EngineMode, speed: number, thrust: number, hauling: boolean) {
  const s = clamp01(speed);
  const th = clamp01(thrust);
  const fly = mode === 'fly';
  const haul = hauling ? 1 : 0;
  // Walker mode is the jet sitting on its legs: a low idle hum, no air rush to speak of.
  const whine = fly ? 340 + s * 320 + th * 80 - haul * 25 : 230 + s * 30;
  const rush = fly ? 350 + s * 800 + th * 300 : 260;
  const rumble = fly ? 42 + s * 16 - haul * 4 : 36 + s * 6;
  const on = mode !== 'off';
  return {
    whineHz: whine,
    rushHz: rush,
    rumbleHz: rumble,
    whineGain: on ? (fly ? 0.012 + s * 0.012 + th * 0.006 : 0.008) : 0,
    rushGain: on ? (fly ? 0.03 + s * 0.06 + th * 0.03 : 0.01 + s * 0.015) : 0,
    rumbleGain: on ? (fly ? 0.05 + s * 0.02 + haul * 0.015 : 0.035 + s * 0.015) : 0,
  };
}

function clamp01(v: number): number {
  return Number.isFinite(v) ? Math.max(0, Math.min(1, v)) : 0;
}

/** Ramp time constants (s): pitch and colour glide, volume follows, and fades out softly. */
const GLIDE = 0.18;
const SWELL = 0.12;
const FADE = 0.3;

export class JetEngine {
  private out: GainNode;
  private whineA: OscillatorNode;
  private whineB: OscillatorNode;
  private whineSub: OscillatorNode;
  private whineGain: GainNode;
  private rush: BiquadFilterNode;
  private rushGain: GainNode;
  private rumble: OscillatorNode;
  private rumbleGain: GainNode;
  /** Smoothed speed and a slower follower; their gap is the thrust. */
  private fast = 0;
  private slow = 0;
  private lastT = -1;

  constructor(
    private ctx: BaseAudioContext,
    dest: AudioNode,
  ) {
    this.out = ctx.createGain();
    // Trim so it plays no louder than the old engine did (measured offline, flat and >150 Hz).
    this.out.gain.value = 0.85;
    this.out.connect(dest);

    // Air rush: 2 s of its own noise so the loop never lines up with other effects.
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let seed = 987654321;
    for (let i = 0; i < len; i++) {
      seed = (seed * 16807) % 2147483647;
      d[i] = (seed / 2147483647) * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    this.rush = ctx.createBiquadFilter();
    this.rush.type = 'bandpass';
    this.rush.Q.value = 0.8;
    this.rush.frequency.value = 400;
    const soft = ctx.createBiquadFilter();
    soft.type = 'lowpass';
    soft.frequency.value = 2400;
    soft.Q.value = 0.5;
    this.rushGain = ctx.createGain();
    this.rushGain.gain.value = 0;
    noise.connect(this.rush).connect(soft).connect(this.rushGain).connect(this.out);

    // Turbine whine: detuned sine pair plus a triangle an octave down, gently low-passed.
    this.whineA = ctx.createOscillator();
    this.whineB = ctx.createOscillator();
    this.whineSub = ctx.createOscillator();
    this.whineA.type = 'sine';
    this.whineB.type = 'sine';
    this.whineSub.type = 'triangle';
    this.whineA.frequency.value = 300;
    this.whineB.frequency.value = 300;
    this.whineSub.frequency.value = 150;
    // ~0.5 Hz beat between the pair: a slow shimmer, not a wobble.
    this.whineB.detune.value = 3;
    const whineTone = ctx.createBiquadFilter();
    whineTone.type = 'lowpass';
    whineTone.frequency.value = 1800;
    whineTone.Q.value = 0.5;
    const subGain = ctx.createGain();
    subGain.gain.value = 0.6;
    this.whineGain = ctx.createGain();
    this.whineGain.gain.value = 0;
    this.whineA.connect(whineTone);
    this.whineB.connect(whineTone);
    this.whineSub.connect(subGain).connect(whineTone);
    whineTone.connect(this.whineGain).connect(this.out);

    // Rumble: one low sine.
    this.rumble = ctx.createOscillator();
    this.rumble.type = 'sine';
    this.rumble.frequency.value = 42;
    this.rumbleGain = ctx.createGain();
    this.rumbleGain.gain.value = 0;
    this.rumble.connect(this.rumbleGain).connect(this.out);

    noise.start();
    this.whineA.start();
    this.whineB.start();
    this.whineSub.start();
    this.rumble.start();
  }

  /** Called every frame with the jet's mode and speed (0..1). `audible` false fades it out. */
  set(mode: EngineMode, speed: number, hauling: boolean, audible: boolean): void {
    const t = this.ctx.currentTime;
    const dt = this.lastT < 0 ? 0 : Math.min(0.25, Math.max(0, t - this.lastT));
    this.lastT = t;
    const s = mode === 'off' ? 0 : clamp01(speed);
    // Two followers on speed; the fast one leading the slow one means the jet is speeding up.
    this.fast += (s - this.fast) * Math.min(1, dt * 10);
    this.slow += (s - this.slow) * Math.min(1, dt * 1.5);
    const thrust = clamp01((this.fast - this.slow) * 4);
    const k = engineTargets(audible ? mode : 'off', this.fast, thrust, hauling);
    const fade = k.rumbleGain === 0 ? FADE : SWELL;
    this.whineA.frequency.setTargetAtTime(k.whineHz, t, GLIDE);
    this.whineB.frequency.setTargetAtTime(k.whineHz, t, GLIDE);
    this.whineSub.frequency.setTargetAtTime(k.whineHz / 2, t, GLIDE);
    this.rush.frequency.setTargetAtTime(k.rushHz, t, GLIDE);
    this.rumble.frequency.setTargetAtTime(k.rumbleHz, t, GLIDE);
    this.whineGain.gain.setTargetAtTime(k.whineGain, t, fade);
    this.rushGain.gain.setTargetAtTime(k.rushGain, t, fade);
    this.rumbleGain.gain.setTargetAtTime(k.rumbleGain, t, fade);
  }
}
