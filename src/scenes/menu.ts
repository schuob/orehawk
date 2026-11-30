import Phaser from 'phaser';
import { drawBackdrop, drawLogo } from './art';
import { COLORS, FONT, HEX } from './style';
import { bakeAll, image } from './textures';

export function backdrop(scene: Phaser.Scene, seed: number, tint: 'night' | 'dusk'): void {
  const { width, height } = scene.scale;
  const key = 'backdrop_' + scene.scene.key;
  if (scene.textures.exists(key)) scene.textures.remove(key);
  const tex = scene.textures.createCanvas(key, Math.max(2, Math.ceil(width)), Math.max(2, Math.ceil(height)));
  if (tex) {
    drawBackdrop(tex.getContext(), width, height, seed, tint);
    tex.refresh();
  }
  scene.add.image(0, 0, key).setOrigin(0);
}

export function logo(scene: Phaser.Scene, text: string, x: number, y: number, colors: [string, string, string, string]): Phaser.GameObjects.Image {
  const key = 'logo_' + text + colors[1];
  if (!scene.textures.exists(key)) {
    const w = 1100;
    const h = 190;
    const tex = scene.textures.createCanvas(key, w, h);
    if (tex) {
      drawLogo(tex.getContext(), text, w / 2, 140, 108, ...colors);
      tex.refresh();
    }
  }
  const im = scene.add.image(x, y, key).setOrigin(0.5, 0.74);
  im.setScale(Math.min(1, (scene.scale.width - 40) / 900));
  return im;
}

export function hoverCraft(scene: Phaser.Scene, x: number, y: number, scale: number): () => void {
  bakeAll(scene);
  const flame = image(scene, x, y, 'flame').setScale(scale).setRotation(-0.2).setBlendMode(Phaser.BlendModes.ADD);
  const body = image(scene, x, y, 'craft_0').setScale(scale).setRotation(-0.2);
  const ca = Math.cos(-0.2);
  const sa = Math.sin(-0.2);
  const tick = (time: number): void => {
    const by = y + Math.sin(time * 0.002) * 6;
    body.setY(by);
    flame.setPosition(x - ca * 10 * scale, by - sa * 10 * scale).setScale(scale * (0.8 + Math.random() * 0.2), scale);
  };
  tick(0);
  scene.events.on('update', tick);
  return () => scene.events.off('update', tick);
}

export function glassButton(scene: Phaser.Scene, x: number, y: number, w: number, h: number, label: string, primary: boolean, onClick: () => void): void {
  const g = scene.add.graphics();
  const draw = (hover: boolean): void => {
    g.clear();
    if (primary) {
      g.lineStyle(10, COLORS.blue, 0.12).strokeRoundedRect(x - w / 2 - 2, y - h / 2 - 2, w + 4, h + 4, 10);
      g.lineStyle(5, COLORS.blue, 0.25).strokeRoundedRect(x - w / 2 - 1, y - h / 2 - 1, w + 2, h + 2, 9);
    }
    g.fillStyle(hover ? 0x2a2c3a : 0x1f202b, 0.94).fillRoundedRect(x - w / 2, y - h / 2, w, h, 8);
    g.fillStyle(0x000000, 0.25).fillRoundedRect(x - w / 2, y, w, h / 2, { tl: 0, tr: 0, bl: 8, br: 8 });
    g.fillStyle(0xffffff, hover ? 0.09 : 0.06).fillRoundedRect(x - w / 2 + 1, y - h / 2 + 1, w - 2, h / 2 - 1, { tl: 7, tr: 7, bl: 0, br: 0 });
    g.lineStyle(primary ? 2 : 1, primary ? COLORS.blue : 0xffffff, primary ? 1 : hover ? 0.3 : 0.14).strokeRoundedRect(x - w / 2, y - h / 2, w, h, 8);
  };
  draw(false);
  scene.add.text(x, y, label, { fontFamily: FONT, fontSize: '19px', fontStyle: '600', color: HEX.text }).setOrigin(0.5);
  const zone = scene.add.zone(x, y, w, h).setInteractive({ useHandCursor: true });
  zone.on('pointerover', () => draw(true));
  zone.on('pointerout', () => draw(false));
  zone.on('pointerdown', onClick);
}

export function glassBox(scene: Phaser.Scene, x: number, y: number, w: number, h: number, alpha = 0.92): Phaser.GameObjects.Graphics {
  const g = scene.add.graphics();
  g.fillStyle(0x1c1d27, alpha).fillRoundedRect(x, y, w, h, 10);
  g.fillStyle(0x000000, 0.2).fillRoundedRect(x, y + h / 2, w, h / 2, { tl: 0, tr: 0, bl: 10, br: 10 });
  g.fillStyle(0xffffff, 0.05).fillRoundedRect(x + 1, y + 1, w - 2, h / 2 - 1, { tl: 9, tr: 9, bl: 0, br: 0 });
  g.lineStyle(1, 0xffffff, 0.14).strokeRoundedRect(x, y, w, h, 10);
  return g;
}
