import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { hoverTargets } from '../src/client/audio/engine-hover';
import { type EngineMode, Follower } from '../src/client/audio/engine-kit';

const total = (g: Record<string, number>) => Object.values(g).reduce((a, b) => a + b, 0);

describe('jet engine (sci-fi hover) targets', () => {
  const modes: EngineMode[] = ['fly', 'walker', 'off'];

  it('stays finite and non-negative for any input, including junk', () => {
    const odd = [0, 0.5, 1, -1, 2, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY];
    for (const m of modes)
      for (const s of odd)
        for (const th of odd)
          for (const h of [false, true]) {
            const k = hoverTargets(m, s, th, h);
            assert.ok(Number.isFinite(k.pitch) && k.pitch > 0, `pitch=${k.pitch} for ${m} s=${s} th=${th}`);
            for (const [n, x] of [...Object.entries(k.gains), ...Object.entries(k.hz)]) {
              assert.ok(Number.isFinite(x) && x >= 0, `${n}=${x} for ${m} s=${s} th=${th}`);
            }
          }
  });

  it('rises smoothly with speed in flight: pitch goes up in small steps and it never gets quieter', () => {
    let prev = hoverTargets('fly', 0, 0, false);
    for (let s = 0.05; s <= 1.0001; s += 0.05) {
      const k = hoverTargets('fly', s, 0, false);
      assert.ok(k.pitch > prev.pitch, `pitch rises at s=${s.toFixed(2)}`);
      assert.ok(k.pitch / prev.pitch < 1.08, `no pitch jumps at s=${s.toFixed(2)}`);
      assert.ok(total(k.gains) >= total(prev.gains) - 1e-12, 'never quieter as it speeds up');
      prev = k;
    }
  });

  it('is silent when off and settles quieter on the ground than in flight', () => {
    for (const s of [0, 0.5, 1]) assert.equal(total(hoverTargets('off', s, 1, true).gains), 0);
    assert.ok(total(hoverTargets('walker', 0, 0, false).gains) < total(hoverTargets('fly', 0, 0, false).gains));
  });

  it('thrust follower stays in range and reports thrust only while speeding up', () => {
    const f = new Follower();
    let peak = 0;
    for (let i = 0; i <= 240; i++) {
      const t = i / 60;
      const s = t < 0.7 ? 0 : t < 1.9 ? (t - 0.7) / 1.2 : t < 2.6 ? 1 : t < 3.1 ? 1 - (t - 2.6) / 0.5 : 0;
      const r = f.update(s, t);
      assert.ok(Number.isFinite(r.speed) && r.speed >= 0 && r.speed <= 1);
      assert.ok(Number.isFinite(r.thrust) && r.thrust >= 0 && r.thrust <= 1);
      if (t > 0.8 && t < 1.9) peak = Math.max(peak, r.thrust);
      if (t > 3.6) assert.ok(r.thrust < 0.05, 'no thrust once landed');
    }
    assert.ok(peak > 0.5, 'thrust shows while accelerating');
    assert.ok(Number.isFinite(new Follower().update(Number.NaN, Number.NaN).thrust));
  });
});
