import Phaser from 'phaser';
import { type GameMap, Terrain } from '../sim/map';
import { type Ctx, TAU, ellipse, poly, rgba, rng, shade } from './art';
import { HEX } from './style';

export const PX = 32;
export const MARGIN = 288;

export interface TerrainInfo {
  lava: [number, number][][];
}

type Pt = [number, number];

function components(map: GameMap, kind: Terrain): Pt[][] {
  const seen = new Uint8Array(map.w * map.h);
  const out: Pt[][] = [];
  for (let i = 0; i < map.tiles.length; i++) {
    if (seen[i] || map.tiles[i] !== kind) continue;
    const comp: Pt[] = [];
    const stack = [i];
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop() ?? 0;
      const x = j % map.w;
      const y = (j - x) / map.w;
      comp.push([x, y]);
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= map.w || ny >= map.h) continue;
        const k = ny * map.w + nx;
        if (!seen[k] && map.tiles[k] === kind) {
          seen[k] = 1;
          stack.push(k);
        }
      }
    }
    out.push(comp);
  }
  return out;
}

function drawGround(g: Ctx, map: GameMap, R: () => number): void {
  const W = map.w * PX;
  const H = map.h * PX;
  const step = 64;
  const x0 = -MARGIN - step;
  const y0 = -MARGIN - step;
  const cols = Math.ceil((W + 2 * MARGIN + 2 * step) / step) + 1;
  const rows = Math.ceil((H + 2 * MARGIN + 2 * step) / step) + 1;
  const pts: [number, number, number][][] = [];
  for (let r = 0; r <= rows; r++) {
    const row: [number, number, number][] = [];
    for (let c = 0; c <= cols; c++) {
      const x = x0 + c * step + (R() - 0.5) * 34;
      const y = y0 + r * step + (R() - 0.5) * 34;
      const h = 0.55 * R() + 0.45 * (0.5 + 0.25 * Math.sin(x * 0.006 + 1.3) + 0.25 * Math.cos(y * 0.008 - 0.4));
      row.push([x, y, h]);
    }
    pts.push(row);
  }
  g.lineWidth = 1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const a = pts[r]?.[c];
      const b = pts[r]?.[c + 1];
      const cc = pts[r + 1]?.[c];
      const d = pts[r + 1]?.[c + 1];
      if (!a || !b || !cc || !d) continue;
      const tris = (r + c) % 2 ? [[a, b, cc], [b, d, cc]] : [[a, b, d], [a, d, cc]];
      for (const t of tris) {
        const [p, q, s] = t as [[number, number, number], [number, number, number], [number, number, number]];
        const hgt = (p[2] + q[2] + s[2]) / 3;
        const nx = q[2] - p[2] - (s[2] - p[2]);
        let f = 0.82 + hgt * 0.36 + nx * 0.28;
        const cx = (p[0] + q[0] + s[0]) / 3;
        const cy = (p[1] + q[1] + s[1]) / 3;
        const out = Math.max(-cx, -cy, cx - W, cy - H);
        if (out > 0) f *= 1 - 0.42 * Math.min(1, out / 140);
        const col = shade(HEX.g2, f);
        g.fillStyle = col;
        g.strokeStyle = col;
        g.beginPath();
        g.moveTo(p[0], p[1]);
        g.lineTo(q[0], q[1]);
        g.lineTo(s[0], s[1]);
        g.closePath();
        g.fill();
        g.stroke();
      }
    }
  }
}

