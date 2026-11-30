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

function stepCost(t: number): number {
  if (t === Terrain.Ground) return 1;
  if (t === Terrain.Lava) return 8;
  return -1;
}

export class FlowFields {
  private cache = new Map<number, Int32Array>();

  constructor(private readonly map: GameMap) {}

  field(tx: number, ty: number): Int32Array {
    const key = ty * this.map.w + tx;
    const hit = this.cache.get(key);
    if (hit) return hit;
    if (this.cache.size > 128) this.cache.clear();
    const f = this.build(tx, ty);
    this.cache.set(key, f);
    return f;
  }

  private build(tx: number, ty: number): Int32Array {
    const { w, h, tiles } = this.map;
    const dist = new Int32Array(w * h).fill(0x7fffffff);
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
          const c = stepCost(tiles[ni] ?? Terrain.Ridge);
          if (c < 0) continue;
          if (dx !== 0 && dy !== 0) {
            if (stepCost(tiles[y * w + nx] ?? Terrain.Ridge) < 0) continue;
            if (stepCost(tiles[ny * w + x] ?? Terrain.Ridge) < 0) continue;
          }
          const nd = d + base * c;
          if (nd < (dist[ni] ?? 0x7fffffff)) {
            dist[ni] = nd;
            (buckets[nd] ??= []).push(ni);
          }
        }
      }
    }
    return dist;
  }

  /** Next waypoint (world units) toward the field target, or null if unreachable. */
  nextStep(field: Int32Array, x: number, y: number): [number, number] | null {
    const { w, h } = this.map;
    const tx = Math.floor(x / TILE);
    const ty = Math.floor(y / TILE);
    const here = field[ty * w + tx] ?? 0x7fffffff;
    if (here === 0x7fffffff) return null;
    let best = here;
    let bx = tx;
    let by = ty;
    for (const [dx, dy] of DIRS) {
      const nx = tx + dx;
      const ny = ty + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      const v = field[ny * w + nx] ?? 0x7fffffff;
      if (v < best) {
        best = v;
        bx = nx;
        by = ny;
      }
    }
    return [bx * TILE + TILE / 2, by * TILE + TILE / 2];
  }
}
