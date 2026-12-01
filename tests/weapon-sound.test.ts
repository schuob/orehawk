import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { SHARED_VOICES, VoiceGate, WEAPON_KINDS, WEAPON_SPECS, WeaponSfx, falloff, panFor, shotParams } from '../src/client/audio/weapons';

/**
 * Just enough of a Web Audio context to run WeaponSfx in Node: it records every value written
 * to a parameter and every source started, with its start and stop times.
 */
class FakeParam {
  value = 0;
  writes: number[] = [];
  private set(v: number, t: number): this {
    this.writes.push(v, t);
    return this;
  }
  setValueAtTime(v: number, t: number) {
    return this.set(v, t);
  }
  linearRampToValueAtTime(v: number, t: number) {
    return this.set(v, t);
  }
  exponentialRampToValueAtTime(v: number, t: number) {
    assert.ok(v > 0, 'exponential ramps need a positive target');
    return this.set(v, t);
  }
  setTargetAtTime(v: number, t: number, tau: number) {
    assert.ok(tau > 0);
    return this.set(v, t);
  }
}

class FakeNode {
  connect<T>(n: T): T {
    return n;
  }
  disconnect(): void {}
}

class FakeSource extends FakeNode {
  onended: (() => void) | null = null;
  constructor(private ctx: FakeCtx) {
    super();
  }
  start(t = 0, offset = 0) {
    assert.ok(Number.isFinite(t) && Number.isFinite(offset));
    this.ctx.starts.push({ t, end: Number.POSITIVE_INFINITY, src: this });
  }
  stop(t: number) {
    const s = this.ctx.starts.find((x) => x.src === this);
    if (s) s.end = t;
  }
}

class FakeCtx {
  currentTime = 0;
  params: FakeParam[] = [];
  starts: { t: number; end: number; src: FakeSource }[] = [];
  private p(): FakeParam {
    const q = new FakeParam();
    this.params.push(q);
    return q;
  }
  createGain() {
    return Object.assign(new FakeNode(), { gain: this.p() });
  }
  createBiquadFilter() {
    return Object.assign(new FakeNode(), { type: 'lowpass', frequency: this.p(), Q: this.p() });
  }
  createDynamicsCompressor() {
    return Object.assign(new FakeNode(), { threshold: this.p(), knee: this.p(), ratio: this.p(), attack: this.p(), release: this.p() });
  }
  createStereoPanner() {
    return Object.assign(new FakeNode(), { pan: this.p() });
  }
  createOscillator() {
    return Object.assign(new FakeSource(this), { type: 'sine', frequency: this.p() });
  }
  createBufferSource() {
    return Object.assign(new FakeSource(this), { buffer: null as unknown });
  }
}

function make(seed = 1): { ctx: FakeCtx; w: WeaponSfx } {
  const ctx = new FakeCtx();
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const w = new WeaponSfx(ctx as unknown as BaseAudioContext, new FakeNode() as unknown as AudioNode, { duration: 1 } as AudioBuffer, rand);
  return { ctx, w };
}

describe('weapon sounds', () => {
  it('only ever writes finite values, whatever the inputs', () => {
    const odd = [0, 0.3, 1, -1, 5, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY];
    for (const k of WEAPON_KINDS)
      for (const v of odd) {
        const p = shotParams(k, v, v, v);
        assert.ok(Number.isFinite(p.gain) && p.gain >= 0 && Number.isFinite(p.pitch) && p.pitch > 0, `${k} ${v}`);
      }
    for (const d of odd) {
      assert.ok(Number.isFinite(falloff(d)) && falloff(d) >= 0 && falloff(d) <= 1);
      assert.ok(Number.isFinite(panFor(d)) && Math.abs(panFor(d)) <= 1);
    }
    const { ctx, w } = make();
    for (let i = 0; i < 400; i++) {
      ctx.currentTime = i * 0.05;
      w.fire(WEAPON_KINDS[i % WEAPON_KINDS.length] ?? 'scout', odd[i % odd.length] ?? 1, odd[(i * 3) % odd.length] ?? 0);
    }
    assert.ok(ctx.starts.length > 0);
    for (const q of ctx.params) for (const x of q.writes) assert.ok(Number.isFinite(x));
    for (const q of ctx.params) assert.ok(Number.isFinite(q.value));
  });

  it('varies pitch and level a little from shot to shot', () => {
    const a = shotParams('scout', 1, 0, 0);
    const b = shotParams('scout', 1, 1, 1);
    assert.ok(b.pitch > a.pitch && b.gain > a.gain);
    assert.ok(b.pitch / a.pitch < 1.2 && b.gain / a.gain < 1.3);
  });

  it('gets quieter with distance and is silent far away', () => {
    assert.equal(falloff(0), 1);
    for (let d = 1; d < 30; d++) assert.ok(falloff(d) < falloff(d - 1));
    assert.equal(falloff(30), 0);
    assert.equal(falloff(100), 0);
  });

  it('holds the voice caps under 30 shots per second from every weapon at once', () => {
    const { ctx, w } = make(7);
    const gate = new VoiceGate();
    let played = 0;
    for (let i = 0; i < 30 * 5; i++) {
      for (const k of WEAPON_KINDS) {
        // several units firing in the same frame
        for (let j = 0; j < 3; j++) {
          ctx.currentTime = i / 30 + j * 0.001;
          if (w.fire(k, 1, 0)) played++;
          gate.admit(k, ctx.currentTime);
          assert.ok(gate.active(k, ctx.currentTime) <= WEAPON_SPECS[k].max);
          assert.ok(gate.shared(ctx.currentTime) <= SHARED_VOICES);
        }
      }
    }
    assert.ok(played > 0);
    // At any moment, the sources actually sounding stay bounded (a voice is at most 3 parts).
    const own = WEAPON_SPECS.cannon.max;
    for (let t = 0; t < 5; t += 0.01) {
      const sounding = ctx.starts.filter((s) => s.t <= t && s.end > t).length;
      assert.ok(sounding <= (SHARED_VOICES + own) * 3, `${sounding} sources at ${t.toFixed(2)} s`);
    }
  });

  it('rate-limits one weapon on its own', () => {
    const gate = new VoiceGate();
    let n = 0;
    for (let i = 0; i < 90; i++) if (gate.admit('scout', i / 30)) n++;
    assert.ok(n <= Math.ceil(3 / WEAPON_SPECS.scout.gap) + 1, `${n} scout shots in 3 s`);
    assert.ok(n >= 20, 'still fires steadily');
  });

  it('makes no sound at all while muted', () => {
    const { ctx, w } = make();
    w.enabled = false;
    for (let i = 0; i < 60; i++) {
      ctx.currentTime = i / 30;
      for (const k of WEAPON_KINDS) assert.equal(w.fire(k, 1, 0), false);
    }
    assert.equal(ctx.starts.length, 0);
    w.enabled = true;
    ctx.currentTime = 10;
    assert.equal(w.fire('cannon', 1, 0), true);
    assert.ok(ctx.starts.length > 0);
  });
});
