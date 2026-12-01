import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { type EngineMode, engineTargets } from '../src/client/audio/jet-engine';

describe('jet engine sound targets', () => {
  const modes: EngineMode[] = ['fly', 'walker', 'off'];

  it('stays finite and non-negative for any input, including junk', () => {
    const odd = [0, 0.5, 1, -1, 2, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY];
    for (const m of modes)
      for (const s of odd)
        for (const th of odd)
          for (const h of [false, true]) {
            for (const [k, v] of Object.entries(engineTargets(m, s, th, h))) {
              assert.ok(Number.isFinite(v) && v >= 0, `${k}=${v} for ${m} s=${s} th=${th}`);
            }
          }
  });

  it('rises smoothly with speed in flight: pitch, brightness and volume all go up', () => {
    let prev = engineTargets('fly', 0, 0, false);
    for (let s = 0.1; s <= 1.0001; s += 0.1) {
      const k = engineTargets('fly', s, 0, false);
      assert.ok(k.whineHz > prev.whineHz && k.rushHz > prev.rushHz && k.rushGain > prev.rushGain);
      assert.ok(k.whineHz - prev.whineHz < 60, 'no pitch jumps');
      prev = k;
    }
  });

  it('is silent when off and quieter on the ground than in flight', () => {
    const off = engineTargets('off', 1, 1, true);
    assert.equal(off.whineGain + off.rushGain + off.rumbleGain, 0);
    const g = (m: EngineMode) => {
      const k = engineTargets(m, 0, 0, false);
      return k.whineGain + k.rushGain + k.rumbleGain;
    };
    assert.ok(g('walker') < g('fly'));
  });
});
