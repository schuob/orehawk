import type { UnitType } from '../sim/config';
import { HEX, sideHex, sideHi } from './style';

export type Ctx = CanvasRenderingContext2D;
export const TAU = Math.PI * 2;

export function shade(hex: string, f: number): string {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, ((n >> 16) & 255) * f)) | 0;
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) * f)) | 0;
  const b = Math.max(0, Math.min(255, (n & 255) * f)) | 0;
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

export function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return 'rgba(' + ((n >> 16) & 255) + ',' + ((n >> 8) & 255) + ',' + (n & 255) + ',' + a + ')';
}

export function rng(seed: number): () => number {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

export function poly(g: Ctx, pts: number[], fill?: string): void {
  g.beginPath();
  g.moveTo(pts[0] ?? 0, pts[1] ?? 0);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i] ?? 0, pts[i + 1] ?? 0);
  g.closePath();
  if (fill) {
    g.fillStyle = fill;
    g.fill();
  }
}

export function roundRect(g: Ctx, x: number, y: number, w: number, h: number, r: number): void {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

export function ellipse(g: Ctx, x: number, y: number, rx: number, ry: number, fill: string): void {
  g.fillStyle = fill;
  g.beginPath();
  g.ellipse(x, y, rx, ry, 0, 0, TAU);
  g.fill();
}

export function softShadow(g: Ctx, x: number, y: number, rx: number, ry: number, a = 0.4): void {
  g.save();
  g.translate(x, y);
  g.scale(1, ry / rx);
  const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
  gr.addColorStop(0, 'rgba(0,0,0,' + a + ')');
  gr.addColorStop(0.6, 'rgba(0,0,0,' + a * 0.75 + ')');
  gr.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = gr;
  g.beginPath();
  g.arc(0, 0, rx, 0, TAU);
  g.fill();
  g.restore();
}

export function isoBox(g: Ctx, x: number, y: number, w: number, d: number, h: number, base: string, accent: string, strip = 6): void {
  const hw = w / 2;
  const hd = d / 2;
  poly(g, [x - hw, y, x, y + hd, x, y + hd - h, x - hw, y - h], shade(base, 0.72));
  poly(g, [x + hw, y, x, y + hd, x, y + hd - h, x + hw, y - h], shade(base, 0.5));
  poly(g, [x, y - hd - h, x + hw, y - h, x, y + hd - h, x - hw, y - h], shade(base, 1.22));
  if (strip > 0) {
    poly(g, [x - hw, y - h, x, y + hd - h, x, y + hd - h + strip, x - hw, y - h + strip], accent);
    poly(g, [x + hw, y - h, x, y + hd - h, x, y + hd - h + strip, x + hw, y - h + strip], shade(accent, 0.7));
  }
  g.strokeStyle = 'rgba(255,255,255,0.18)';
  g.lineWidth = 1;
  g.beginPath();
  g.moveTo(x - hw, y - h);
  g.lineTo(x, y - hd - h);
  g.lineTo(x + hw, y - h);
  g.stroke();
}

export function glowDot(g: Ctx, x: number, y: number, r: number, color: string, blur: number): void {
  g.save();
  g.shadowColor = color;
  g.shadowBlur = blur;
  g.fillStyle = color;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
  g.restore();
}

export function radialGlow(g: Ctx, x: number, y: number, r: number, color: string, core = 0.9): void {
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, rgba(color, core));
  gr.addColorStop(0.35, rgba(color, core * 0.45));
  gr.addColorStop(1, rgba(color, 0));
  g.fillStyle = gr;
  g.beginPath();
  g.arc(x, y, r, 0, TAU);
  g.fill();
}

export function diamond(g: Ctx, x: number, y: number, w: number, h: number, color: string, blur = 0): void {
  g.save();
  if (blur) {
    g.shadowColor = color;
    g.shadowBlur = blur;
  }
  poly(g, [x, y - h, x + w, y, x, y + h, x - w, y], color);
  g.restore();
  poly(g, [x, y - h, x + w, y, x, y], 'rgba(255,255,255,0.45)');
  poly(g, [x, y + h, x - w, y, x, y], 'rgba(0,0,0,0.18)');
}

