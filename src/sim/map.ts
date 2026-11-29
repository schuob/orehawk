import { MAP_H, MAP_W, TILE } from './config';

export const enum Terrain {
  Ground = 0,
  Crater = 1,
  Ridge = 2,
  Lava = 3,
}

export interface GameMap {
  w: number;
  h: number;
  tiles: Uint8Array;
  hq: [[number, number], [number, number]];
  rigs: [number, number][];
}

function mirror(x: number, y: number): [number, number] {
  return [MAP_W - 1 - x, MAP_H - 1 - y];
}

export function buildMap(): GameMap {
  const tiles = new Uint8Array(MAP_W * MAP_H);
  const set = (x: number, y: number, t: Terrain): void => {
    if (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H) return;
    tiles[y * MAP_W + x] = t;
    const [mx, my] = mirror(x, y);
    tiles[my * MAP_W + mx] = t;
  };

  // Lava channel crossing the middle, with two rock bridges.
  for (let x = 0; x < MAP_W; x++) {
    const cy = Math.round(9 + (x * 30) / (MAP_W - 1));
    for (let d = -1; d <= 0; d++) set(x, cy + d, Terrain.Lava);
  }
  for (const bx of [16, 17, 18]) {
    const cy = Math.round(9 + (bx * 30) / (MAP_W - 1));
    for (let d = -2; d <= 1; d++) set(bx, cy + d, Terrain.Ground);
  }

  const craters: [number, number, number][] = [
    [10, 20, 2],
    [24, 34, 3],
    [40, 12, 2],
    [28, 8, 2],
    [6, 33, 1],
  ];
  for (const [cx, cy, r] of craters) {
    for (let y = cy - r; y <= cy + r; y++) {
      for (let x = cx - r; x <= cx + r; x++) {
        if ((x - cx) * (x - cx) + (y - cy) * (y - cy) <= r * r + 1) set(x, y, Terrain.Crater);
      }
    }
  }

  const ridges: [number, number, number, number][] = [
    [18, 40, 18, 46],
    [8, 26, 15, 26],
    [36, 30, 36, 36],
    [44, 20, 50, 20],
  ];
  for (const [x1, y1, x2, y2] of ridges) {
    const n = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
    for (let i = 0; i <= n; i++) {
      set(Math.round(x1 + ((x2 - x1) * i) / n), Math.round(y1 + ((y2 - y1) * i) / n), Terrain.Ridge);
    }
  }

  const hqBlue: [number, number] = [4, MAP_H - 5];
  const hqRed = mirror(hqBlue[0], hqBlue[1]);
  const rigHalf: [number, number][] = [
    [14, 38],
    [30, 42],
    [8, 14],
  ];
  const rigs: [number, number][] = [];
  for (const r of rigHalf) {
    rigs.push(r, mirror(r[0], r[1]));
  }
  for (const [x, y] of [hqBlue, hqRed, ...rigs]) {
    for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(x + dx, y + dy, Terrain.Ground);
  }

  return { w: MAP_W, h: MAP_H, tiles, hq: [hqBlue, hqRed], rigs };
}

export function terrainAt(map: GameMap, x: number, y: number): Terrain {
  const tx = Math.floor(x / TILE);
  const ty = Math.floor(y / TILE);
  if (tx < 0 || ty < 0 || tx >= map.w || ty >= map.h) return Terrain.Ridge;
  return (map.tiles[ty * map.w + tx] ?? Terrain.Ridge) as Terrain;
}

export function groundPassable(t: Terrain): boolean {
  return t === Terrain.Ground || t === Terrain.Lava;
}

export function tileCenter(t: number): number {
  return t * TILE + TILE / 2;
}