function boulder(g: Ctx, x: number, y: number, r: number, R: () => number, dim = 1): void {
  const n = 5 + Math.floor(R() * 3);
  const pts: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + R() * 0.5;
    pts.push([x + Math.cos(a) * r * (0.75 + R() * 0.35), y + Math.sin(a) * r * 0.75 * (0.75 + R() * 0.35)]);
  }
  ellipse(g, x + r * 0.5, y + r * 0.45, r * 1.05, r * 0.6, 'rgba(0,0,0,0.3)');
  const top: Pt = [x - r * 0.15, y - r * 0.55];
  for (let i = 0; i < n; i++) {
    const p = pts[i] ?? [x, y];
    const q = pts[(i + 1) % n] ?? [x, y];
    const mid = Math.atan2((p[1] + q[1]) / 2 - y, (p[0] + q[0]) / 2 - x);
    const l = 0.75 + 0.5 * Math.cos(mid + (3 * Math.PI) / 4);
    poly(g, [top[0], top[1], p[0], p[1], q[0], q[1]], shade(HEX.g4, l * dim));
  }
}

function drawCrater(g: Ctx, tiles: Pt[], R: () => number): void {
  let sx = 0;
  let sy = 0;
  for (const [x, y] of tiles) {
    sx += (x + 0.5) * PX;
    sy += (y + 0.5) * PX;
  }
  const cx = sx / tiles.length;
  const cy = sy / tiles.length;
  const rad = Math.sqrt(tiles.length / Math.PI) * PX;
  const n = 11;
  const jit = Array.from({ length: n }, () => 0.92 + R() * 0.16);
  const at = (i: number, k: number, ky = k): Pt => {
    const a = (i / n) * TAU;
    const j = jit[i % n] ?? 1;
    return [cx + Math.cos(a) * rad * k * j, cy + Math.sin(a) * rad * ky * j];
  };
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * TAU;
    const outer = 0.8 + 0.42 * Math.cos(a + (3 * Math.PI) / 4);
    const [p0, p1] = [at(i, 1.32, 1.22), at(i + 1, 1.32, 1.22)];
    const [q0, q1] = [at(i, 1.08, 0.98), at(i + 1, 1.08, 0.98)];
    poly(g, [p0[0], p0[1], p1[0], p1[1], q1[0], q1[1], q0[0], q0[1]], shade(HEX.g3, outer));
  }
  for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * TAU;
    const inner = 0.5 + 0.62 * Math.max(0, Math.cos(a - Math.PI / 4));
    const [p0, p1] = [at(i, 1.08, 0.98), at(i + 1, 1.08, 0.98)];
    const [q0, q1] = [at(i, 0.62, 0.55), at(i + 1, 0.62, 0.55)];
    const ql: Pt = [q0[0] + rad * 0.06, q0[1] + rad * 0.08];
    const qr: Pt = [q1[0] + rad * 0.06, q1[1] + rad * 0.08];
    poly(g, [p0[0], p0[1], p1[0], p1[1], qr[0], qr[1], ql[0], ql[1]], shade(HEX.g3, inner));
  }
  const floor: number[] = [];
  for (let i = 0; i < n; i++) {
    const q = at(i, 0.62, 0.55);
    floor.push(q[0] + rad * 0.06, q[1] + rad * 0.08);
  }
  poly(g, floor, HEX.dark);
  poly(g, floor.map((v, i) => (i % 2 ? cy + 0.08 * rad + (v - cy - 0.08 * rad) * 0.55 + rad * 0.08 : cx + (v - cx) * 0.55 + rad * 0.1)), '#17161d');
  for (let i = 0; i < Math.round(rad / 12); i++) {
    const a = R() * TAU;
    const d = R() * rad * 0.35;
    boulder(g, cx + Math.cos(a) * d, cy + rad * 0.1 + Math.sin(a) * d * 0.7, 2 + R() * 3, R, 0.55);
  }
}