export function hexagon(g: Ctx, x: number, y: number, r: number, color: string, blur = 0): void {
  g.save();
  if (blur) {
    g.shadowColor = color;
    g.shadowBlur = blur;
  }
  const pts: number[] = [];
  for (let k = 0; k < 6; k++) pts.push(x + Math.cos((k / 6) * TAU) * r, y + Math.sin((k / 6) * TAU) * r);
  poly(g, pts, color);
  g.restore();
  poly(g, [x, y, pts[6] ?? 0, pts[7] ?? 0, pts[8] ?? 0, pts[9] ?? 0], 'rgba(255,255,255,0.22)');
  poly(g, [x, y, pts[0] ?? 0, pts[1] ?? 0, pts[2] ?? 0, pts[3] ?? 0], 'rgba(0,0,0,0.2)');
}

export function drawUnit(g: Ctx, side: 0 | 1, type: UnitType): void {
  const col = sideHex(side);
  const hi = sideHi(side);
  switch (type) {
    case 'drone': {
      g.fillStyle = 'rgba(10,10,18,0.85)';
      g.beginPath();
      g.arc(0, 0, 8, 0, TAU);
      g.fill();
      const gr = g.createRadialGradient(-2.5, -2.5, 0.5, 0, 0, 7);
      gr.addColorStop(0, '#ffffff');
      gr.addColorStop(0.3, hi);
      gr.addColorStop(1, shade(col, 0.55));
      g.fillStyle = gr;
      g.beginPath();
      g.arc(0, 0, 6.5, 0, TAU);
      g.fill();
      break;
    }
    case 'scout': {
      poly(g, [17, 0, -11, -11, -7, 0, -11, 11], 'rgba(10,10,18,0.85)');
      poly(g, [15, 0, -9, -9, -5, 0], hi);
      poly(g, [15, 0, -5, 0, -9, 9], shade(col, 0.6));
      poly(g, [-5, 0, -9, -9, -9, 9], shade(col, 0.4));
      poly(g, [8, -1, 1, -4, 0, -1], '#ffffff');
      break;
    }
    case 'crawler': {
      g.fillStyle = '#16161d';
      g.fillRect(-17, 0, 34, 7);
      isoBox(g, 0, 7, 34, 22, 11, '#4a4956', col, 5);
      const gr = g.createRadialGradient(-2, -9, 1, 0, -6, 8);
      gr.addColorStop(0, hi);
      gr.addColorStop(1, shade(col, 0.7));
      g.fillStyle = 'rgba(10,10,18,0.7)';
      g.beginPath();
      g.arc(0, -5, 8.5, 0, TAU);
      g.fill();
      g.fillStyle = gr;
      g.beginPath();
      g.arc(0, -6, 7, 0, TAU);
      g.fill();
      break;
    }
    case 'flak': {
      isoBox(g, 0, 7, 28, 20, 9, '#4a4956', col, 5);
      for (const bx of [-6, 2]) {
        g.fillStyle = '#16161d';
        g.fillRect(bx - 1, -17, 6, 14);
        g.fillStyle = '#e4e2ea';
        g.fillRect(bx, -16, 4, 12);
        g.fillStyle = hi;
        g.fillRect(bx, -16, 4, 3);
      }
      break;
    }
  }
}

export function drawBarrel(g: Ctx): void {
  g.fillStyle = 'rgba(10,10,18,0.9)';
  g.fillRect(0, -3, 24, 6);
  g.fillStyle = '#5a5866';
  g.fillRect(1, -2, 22, 2);
  g.fillStyle = '#2a2a33';
  g.fillRect(1, 0, 22, 2);
}

