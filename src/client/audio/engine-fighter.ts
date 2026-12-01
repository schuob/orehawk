import { EngineBase, type EngineMode, type EngineTargets, FADE, GLIDE, SWELL, clamp01, filter, gain, glide, noiseLoop, osc } from './engine-kit';

/**
 * Engine A, "Fighter jet": a deep, warm roar with a thin, high turbine whine on top.
 *
 *  - roar: brown noise through two low-passes kept under ~400 Hz, so it rumbles and never hisses;
 *    it swells up and opens a little while you accelerate (the "afterburner");
 *  - turbine: a quiet pair of high sines (1.8 to 3.5 kHz) that rise with speed, well above the
 *    vacuum-motor range;
 *  - sub: a low sine under the roar for weight.
 */
export function fighterTargets(mode: EngineMode, speed: number, thrust: number, hauling: boolean): EngineTargets {
  const s = clamp01(speed);
  const th = clamp01(thrust);
  const fly = mode === 'fly';
  const on = mode !== 'off';
  const haul = hauling ? 1 : 0;
  const turbine = fly ? 1800 + s * 1500 + th * 200 - haul * 80 : 1500;
  return {
    pitch: turbine,
    gains: {
      roar: on ? (fly ? 0.06 + s * 0.05 + th * 0.08 : 0.026) : 0,
      turbine: on ? (fly ? 0.005 + s * 0.0075 : 0.002) : 0,
      sub: on ? (fly ? 0.03 + s * 0.012 + th * 0.015 + haul * 0.01 : 0.02) : 0,
    },
    hz: {
      roarCut: fly ? 210 + s * 150 + th * 90 : 140,
      sub: fly ? 44 + s * 14 : 38,
    },
  };
}

export class FighterEngine extends EngineBase {
  private lp1: BiquadFilterNode;
  private lp2: BiquadFilterNode;
  private t1: OscillatorNode;
  private t2: OscillatorNode;
  private sub: OscillatorNode;

  constructor(ctx: BaseAudioContext, dest: AudioNode) {
    super(ctx, dest, 1, fighterTargets);
    const roar = noiseLoop(ctx, 3, 'brown');
    this.lp1 = filter(ctx, 'lowpass', 170, 0.7);
    this.lp2 = filter(ctx, 'lowpass', 200, 0.5);
    roar.connect(this.lp1).connect(this.lp2).connect(this.layer('roar'));
    // Two close, unrelated turbine tones (ratio 1.27) give a jet "whistle" rather than a test tone.
    this.t1 = osc(ctx, 'sine', 1800);
    this.t2 = osc(ctx, 'sine', 1800 * 1.27);
    const tl = this.layer('turbine');
    this.t1.connect(tl);
    this.t2.connect(gain(ctx, 0.45)).connect(tl);
    this.sub = osc(ctx, 'sine', 44);
    this.sub.connect(this.layer('sub'));
    this.sources.push(roar, this.t1, this.t2, this.sub);
    this.start();
  }

  protected apply(k: EngineTargets, at: number, fading: boolean): void {
    const vol = fading ? FADE : SWELL;
    glide(this.t1.frequency, k.pitch, at, GLIDE);
    glide(this.t2.frequency, k.pitch * 1.27, at, GLIDE);
    glide(this.lp1.frequency, k.hz.roarCut ?? 170, at, GLIDE);
    glide(this.lp2.frequency, (k.hz.roarCut ?? 170) * 1.2, at, GLIDE);
    glide(this.sub.frequency, k.hz.sub ?? 44, at, GLIDE);
    for (const [name, v] of Object.entries(k.gains)) {
      const g = this.layers[name];
      if (g) glide(g.gain, v, at, vol);
    }
  }
}