function drawRidge(g: Ctx, tiles: Pt[], R: () => number): void {
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of tiles) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const horiz = maxX - minX >= maxY - minY;
  const a: Pt = horiz ? [(minX + 0.5) * PX - 12, ((minY + maxY) / 2 + 0.5) * PX] : [((minX + maxX) / 2 + 0.5) * PX, (minY + 0.5) * PX - 12];
  const b: Pt = horiz ? [(maxX + 0.5) * PX + 12, a[1]] : [a[0], (maxY + 0.5) * PX + 12];
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const d: Pt = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
  const nrm: Pt = [-d[1], d[0]];
  const half = horiz ? 22 : 26;
  const segs = Math.max(2, Math.round(len / 22));
  const L: Pt[] = [];
  const Rt: Pt[] = [];
  const C: Pt[] = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const px = a[0] + (b[0] - a[0]) * t;
    const py = a[1] + (b[1] - a[1]) * t;
    const taper = Math.min(1, Math.min(t, 1 - t) * 5 + 0.25);
    const h = (22 + R() * 10) * taper;
    const w = half * (0.9 + R() * 0.2) * Math.min(1, taper + 0.3);
    L.push([px - nrm[0] * w, py - nrm[1] * w]);
    Rt.push([px + nrm[0] * w, py + nrm[1] * w]);
    C.push([px + (R() - 0.5) * 3 - h * 0.25, py - h]);
  }
  g.save();
  g.filter = 'blur(4px)';
  const sh: number[] = [];
  for (const p of L) sh.push(p[0] + 14, p[1] + 14);
  for (let i = Rt.length - 1; i >= 0; i--) {
    const p = Rt[i] ?? [0, 0];
    sh.push(p[0] + 16, p[1] + 16);
  }
  poly(g, sh, 'rgba(0,0,0,0.38)');
  g.restore();
  const light: Pt = [-Math.SQRT1_2, -Math.SQRT1_2];
  const sides: [Pt[], number][] = [
    [L, -1],
    [Rt, 1],
  ];
  sides.sort((s1, s2) => s2[1] * nrm[1] - s1[1] * nrm[1]);
  for (const [edge, sgn] of sides) {
    const sideN: Pt = [nrm[0] * sgn, nrm[1] * sgn];
    const base = 0.78 + 0.5 * (sideN[0] * light[0] + sideN[1] * light[1]);
    for (let i = 0; i < segs; i++) {
      const p0 = edge[i] ?? [0, 0];
      const p1 = edge[i + 1] ?? [0, 0];
      const c0 = C[i] ?? [0, 0];
      const c1 = C[i + 1] ?? [0, 0];
      const slope = (c1[1] - c0[1]) * 0.012 * (horiz ? 1 : 0);
      const f = base + slope + (R() - 0.5) * 0.08;
      poly(g, [p0[0], p0[1], p1[0], p1[1], c1[0], c1[1]], shade(HEX.g4, f));
      poly(g, [p0[0], p0[1], c1[0], c1[1], c0[0], c0[1]], shade(HEX.g4, f * 1.06));
    }
  }
  const capA = C[0] ?? a;
  const capB = C[segs] ?? b;
  const l0 = L[0] ?? a;
  const r0 = Rt[0] ?? a;
  const ln = L[segs] ?? b;
  const rn = Rt[segs] ?? b;
  const ta: Pt = [a[0] - d[0] * 8, a[1] - d[1] * 8];
  const tb: Pt = [b[0] + d[0] * 8, b[1] + d[1] * 8];
  poly(g, [ta[0], ta[1], l0[0], l0[1], capA[0], capA[1]], shade(HEX.g4, 1.1));
  poly(g, [ta[0], ta[1], capA[0], capA[1], r0[0], r0[1]], shade(HEX.g4, horiz ? 0.75 : 0.95));
  poly(g, [tb[0], tb[1], ln[0], ln[1], capB[0], capB[1]], shade(HEX.g4, horiz ? 0.9 : 0.7));
  poly(g, [tb[0], tb[1], capB[0], capB[1], rn[0], rn[1]], shade(HEX.g4, 0.6));
  g.strokeStyle = 'rgba(255,255,255,0.22)';
  g.lineWidth = 1.2;
  g.beginPath();
  C.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])));
  g.stroke();
}