export function drawCraft(g: Ctx, side: 0 | 1, s = 1): void {
  const col = sideHex(side);
  const hi = sideHi(side);
  const facets: [number[], string][] = [
    [[36, 0, -8, -28, 0, 0], hi],
    [[36, 0, 0, 0, -8, 28], shade(col, 0.65)],
    [[-8, -28, -24, -24, -12, -4], col],
    [[-8, 28, -24, 24, -12, 4], shade(col, 0.5)],
    [[0, 0, -8, -28, -12, -4], shade(col, 1.1)],
    [[0, 0, -12, 4, -8, 28], shade(col, 0.75)],
    [[0, 0, -12, -4, -18, 0], '#2a3a5a'],
    [[0, 0, -18, 0, -12, 4], '#1d2840'],
  ];
  g.save();
  g.scale(s, s);
  g.save();
  g.lineJoin = 'round';
  g.lineWidth = 3;
  g.strokeStyle = 'rgba(8,8,14,0.75)';
  poly(g, [36, 0, -8, -28, -24, -24, -12, -4, -18, 0, -12, 4, -24, 24, -8, 28]);
  g.stroke();
  g.restore();
  for (const [pts, c] of facets) poly(g, pts, c);
  poly(g, [18, -2, 6, -7, 4, -1], '#e8f6ff');
  g.restore();
}

export function drawCraftShadow(g: Ctx, s = 1): void {
  g.save();
  g.scale(s, s);
  g.filter = 'blur(2px)';
  poly(g, [36, 0, -8, -28, -24, -24, -12, -4, -18, 0, -12, 4, -24, 24, -8, 28], 'rgba(0,0,0,0.38)');
  g.restore();
}

export function drawFlame(g: Ctx, len: number, hue: 'blue' | 'orange' = 'blue'): void {
  g.save();
  g.shadowColor = hue === 'blue' ? '#7fd3ff' : '#ff9a3a';
  g.shadowBlur = 16;
  const pl = g.createLinearGradient(0, 0, -len, 0);
  if (hue === 'blue') {
    pl.addColorStop(0, '#f2fdff');
    pl.addColorStop(0.3, '#6fc8ff');
    pl.addColorStop(1, 'rgba(60,140,255,0)');
  } else {
    pl.addColorStop(0, '#fff8e0');
    pl.addColorStop(0.3, '#ffb54a');
    pl.addColorStop(1, 'rgba(255,90,30,0)');
  }
  g.fillStyle = pl;
  poly(g, [0, -7, -len, 0, 0, 7]);
  g.fill();
  g.restore();
}

export function drawWalker(g: Ctx, side: 0 | 1, frame: 0 | 1): void {
  const col = sideHex(side);
  const hi = sideHi(side);
  const k = frame === 0 ? 0 : 3;
  g.lineCap = 'round';
  g.lineJoin = 'round';
  const legs = (): void => {
    g.beginPath();
    g.moveTo(-9, 0);
    g.lineTo(-18, 10 - k);
    g.lineTo(-13 + k, 20 - k);
    g.moveTo(9, 0);
    g.lineTo(18, 10 + k * 0.3);
    g.lineTo(13 - k, 20);
    g.stroke();
  };
  g.strokeStyle = '#22222b';
  g.lineWidth = 7;
  legs();
  g.strokeStyle = hi;
  g.lineWidth = 2.5;
  legs();
  isoBox(g, 0, -2, 38, 24, 16, '#5b6680', col, 5);
  g.fillStyle = '#e8f6ff';
  g.fillRect(-6, -19, 12, 3);
}

export function drawHQ(g: Ctx, side: 0 | 1): void {
  const col = sideHex(side);
  softShadow(g, 26, 14, 64, 30, 0.45);
  isoBox(g, 0, 0, 88, 64, 40, HEX.g4, col, 7);
  const hd = 32;
  const h = 40;
  g.fillStyle = rgba(sideHi(side), 0.75);
  for (let i = 0; i < 3; i++) {
    const t = 0.2 + i * 0.25;
    const x0 = -44 + 44 * t;
    const y0 = -h + hd * t + 14;
    poly(g, [x0, y0, x0 + 8, y0 + 6, x0 + 8, y0 + 13, x0, y0 + 7]);
    g.fill();
  }
  isoBox(g, 0, -40, 44, 32, 10, HEX.g3, shade(col, 0.85), 3);
  ellipse(g, 0, -50, 13, 9, 'rgba(20,20,28,0.7)');
  g.strokeStyle = rgba(sideHi(side), 0.6);
  g.lineWidth = 1.5;
  g.beginPath();
  g.ellipse(0, -50, 13, 9, 0, 0, TAU);
  g.stroke();
  g.fillStyle = '#3a3944';
  g.fillRect(-1.5, -76, 3, 22);
  glowDot(g, 0, -78, 6, sideHi(side), 18);
  glowDot(g, 0, -78, 3, '#ffffff', 6);
}

