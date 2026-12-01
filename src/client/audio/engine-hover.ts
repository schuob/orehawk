import { EngineBase, type EngineMode, type EngineTargets, FADE, GLIDE, SWELL, clamp01, filter, gain, glide, osc } from './engine-kit';

/**
 * The jet engine, "Sci-fi hover": no noise at all. A smooth, warm hum like a speeder bike or a UFO.
 *
 *  - hum: a sine at 55 to 110 Hz plus a quieter partner a few cents off, so it shimmers slowly;
 *  - fifth: a soft sine a fifth above the hum;
 *  - body: a triangle an octave up, gently low-passed, so the hum still reads on laptop speakers;
 *  - shimmer: a slow (0.3 Hz), shallow chorus that sways the partner and the fifth in pitch.
 *
 * Everything glides up in pitch with speed.
 */
export function hoverTargets(mode: EngineMode, speed: number, thrust: number, hauling: boolean): EngineTargets {
  const s = clamp01(speed);
  const th = clamp01(thrust);
  const fly = mode === 'fly';
  const on = mode !== 'off';
  const haul = hauling ? 1 : 0;
  const hum = fly ? 55 + s * 50 + th * 5 - haul * 3 : 48;
  return {
    pitch: hum,
    gains: {
      hum: on ? (fly ? 0.05 + s * 0.014 + th * 0.008 : 0.032) : 0,
      fifth: on ? (fly ? 0.016 + s * 0.012 : 0.008) : 0,
      body: on ? (fly ? 0.018 + s * 0.018 + th * 0.008 : 0.009) : 0,
    },
    hz: {
      bodyCut: fly ? 260 + s * 260 + th * 80 : 200,
    },
  };
}

export class HoverEngine extends EngineBase {
  private a: OscillatorNode;
  private b: OscillatorNode;
  private fifth: OscillatorNode;
  private body: OscillatorNode;
  private bodyLp: BiquadFilterNode;

  constructor(ctx: BaseAudioContext, dest: AudioNode) {
    super(ctx, dest, 1, hoverTargets);
    const hum = this.layer('hum');
    this.a = osc(ctx, 'sine', 55);
    this.b = osc(ctx, 'sine', 55);
    this.b.detune.value = 6;
    this.a.connect(hum);
    // The partner is kept quiet so the slow beating is a shimmer, not a throb.
    this.b.connect(gain(ctx, 0.25)).connect(hum);
    this.fifth = osc(ctx, 'sine', 82.5);
    this.fifth.connect(this.layer('fifth'));
    this.body = osc(ctx, 'triangle', 110);
    this.bodyLp = filter(ctx, 'lowpass', 260, 0.5);
    this.body.connect(this.bodyLp).connect(this.layer('body'));
    // Shimmer: one 0.3 Hz LFO sways the partner and the fifth (opposite ways) by a few cents.
    const lfo = osc(ctx, 'sine', 0.3);
    lfo.connect(gain(ctx, 5)).connect(this.b.detune);
    lfo.connect(gain(ctx, -4)).connect(this.fifth.detune);
    // A second, slower sway on the body's tone colour: a soft phaser-like breathing.
    const lfo2 = osc(ctx, 'sine', 0.17);
    lfo2.connect(gain(ctx, 30)).connect(this.bodyLp.frequency);
    this.sources.push(this.a, this.b, this.fifth, this.body, lfo, lfo2);
    this.start();
  }

  protected apply(k: EngineTargets, at: number, fading: boolean): void {
    const vol = fading ? FADE : SWELL;
    const f = k.pitch;
    glide(this.a.frequency, f, at, GLIDE);
    glide(this.b.frequency, f, at, GLIDE);
    glide(this.fifth.frequency, f * 1.5, at, GLIDE);
    glide(this.body.frequency, f * 2, at, GLIDE);
    glide(this.bodyLp.frequency, k.hz.bodyCut ?? 260, at, GLIDE);
    for (const [name, v] of Object.entries(k.gains)) {
      const g = this.layers[name];
      if (g) glide(g.gain, v, at, vol);
    }
  }
}
