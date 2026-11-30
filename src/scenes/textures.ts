import Phaser from 'phaser';
import { UNIT_TYPES } from '../sim/config';
import {
  type Ctx,
  diamond,
  drawBarrel,
  drawCraft,
  drawCraftShadow,
  drawFireball,
  drawFlame,
  drawHQ,
  drawPuff,
  drawRig,
  drawRing,
  drawUnit,
  drawWalker,
  hexagon,
  poly,
  radialGlow,
  softShadow,
} from './art';
import { HEX } from './style';

const ORIGINS = new Map<string, [number, number]>();

export function bake(scene: Phaser.Scene, key: string, w: number, h: number, ax: number, ay: number, draw: (g: Ctx) => void): void {
  ORIGINS.set(key, [ax / w, ay / h]);
  if (scene.textures.exists(key)) return;
  const tex = scene.textures.createCanvas(key, w, h);
  if (!tex) return;
  const g = tex.getContext();
  g.save();
  g.translate(ax, ay);
  draw(g);
  g.restore();
  tex.refresh();
}

export function image(scene: Phaser.Scene, x: number, y: number, key: string): Phaser.GameObjects.Image {
  const im = scene.add.image(x, y, key);
  const o = ORIGINS.get(key);
  if (o) im.setOrigin(o[0], o[1]);
  return im;
}

export function setTex(im: Phaser.GameObjects.Image, key: string): void {
  if (im.texture.key === key) return;
  im.setTexture(key);
  const o = ORIGINS.get(key);
  if (o) im.setOrigin(o[0], o[1]);
}

export const GLOWS: Record<string, string> = {
  ore: HEX.ore,
  blue: HEX.blue,
  blueHi: HEX.blueHi,
  red: HEX.red,
  redHi: HEX.redHi,
  neutral: HEX.neutral,
  white: '#ffffff',
  lava: '#ff7a2a',
  green: '#6fe39a',
};

export const CRAFT_SCALE = 0.95;

export function bakeAll(scene: Phaser.Scene): void {
  for (const side of [0, 1] as const) {
    for (const t of UNIT_TYPES) bake(scene, 'u_' + t + '_' + side, 48, 48, 24, 26, (g) => drawUnit(g, side, t));
    bake(scene, 'craft_' + side, 80, 64, 30, 32, (g) => drawCraft(g, side, CRAFT_SCALE));
    bake(scene, 'walker_' + side + '_0', 64, 64, 32, 34, (g) => drawWalker(g, side, 0));
    bake(scene, 'walker_' + side + '_1', 64, 64, 32, 34, (g) => drawWalker(g, side, 1));
    bake(scene, 'hq_' + side, 180, 170, 80, 110, (g) => drawHQ(g, side));
  }
  for (const s of [0, 1, null] as const) {
    const k = s === null ? 'n' : String(s);
    bake(scene, 'rig_' + k, 110, 120, 44, 96, (g) => drawRig(g, s));
    bake(scene, 'ring_' + k, 150, 100, 75, 50, (g) => drawRing(g, s, 54, 28));
  }
  bake(scene, 'barrel', 28, 8, 2, 4, drawBarrel);
  bake(scene, 'craft_sh', 80, 64, 30, 32, (g) => drawCraftShadow(g, CRAFT_SCALE));
  bake(scene, 'flame', 100, 48, 96, 24, (g) => drawFlame(g, 80));
  bake(scene, 'shadow', 64, 32, 32, 16, (g) => softShadow(g, 0, 0, 30, 14, 0.5));
  for (const [k, c] of Object.entries(GLOWS)) bake(scene, 'glow_' + k, 64, 64, 32, 32, (g) => radialGlow(g, 0, 0, 32, c));
  bake(scene, 'fireball', 128, 128, 64, 64, (g) => drawFireball(g, 62));
  bake(scene, 'smoke0', 64, 64, 32, 32, (g) => drawPuff(g, 26, '#17161c', 0.8, 3));
  bake(scene, 'smoke1', 64, 64, 32, 32, (g) => drawPuff(g, 26, '#2a2830', 0.75, 11));
  bake(scene, 'dust', 48, 48, 24, 24, (g) => drawPuff(g, 18, '#beb4c8', 0.4, 5));
  bake(scene, 'spark', 12, 12, 6, 6, (g) => {
    g.fillStyle = '#fff1b0';
    g.fillRect(-2, -2, 4, 4);
    g.fillStyle = 'rgba(255,200,90,0.5)';
    g.fillRect(-4, -1, 8, 2);
    g.fillRect(-1, -4, 2, 8);
  });
  bake(scene, 'hud_ore', 40, 48, 20, 24, (g) => diamond(g, 0, 0, 10, 16, HEX.ore, 12));
  bake(scene, 'hud_ore_s', 20, 24, 10, 12, (g) => diamond(g, 0, 0, 5, 8, HEX.ore, 5));
  const hexes: [string, string, number][] = [
    ['0', HEX.blue, 9],
    ['1', HEX.red, 9],
    ['n', '#3d3c47', 0],
  ];
  for (const [k, c, b] of hexes) bake(scene, 'hex_' + k, 36, 36, 18, 18, (g) => hexagon(g, 0, 0, 9, c, b));
  const cells: [string, string, number][] = [
    ['on', '#6fe39a', 8],
    ['low', '#ff6a4a', 8],
    ['off', '#2c2b36', 0],
  ];
  for (const [k, c, b] of cells)
    bake(scene, 'cell_' + k, 32, 32, 16, 16, (g) => {
      g.save();
      if (b) {
        g.shadowColor = c;
        g.shadowBlur = b;
      }
      poly(g, [-5, 8, 3, -8, 9, -8, 1, 8], c);
      g.restore();
    });
  bake(scene, 'card_glow', 100, 64, 50, 32, (g) => {
    g.scale(1, 0.64);
    radialGlow(g, 0, 0, 50, HEX.blue, 0.45);
  });
  bake(scene, 'vignette', 256, 256, 0, 0, (g) => {
    const gr = g.createRadialGradient(128, 128, 70, 128, 128, 182);
    gr.addColorStop(0, 'rgba(0,0,0,0)');
    gr.addColorStop(1, 'rgba(0,0,0,0.55)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 256, 256);
  });
}