export function drawRig(g: Ctx, side: 0 | 1 | null): void {
  const col = sideHex(side);
  softShadow(g, 22, 8, 40, 16, 0.4);
  isoBox(g, 0, 6, 46, 34, 13, HEX.g3, col, 5);
  poly(g, [-14, -4, -3, -58, 0, -58, -2, -4], shade(HEX.g4, 1.35));
  poly(g, [14, -4, 3, -58, 0, -58, 2, -4], shade(HEX.g1, 0.85));
  g.strokeStyle = 'rgba(30,30,38,0.8)';
  g.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    const y0 = -10 - i * 12;
    const w0 = 12 - i * 2.4;
    g.beginPath();
    g.moveTo(-w0, y0);
    g.lineTo(w0 - 2.4, y0 - 12);
    g.stroke();
  }
  diamond(g, 0, -66, 7, 10, HEX.ore, 18);
}

export function drawRing(g: Ctx, side: 0 | 1 | null, rx: number, ry: number): void {
  const col = sideHex(side);
  g.save();
  g.fillStyle = rgba(col, 0.08);
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, 0, TAU);
  g.fill();
  g.shadowColor = col;
  g.shadowBlur = 18;
  g.strokeStyle = col;
  g.lineWidth = 3.5;
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, 0, TAU);
  g.stroke();
  g.shadowBlur = 0;
  g.strokeStyle = rgba('#ffffff', 0.35);
  g.lineWidth = 1;
  g.beginPath();
  g.ellipse(0, 0, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.6);
  g.stroke();
  g.restore();
}

export function drawFireball(g: Ctx, r: number): void {
  const gr = g.createRadialGradient(0, 0, 1, 0, 0, r);
  gr.addColorStop(0, 'rgba(255,251,230,1)');
  gr.addColorStop(0.25, 'rgba(255,214,100,0.95)');
  gr.addColorStop(0.55, 'rgba(255,106,31,0.65)');
  gr.addColorStop(1, 'rgba(255,60,20,0)');
  g.fillStyle = gr;
  g.beginPath();
  g.arc(0, 0, r, 0, TAU);
  g.fill();
}

export function drawPuff(g: Ctx, r: number, hex: string, a: number, seed: number): void {
  const R = rng(seed);
  g.save();
  g.filter = 'blur(1.5px)';
  const n = 7;
  const pts: number[] = [];
  for (let i = 0; i < n; i++) {
    const ang = (i / n) * TAU;
    const rr = r * (0.75 + R() * 0.25);
    pts.push(Math.cos(ang) * rr, Math.sin(ang) * rr);
  }
  poly(g, pts, rgba(hex, a));
  g.filter = 'none';
  poly(g, [0, 0, pts[8] ?? 0, pts[9] ?? 0, pts[10] ?? 0, pts[11] ?? 0, pts[12] ?? 0, pts[13] ?? 0], 'rgba(255,255,255,0.08)');
  g.restore();
}

export function glassPanel(g: Ctx, x: number, y: number, w: number, h: number, r = 10): void {
  const gr = g.createLinearGradient(0, y, 0, y + h);
  gr.addColorStop(0, 'rgba(40,42,54,0.92)');
  gr.addColorStop(1, 'rgba(18,18,26,0.92)');
  g.fillStyle = gr;
  roundRect(g, x, y, w, h, r);
  g.fill();
  g.strokeStyle = 'rgba(255,255,255,0.14)';
  g.lineWidth = 1;
  g.stroke();
  g.fillStyle = 'rgba(255,255,255,0.06)';
  roundRect(g, x + 1, y + 1, w - 2, h / 2, r - 1);
  g.fill();
}