function lavaColumns(map: GameMap): { segs: { x: number; top: number; bot: number }[][] } {
  const segs: { x: number; top: number; bot: number }[][] = [];
  let cur: { x: number; top: number; bot: number }[] = [];
  for (let x = 0; x < map.w; x++) {
    let top = -1;
    let bot = -1;
    for (let y = 0; y < map.h; y++) {
      if (map.tiles[y * map.w + x] === Terrain.Lava) {
        if (top < 0) top = y;
        bot = y;
      }
    }
    if (top < 0) {
      if (cur.length) segs.push(cur);
      cur = [];
    } else cur.push({ x, top, bot });
  }
  if (cur.length) segs.push(cur);
  return { segs };
}


interface LavaFit {
  x0: number;
  x1: number;
  a: number;
  b: number;
  half: number;
  capL: boolean;
  capR: boolean;
}

function fitLava(seg: { x: number; top: number; bot: number }[], map: GameMap): LavaFit {
  const n = seg.length;
  let sx = 0;
  let sy = 0;
  let sxx = 0;
  let sxy = 0;
  let sh = 0;
  for (const c of seg) {
    const x = (c.x + 0.5) * PX;
    const y = ((c.top + c.bot + 1) / 2) * PX;
    sx += x;
    sy += y;
    sxx += x * x;
    sxy += x * y;
    sh += (c.bot + 1 - c.top) * PX;
  }
  const den = n * sxx - sx * sx;
  const b = n > 1 && den !== 0 ? (n * sxy - sx * sy) / den : 0;
  const a = (sy - b * sx) / n;
  const f = seg[0];
  const l = seg[n - 1];
  const capL = (f?.x ?? 0) > 0;
  const capR = (l?.x ?? 0) < map.w - 1;
  return { x0: capL ? (f?.x ?? 0) * PX : -MARGIN - 40, x1: capR ? ((l?.x ?? 0) + 1) * PX : map.w * PX + MARGIN + 40, a, b, half: sh / n / 2, capL, capR };
}

function lavaOutline(fit: LavaFit, inset: number, extend: number): Pt[] {
  const top: Pt[] = [];
  const bot: Pt[] = [];
  const h = fit.half - inset;
  const x0 = fit.x0 - (fit.capL ? extend : 0);
  const x1 = fit.x1 + (fit.capR ? extend : 0);
  const steps = Math.max(2, Math.round((x1 - x0) / PX));
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const c = fit.a + fit.b * x;
    top.push([x, c - h]);
    bot.push([x, c + h]);
  }
  const out: Pt[] = [];
  if (fit.capL) out.push([x0 - h * 0.35, fit.a + fit.b * x0]);
  out.push(...top);
  if (fit.capR) out.push([x1 + h * 0.35, fit.a + fit.b * x1]);
  out.push(...bot.reverse());
  return out;
}

function polyPath(g: Ctx, pts: Pt[]): void {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const p = pts[i] ?? [0, 0];
    const q = pts[(i + 1) % n] ?? p;
    const m: Pt = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    if (i === 0) {
      const z = pts[n - 1] ?? p;
      g.moveTo((z[0] + p[0]) / 2, (z[1] + p[1]) / 2);
    }
    g.quadraticCurveTo(p[0], p[1], m[0], m[1]);
  }
  g.closePath();
}

