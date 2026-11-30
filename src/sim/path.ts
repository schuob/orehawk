import { TILE } from './config';
import { type GameMap, Terrain } from './map';

const DIRS: readonly [number, number, number][] = [
  [1, 0, 10],
  [-1, 0, 10],
  [0, 1, 10],
  [0, -1, 10],
  [1, 1, 14],
  [1, -1, 14],
  [-1, 1, 14],
  [-1, -1, 14],
];

export const UNREACHABLE = 0x7fffffff;

/** Step cost multiplier per terrain, or -1 when impassable. Lava is impassable in the safe fields. */
function stepCost(t: number, safe: boolean): number {
  if (t === Terrain.Ground) return 1;
  if (t === Terrain.Lava) return safe ? -1 : 8;
  return -1;
}

/**
 * Cached Dijkstra distance fields toward a target tile. Two families:
 *  safe   lava is a wall, so units take the bridges instead of burning to death on the way;
 *  rough  lava costs 8x ground: the fallback when a unit is already on lava or its target
 *         can only be reached across it.
 * Fields are integer, built in a fixed order, so routing stays deterministic.
 */
export class FlowFields {
  private cache = new Map<number, Int32Array>();

  constructor(private readonly map: GameMap) {}

  field(tx: number, ty: number, safe = false): Int32Array {
    const key = (ty * this.map.w + tx) * 2 + (safe ? 1 : 0);
    const hit = this.cache.get(key);
    if (hit) return hit;
    if (this.cache.size > 256) this.cache.clear();
    const f = this.build(tx, ty, safe);
    this.cache.set(key, f);
    return f;
  }

  private passable(x: number, y: number, safe: boolean): boolean {
    const { w, h, tiles } = this.map;
    if (x < 0 || y < 0 || x >= w || y >= h) return false;
    return stepCost(tiles[y * w + x] ?? Terrain.Ridge, safe) >= 0;
  }

  private build(tx: number, ty: number, safe: boolean): Int32Array {
    const { w, h, tiles } = this.map;
    const dist = new Int32Array(w * h).fill(UNREACHABLE);
    const start = ty * w + tx;
    dist[start] = 0;
    // Bucketed Dijkstra; small integer costs keep it simple and deterministic.
    const buckets: number[][] = [[start]];
    for (let d = 0; d < buckets.length; d++) {
      const bucket = buckets[d];
      if (!bucket) continue;
      for (const idx of bucket) {
        if (dist[idx] !== d) continue;
        const x = idx % w;
        const y = (idx - x) / w;
        for (const [dx, dy, base] of DIRS) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const ni = ny * w + nx;
          const c = stepCost(tiles[ni] ?? Terrain.Ridge, safe);
          if (c < 0) continue;
          if (dx !== 0 && dy !== 0 && (!this.passable(nx, y, safe) || !this.passable(x, ny, safe))) continue;
          const nd = d + base * c;
          if (nd < (dist[ni] ?? UNREACHABLE)) {
            dist[ni] = nd;
            (buckets[nd] ??= []).push(ni);
          }
        }
      }
    }
    return dist;
  }

  /** Path cost (10 per straight tile) from world point (x, y) to the field's target. */
  cost(field: Int32Array, x: number, y: number): number {
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    if (tx < 0 || ty < 0 || tx >= this.map.w || ty >= this.map.h) return UNREACHABLE;
    return field[ty * this.map.w + tx] ?? UNREACHABLE;
  }

  /** Next waypoint (world units) toward the field target, or null if unreachable. */
  nextStep(field: Int32Array, x: number, y: number, safe = false): [number, number] | null {
    const { w, h } = this.map;
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    const here = field[ty * w + tx] ?? UNREACHABLE;
    if (here === UNREACHABLE) return null;
    let best = here;
    let bx = tx;
    let by = ty;
    for (const [dx, dy] of DIRS) {
      const nx = tx + dx;
      const ny = ty + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      // Same corner rule as build(): never step diagonally past a blocked tile.
      // (Without it a unit picks the diagonal past a ridge end and walks into the ridge.)
      if (dx !== 0 && dy !== 0 && (!this.passable(nx, ty, safe) || !this.passable(tx, ny, safe))) continue;
      const v = field[ny * w + nx] ?? UNREACHABLE;
      if (v < best) {
        best = v;
        bx = nx;
        by = ny;
      }
    }
    return [bx * TILE + TILE / 2, by * TILE + TILE / 2];
  }
}