export function drawBackdrop(g: Ctx, W: number, H: number, seed: number, tint: 'night' | 'dusk' = 'night'): void {
  const R = rng(seed);
  const sk = g.createLinearGradient(0, 0, 0, H);
  sk.addColorStop(0, '#05060a');
  sk.addColorStop(0.6, tint === 'night' ? '#161522' : '#1e1418');
  sk.addColorStop(1, '#2a2833');
  g.fillStyle = sk;
  g.fillRect(0, 0, W, H);
  const stars = Math.round((W * H) / 4600);
  for (let i = 0; i < stars; i++) {
    g.fillStyle = 'rgba(255,255,255,' + (0.15 + R() * 0.85).toFixed(2) + ')';
    const s = R() > 0.93 ? 2 : 1.3;
    g.fillRect(R() * W, R() * H * 0.62, s, s);
  }
  const px0 = W * 0.875;
  const py0 = H * 0.17;
  const pr = Math.min(W, H) * 0.13;
  g.save();
  g.shadowColor = 'rgba(255,190,140,0.25)';
  g.shadowBlur = 50;
  g.fillStyle = '#6a4d3e';
  g.beginPath();
  g.arc(px0, py0, pr, 0, TAU);
  g.fill();
  g.restore();
  const n = 14;
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * TAU;
    const a1 = ((i + 1) / n) * TAU;
    const l = 0.5 + 0.7 * Math.max(0, Math.cos((a0 + a1) / 2 + 2.3));
    poly(g, [px0, py0, px0 + Math.cos(a0) * pr, py0 + Math.sin(a0) * pr, px0 + Math.cos(a1) * pr, py0 + Math.sin(a1) * pr], shade('#b0846a', l));
  }
  for (const [ox, oy, rr] of [
    [-0.35, -0.2, 0.18],
    [0.25, 0.35, 0.22],
    [0.3, -0.4, 0.1],
  ] as const) {
    ellipse(g, px0 + ox * pr, py0 + oy * pr, rr * pr, rr * pr * 0.8, 'rgba(60,40,30,0.25)');
  }
  const layers: [number, string, number][] = [
    [0.61, '#2c2a35', 0.9],
    [0.72, '#3a3844', 1],
    [0.83, '#4b4955', 1.1],
  ];
  layers.forEach(([base, col], k) => {
    const pts: [number, number][] = [];
    let x = -40;
    while (x <= W + 120) {
      pts.push([x, H * base - R() * H * (0.125 - k * 0.028)]);
      x += 60 + R() * 90;
    }
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i] ?? [0, 0];
      const [x1, y1] = pts[i + 1] ?? [0, 0];
      const slope = (y1 - y0) / (x1 - x0);
      poly(g, [x0, y0, x1, y1, x1, H, x0, H], shade(col, 1 + Math.max(-0.25, Math.min(0.25, -slope * 0.35))));
      poly(g, [x0, y0, x1, y1, (x0 + x1) / 2, H], shade(col, 0.92));
    }
  });
}

export function drawLogo(g: Ctx, text: string, x: number, y: number, size: number, top: string, mid: string, bottom: string, glow: string): void {
  g.save();
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.font = '800 ' + size + 'px system-ui, -apple-system, "Segoe UI", sans-serif';
  const tg = g.createLinearGradient(0, y - size * 0.8, 0, y);
  tg.addColorStop(0, top);
  tg.addColorStop(0.5, mid);
  tg.addColorStop(1, bottom);
  g.shadowColor = glow;
  g.shadowBlur = size * 0.3;
  g.fillStyle = tg;
  g.fillText(text, x, y);
  g.shadowBlur = 0;
  g.fillText(text, x, y);
  g.restore();
}