function drawLava(g: Ctx, map: GameMap, R: () => number): [number, number][][] {
  const { segs } = lavaColumns(map);
  const lines: [number, number][][] = [];
  for (const seg of segs) {
    const fit = fitLava(seg, map);
    const outer = lavaOutline(fit, -7, 6);
    g.save();
    g.shadowColor = HEX.lava;
    g.shadowBlur = 42;
    g.beginPath();
    polyPath(g, outer);
    g.fillStyle = '#a3260c';
    g.fill();
    g.restore();
    g.beginPath();
    polyPath(g, outer);
    g.strokeStyle = 'rgba(255,140,60,0.6)';
    g.lineWidth = 2.5;
    g.stroke();
    const body = lavaOutline(fit, 6, 0);
    const midX = (fit.x0 + fit.x1) / 2;
    const midY = fit.a + fit.b * midX;
    const lg = g.createLinearGradient(midX + fit.b * fit.half, midY - fit.half, midX - fit.b * fit.half, midY + fit.half);
    lg.addColorStop(0, '#ffa23a');
    lg.addColorStop(0.5, '#ff7a24');
    lg.addColorStop(1, '#ff3d12');
    g.beginPath();
    polyPath(g, body);
    g.fillStyle = lg;
    g.fill();
    const core = lavaOutline(fit, fit.half * 0.62, -6);
    g.save();
    g.filter = 'blur(5px)';
    g.beginPath();
    polyPath(g, core);
    g.fillStyle = 'rgba(255,220,130,0.5)';
    g.fill();
    g.restore();
    const len = fit.x1 - fit.x0;
    const n = Math.round(len / 22);
    for (let i = 0; i < n; i++) {
      const x = fit.x0 + R() * len;
      const y = fit.a + fit.b * x + (R() - 0.5) * fit.half * 1.4;
      const r = 2 + R() * 4;
      poly(g, [x - r, y, x - r * 0.2, y - r * 0.6, x + r, y - r * 0.1, x + r * 0.3, y + r * 0.6], 'rgba(120,26,8,0.5)');
    }
    const line: [number, number][] = [];
    const ex = fit.capL ? fit.x0 + 10 : fit.x0;
    const fx = fit.capR ? fit.x1 - 10 : fit.x1;
    line.push([ex, fit.a + fit.b * ex], [fx, fit.a + fit.b * fx]);
    lines.push(line);
  }
  return lines;
}

function drawPad(g: Ctx, x: number, y: number, r: number, accent: string | null): void {
  const pts: number[] = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * TAU + TAU / 16;
    pts.push(x + Math.cos(a) * r, y + Math.sin(a) * r * 0.72);
  }
  poly(g, pts.map((v, i) => v + (i % 2 ? 4 : 3)), 'rgba(0,0,0,0.25)');
  poly(g, pts, '#34333d');
  for (let k = 0; k < 8; k++) {
    const a = ((k + 0.5) / 8) * TAU + TAU / 16;
    const l = 0.85 + 0.35 * Math.cos(a + (3 * Math.PI) / 4);
    const i0 = k * 2;
    const i1 = ((k + 1) % 8) * 2;
    poly(g, [pts[i0] ?? 0, pts[i0 + 1] ?? 0, pts[i1] ?? 0, pts[i1 + 1] ?? 0, x + ((pts[i1] ?? 0) - x) * 0.84, y + ((pts[i1 + 1] ?? 0) - y) * 0.84, x + ((pts[i0] ?? 0) - x) * 0.84, y + ((pts[i0 + 1] ?? 0) - y) * 0.84], shade('#55535f', l));
  }
  if (accent) {
    g.strokeStyle = rgba(accent, 0.35);
    g.lineWidth = 2;
    g.setLineDash([10, 8]);
    g.beginPath();
    g.ellipse(x, y, r * 0.66, r * 0.66 * 0.72, 0, 0, TAU);
    g.stroke();
    g.setLineDash([]);
  }
}

