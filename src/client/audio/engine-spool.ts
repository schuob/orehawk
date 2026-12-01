import { EngineBase, type EngineMode, type EngineTargets, FADE, SWELL, clamp01, filter, gain, glide, noiseLoop } from './engine-kit';

/**
 * Engine C, "Turbine spool": tonal, like a turbofan winding up.
 *
 *  - tone: a soft, rounded wave at 120 to 300 Hz (harmonics fall off steeply, between a triangle
 *    and a sawtooth) through a low-pass that opens with speed, so the sound "spools" brighter;
 *    pitch follows with a slower glide than the other engines, like a heavy rotor;
 *  - Doppler: a small pitch lift while accelerating;
 *  - exhaust: a very quiet low-passed noise under 600 Hz, kept at least 18 dB below the tone;
 *  - sub: a soft sine an octave under the tone for weight.
 */
export function spoolTargets(mode: EngineMode, speed: number, thrust: number, hauling: boolean): EngineTargets {
  const s = clamp01(speed);
  const th = clamp01(thrust);
  const fly = mode === 'fly';
  const on = mode !== 'off';
  const haul = hauling ? 1 : 0;
  const f = fly ? (120 + s * 170) * (1 + 0.045 * th) - haul * 6 : 92;
  const tone = on ? (fly ? 0.042 + s * 0.02 + th * 0.007 : 0.025) : 0;
  return {
    pitch: f,
    gains: {
      tone,
      exhaust: tone * 0.5,
      sub: on ? (fly ? 0.022 + s * 0.008 : 0.016) : 0,
    },
    hz: {
      toneCut: f * (fly ? 1.6 + s * 3.2 + th * 1.2 : 1.3),
      exhaustCut: fly ? 280 + s * 220 + th * 60 : 220,
    },
  };
}

/** Spool time constant: the tone's pitch and colour lag behind like a heavy rotor. */
const SPOOL = 0.35;

export class SpoolEngine extends EngineBase {
  private tone: OscillatorNode;
  private toneLp: BiquadFilterNode;
  private sub: OscillatorNode;
  private ex1: BiquadFilterNode;
  private ex2: BiquadFilterNode;

  constructor(ctx: BaseAudioContext, dest: AudioNode) {
    super(ctx, dest, 1, spoolTargets);
    // Harmonic n at 1/n^1.6: rounder than a sawtooth, a little brighter than a triangle.
    const n = 16;
    const real = new Float32Array(n + 1);
    const imag = new Float32Array(n + 1);
    for (let i = 1; i <= n; i++) imag[i] = 1 / i ** 1.6;
    this.tone = ctx.createOscillator();
    this.tone.setPeriodicWave(ctx.createPeriodicWave(real, imag));
    this.tone.frequency.value = 92;
    this.toneLp = filter(ctx, 'lowpass', 150, 0.5);
    this.tone.connect(this.toneLp).connect(this.layer('tone'));
    this.sub = ctx.createOscillator();
    this.sub.type = 'sine';
    this.sub.frequency.value = 46;
    this.sub.connect(this.layer('sub'));
    const ex = noiseLoop(ctx, 2, 'brown', 424242);
    this.ex1 = filter(ctx, 'lowpass', 300, 0.5);
    this.ex2 = filter(ctx, 'lowpass', 360, 0.5);
    // The exhaust layer's own trim keeps it well under the tone (checked offline: >18 dB).
    ex.connect(this.ex1).connect(this.ex2).connect(gain(ctx, 0.12)).connect(this.layer('exhaust'));
    this.sources.push(this.tone, this.sub, ex);
    this.start();
  }

  protected apply(k: EngineTargets, at: number, fading: boolean): void {
    const vol = fading ? FADE : SWELL;
    glide(this.tone.frequency, k.pitch, at, SPOOL);
    glide(this.sub.frequency, k.pitch / 2, at, SPOOL);
    glide(this.toneLp.frequency, k.hz.toneCut ?? 150, at, SPOOL);
    glide(this.ex1.frequency, k.hz.exhaustCut ?? 300, at, SPOOL);
    glide(this.ex2.frequency, (k.hz.exhaustCut ?? 300) * 1.2, at, SPOOL);
    for (const [name, v] of Object.entries(k.gains)) {
      const g = this.layers[name];
      if (g) glide(g.gain, v, at, vol);
    }
  }
}
