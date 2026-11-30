import Phaser from 'phaser';
import type { Difficulty } from '../sim/ai';
import { backdrop, glassBox, glassButton, hoverCraft, logo } from './menu';
import { FONT, HEX } from './style';

const ABOUT = [
  'You pilot a hover-lifter for a mining company on a frontier moon.',
  'Buy units, carry them out, give each an order, and drop them.',
  'Drone crews claim mining rigs (4 crews per rig). Rigs pay ore.',
  'Destroy the rival HQ to win. Watch your power: it drains while flying.',
  'Hover over your HQ or a rig to recharge and repair.',
].join('\n');

const KEYS: [string, string][] = [
  ['WASD / arrows', 'fly'],
  ['Space', 'land on legs / lift off'],
  ['J', 'fire'],
  ['E', 'pick up / drop'],
  ['B', 'buy menu, then 1-4'],
  ['1-4 while carrying', 'choose order'],
  ['Esc', 'pause'],
];

export class TitleScene extends Phaser.Scene {
  private difficulty: Difficulty = 'normal';
  private help = false;
  private stopCraft: (() => void) | null = null;

  constructor() {
    super('title');
  }

  create(): void {
    this.help = false;
    const draw = (): void => {
      this.stopCraft?.();
      this.children.removeAll(true);
      const { width, height } = this.scale;
      backdrop(this, 7, 'night');
      const s = Math.min(1, width / 1280, height / 720);
      const cx = width / 2;
      this.stopCraft = hoverCraft(this, Math.min(width - 90, cx + 330 * s + 70), height * 0.5, 1.25 * Math.max(0.7, s));
      logo(this, 'ROTORHAUL', cx, height * 0.34, ['#fff3cf', '#ffcf5a', '#d87d1e', 'rgba(255,170,60,0.6)']);
      this.add.text(cx, height * 0.34 + 40 * s, 'Claim the moon. Haul the ore.', { fontFamily: FONT, fontSize: '22px', color: '#d8d4de' }).setOrigin(0.5);
      const by = height * 0.5;
      const gap = 60;
      glassButton(this, cx, by, 300, 48, 'Play vs Computer  (Enter)', true, () => this.start());
      glassButton(this, cx, by + gap, 300, 48, 'Difficulty: ' + (this.difficulty === 'easy' ? 'Easy' : 'Normal') + '  (D)', false, () => this.toggleDifficulty(draw));
      glassButton(this, cx, by + gap * 2, 300, 48, 'How to play  (H)', false, () => {
        this.help = !this.help;
        draw();
      });
      this.controlsStrip(width, height);
      if (this.help) this.helpPanel(width, height, draw);
    };
    draw();
    this.scale.on('resize', draw);
    this.events.once('shutdown', () => {
      this.scale.off('resize', draw);
      this.stopCraft?.();
      this.stopCraft = null;
    });
    const kb = this.input.keyboard;
    kb?.on('keydown-ENTER', () => this.start());
    kb?.on('keydown-D', () => this.toggleDifficulty(draw));
    kb?.on('keydown-H', () => {
      this.help = !this.help;
      draw();
    });
    kb?.on('keydown-ESC', () => {
      if (!this.help) return;
      this.help = false;
      draw();
    });
  }

  private toggleDifficulty(draw: () => void): void {
    this.difficulty = this.difficulty === 'easy' ? 'normal' : 'easy';
    draw();
  }

  private controlsStrip(width: number, height: number): void {
    const parts = KEYS.map(([k, v]) => k + '  ' + v);
    const t = this.add.text(width / 2, height - 34, parts.join('     \u00b7     '), { fontFamily: FONT, fontSize: '14px', color: '#d8d4de', align: 'center', wordWrap: { width: width - 80 }, lineSpacing: 4 }).setOrigin(0.5);
    const w = Math.min(width - 32, t.width + 40);
    const h = t.height + 20;
    t.setY(height - 20 - h / 2);
    glassBox(this, width / 2 - w / 2, height - 20 - h, w, h, 0.85);
    this.children.bringToTop(t);
  }

  private helpPanel(width: number, height: number, draw: () => void): void {
    const shade = this.add.graphics().fillStyle(0x000000, 0.55).fillRect(0, 0, width, height);
    shade.setInteractive(new Phaser.Geom.Rectangle(0, 0, width, height), Phaser.Geom.Rectangle.Contains);
    shade.on('pointerdown', () => {
      this.help = false;
      draw();
    });
    const pw = Math.min(width - 40, 620);
    const ph = 400;
    const px = width / 2 - pw / 2;
    const py = Math.max(20, height / 2 - ph / 2);
    glassBox(this, px, py, pw, ph, 1);
    this.add.text(px + 28, py + 22, 'HOW TO PLAY', { fontFamily: FONT, fontSize: '13px', fontStyle: '600', color: HEX.ore }).setLetterSpacing(2);
    this.add.text(px + 28, py + 48, ABOUT, { fontFamily: FONT, fontSize: '15px', color: HEX.text, lineSpacing: 6, wordWrap: { width: pw - 56 } });
    this.add.text(px + 28, py + 200, 'CONTROLS', { fontFamily: FONT, fontSize: '13px', fontStyle: '600', color: HEX.ore }).setLetterSpacing(2);
    KEYS.forEach(([k, v], i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = px + 28 + col * (pw / 2 - 14);
      const y = py + 228 + row * 30;
      const key = this.add.text(x + 8, y, k, { fontFamily: FONT, fontSize: '13px', fontStyle: '600', color: HEX.text });
      const kg = this.add.graphics();
      kg.fillStyle(0xffffff, 0.08).fillRoundedRect(x, y - 4, key.width + 16, 24, 5);
      kg.lineStyle(1, 0xffffff, 0.18).strokeRoundedRect(x, y - 4, key.width + 16, 24, 5);
      this.children.bringToTop(key);
      this.add.text(x + key.width + 26, y, v, { fontFamily: FONT, fontSize: '14px', color: '#c9c5d2' });
    });
    this.add.text(width / 2, py + ph - 26, 'H or Esc to close', { fontFamily: FONT, fontSize: '13px', color: HEX.dim }).setOrigin(0.5);
  }

  private start(): void {
    this.scene.start('game', { difficulty: this.difficulty });
  }
}