export function buildTerrain(scene: Phaser.Scene, map: GameMap, key: string): TerrainInfo {
  const W = map.w * PX + 2 * MARGIN;
  const H = map.h * PX + 2 * MARGIN;
  if (scene.textures.exists(key)) scene.textures.remove(key);
  const tex = scene.textures.createCanvas(key, W, H);
  if (!tex) return { lava: [] };
  const g = tex.getContext();
  const R = rng(9137);
  g.save();
  g.translate(MARGIN, MARGIN);
  drawGround(g, map, R);
  const tileAt = (x: number, y: number): number => (x < 0 || y < 0 || x >= map.w || y >= map.h ? -1 : (map.tiles[y * map.w + x] ?? -1));
  const busy = (x: number, y: number): boolean => [...map.rigs, ...map.hq].some(([sx, sy]) => Math.abs(sx - x) <= 3 && Math.abs(sy - y) <= 3);
  for (let i = 0; i < 26; i++) {
    const tx = Math.floor(R() * map.w);
    const ty = Math.floor(R() * map.h);
    if (tileAt(tx, ty) !== Terrain.Ground || busy(tx, ty)) continue;
    const cx = (tx + R()) * PX;
    const cy = (ty + R()) * PX;
    const r = 6 + R() * 9;
    ellipse(g, cx - 1, cy - 1, r + 2, (r + 2) * 0.8, 'rgba(130,126,142,0.22)');
    ellipse(g, cx + 1, cy + 1, r, r * 0.8, 'rgba(18,18,24,0.32)');
  }
  for (let i = 0; i < 260; i++) {
    const tx = Math.floor(R() * map.w);
    const ty = Math.floor(R() * map.h);
    if (tileAt(tx, ty) !== Terrain.Ground || busy(tx, ty)) continue;
    boulder(g, (tx + R()) * PX, (ty + R()) * PX, 1.5 + R() * 3.5, R);
  }
  for (let i = 0; i < 140; i++) {
    const side = Math.floor(R() * 4);
    const along = R();
    const depth = 20 + R() * (MARGIN - 40);
    const Wm = map.w * PX;
    const Hm = map.h * PX;
    const [x, y] = side === 0 ? [along * Wm, -depth] : side === 1 ? [along * Wm, Hm + depth] : side === 2 ? [-depth, along * Hm] : [Wm + depth, along * Hm];
    boulder(g, x, y, 6 + R() * 18, R, 0.6);
  }
  const info: TerrainInfo = { lava: drawLava(g, map, R) };
  map.hq.forEach(([x, y], i) => drawPad(g, (x + 0.5) * PX, (y + 0.5) * PX + 8, 74, i === 0 ? HEX.blue : HEX.red));
  for (const [x, y] of map.rigs) drawPad(g, (x + 0.5) * PX, (y + 0.5) * PX + 4, 46, null);
  for (const comp of components(map, Terrain.Crater)) drawCrater(g, comp, R);
  const ridges = components(map, Terrain.Ridge).sort((p, q) => Math.min(...p.map((t) => t[1])) - Math.min(...q.map((t) => t[1])));
  for (const comp of ridges) drawRidge(g, comp, R);
  g.restore();
  tex.refresh();
  return info;
}

export function buildMinimap(scene: Phaser.Scene, map: GameMap, key: string, w: number, h: number, pad: number): void {
  if (scene.textures.exists(key)) scene.textures.remove(key);
  const tex = scene.textures.createCanvas(key, w + 2 * pad, h + 2 * pad);
  if (!tex) return;
  const g = tex.getContext();
  g.translate(pad, pad);
  g.fillStyle = '#2f2e38';
  g.fillRect(0, 0, w, h);
  const tw = w / map.w;
  const th = h / map.h;
  for (let y = 0; y < map.h; y++) {
    for (let x = 0; x < map.w; x++) {
      const t = map.tiles[y * map.w + x];
      if (t === Terrain.Ground) {
        g.fillStyle = (x * 7 + y * 13) % 5 === 0 ? '#353440' : '#32313b';
        g.fillRect(x * tw, y * th, tw + 0.5, th + 0.5);
      } else if (t === Terrain.Ridge) {
        g.fillStyle = '#6a6676';
        g.fillRect(x * tw, y * th, tw + 0.5, th + 0.5);
      } else if (t === Terrain.Crater) {
        g.fillStyle = '#1c1b22';
        g.fillRect(x * tw, y * th, tw + 0.5, th + 0.5);
      }
    }
  }
  g.save();
  g.shadowColor = HEX.lava;
  g.shadowBlur = 8;
  g.fillStyle = HEX.lava;
  for (let y = 0; y < map.h; y++) for (let x = 0; x < map.w; x++) if (map.tiles[y * map.w + x] === Terrain.Lava) g.fillRect(x * tw, y * th, tw + 0.5, th + 0.5);
  g.restore();
  g.strokeStyle = 'rgba(255,255,255,0.08)';
  g.strokeRect(0.5, 0.5, w - 1, h - 1);
  tex.refresh();
}
