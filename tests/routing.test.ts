import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { TILE, UNITS, UNIT_TYPES, type OrderType, type UnitType, ordersFor } from '../src/sim/config';
import { Terrain, terrainAt } from '../src/sim/map';
import { createWorld, hqOf, step } from '../src/sim/sim';
import { EMPTY_COMMAND } from '../src/sim/types';

/*
 * Stuck-unit regression. Every unit type with every moving order, started from ground tiles
 * spread over the whole map (plus tiles hugging ridges and craters), must reach its goal or
 * keep making progress. "Stuck" = less than half a tile of progress in 10 s while not at the
 * goal and not shooting the enemy HQ. Units must not burn to death in lava on the way either.
 */

const WINDOW = 20 * 10;
const MAX_TICKS = 20 * 240;

type Outcome = 'goal' | 'stuck' | 'died' | 'timeout';

function run(type: UnitType, order: OrderType, tx: number, ty: number): Outcome {
  const w = createWorld(1);
  const st = w.state;
  st.crafts[0].respawn = 1e9;
  st.crafts[1].respawn = 1e9;
  const x = tx * TILE + 500;
  const y = ty * TILE + 500;
  const id = st.nextId++;
  st.units.push({ id, side: 0, type, x, y, hp: UNITS[type].hp, power: 3000, state: 'active', order, homeX: x, homeY: y, wpX: x, wpY: y, cooldown: 0 });
  const enemyHq = hqOf(st, 1);
  const ownHq = hqOf(st, 0);
  const hist: [number, number][] = [];
  const travelled: number[] = [];
  for (let t = 0; t < MAX_TICKS; t++) {
    step(w, [{ ...EMPTY_COMMAND }, { ...EMPTY_COMMAND }]);
    const u = st.units.find((v) => v.id === id);
    if (!u) return type === 'drone' && order === 'claim' ? 'goal' : 'died';
    if (u.hp <= 0) return 'died';
    const toHq = Math.hypot(u.x - enemyHq.x, u.y - enemyHq.y);
    const fighting = !UNITS[type].antiAir && toHq <= UNITS[type].range;
    if (order === 'assault' && (fighting || toHq <= 2 * TILE)) return 'goal';
    if (order === 'claim' && type !== 'drone' && st.structures.some((s) => s.kind === 'rig' && s.side !== 0 && Math.hypot(s.x - u.x, s.y - u.y) <= 1500)) return 'goal';
    if (order === 'patrol' && t > 20 * 45) return 'goal';
    // Defend with no rig owned: guard the own HQ.
    if (order === 'defend' && Math.hypot(u.x - ownHq.x, u.y - ownHq.y) <= 1300) return 'goal';
    const prev = hist[hist.length - 1];
    travelled.push((travelled[travelled.length - 1] ?? 0) + (prev ? Math.hypot(u.x - prev[0], u.y - prev[1]) : 0));
    hist.push([u.x, u.y]);
    if (hist.length > WINDOW) {
      const [ox, oy] = hist[hist.length - 1 - WINDOW]!;
      const moved = order === 'patrol' ? travelled[travelled.length - 1]! - travelled[travelled.length - 1 - WINDOW]! : Math.hypot(u.x - ox, u.y - oy);
      if (moved < 500 && !fighting) return 'stuck';
    }
  }
  return 'timeout';
}

function starts(stride: number): [number, number][] {
  const map = createWorld(1).map;
  const out: [number, number][] = [];
  const ground = (x: number, y: number): boolean => terrainAt(map, x * TILE + 500, y * TILE + 500) === Terrain.Ground;
  for (let ty = 0; ty < map.h; ty += stride) for (let tx = 0; tx < map.w; tx += stride) if (ground(tx, ty)) out.push([tx, ty]);
  // Tiles right next to a ridge or crater, where the old routing clipped corners.
  for (let ty = 1; ty < map.h - 1; ty++)
    for (let tx = 1; tx < map.w - 1; tx++) {
      if (!ground(tx, ty)) continue;
      const nearWall = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ].some(([dx, dy]) => {
        const t = terrainAt(map, (tx + dx!) * TILE + 500, (ty + dy!) * TILE + 500);
        return t === Terrain.Ridge || t === Terrain.Crater;
      });
      if (nearWall && (tx * 7 + ty * 13) % 9 === 0) out.push([tx, ty]);
    }
  return out;
}

describe('routing', () => {
  it('walks round the end of a ridge instead of into it (assault from the top edge)', () => {
    assert.equal(run('drone', 'assault', 40, 0), 'goal');
    assert.equal(run('crawler', 'assault', 40, 0), 'goal');
  });

  it('never gets stuck or dies in lava on the way: every type x order from across the map', () => {
    const bad: string[] = [];
    const list = starts(5);
    assert.ok(list.length > 120, 'enough start tiles: ' + list.length);
    for (const type of UNIT_TYPES)
      for (const order of ['patrol', 'claim', 'defend', 'assault'] as OrderType[]) {
        if (!ordersFor(type).includes(order)) continue;
        for (const [tx, ty] of list) {
          const r = run(type, order, tx, ty);
          if (r !== 'goal') bad.push(`${type} ${order} from (${tx},${ty}): ${r}`);
        }
      }
    assert.deepEqual(bad, []);
  });
});
