import Phaser from 'phaser';
import type { Difficulty } from '../sim/ai';
import { COLORS, FONT } from './style';

const HELP = [
  'You pilot a hover-lifter for a mining company on a frontier moon.',
  'Buy units, carry them out, give each an order, and drop them.',
  'Drone crews claim mining rigs (4 crews per rig). Rigs pay ore.',
  'Destroy the rival HQ to win. Watch your power: it drains while flying.',
  '',
  'WASD / arrows  fly          Space  land on legs / lift off',
  'J  fire                      E  pick up / drop',
  'B  buy menu, then 1-4        1-4 while carrying  choose order',
  'Hover over your HQ or a rig to recharge and repair.   Esc  pause',
].join('\n');

export class TitleScene extends Phaser.Scene {
  private difficulty: Difficulty = 'normal';

  constructor() {
    super('title');
  }

  create(): void {
    const draw = (): void => {
      this.children.removeAll(true);
      const { width, height } = this.scale;
      const g = this.add.graphics();
      g.fillStyle(0x3b3f57).fillCircle(width * 0.8, height * 0.22, Math.min(width, height) * 0.12);
      g.fillStyle(0x2a2c3c).fillRect(0, height * 0.78, width, height * 0.22);
      this.add.text(width / 2, height * 0.24, 'ROTORHAUL', { fontFamily: FONT, fontSize: '64px', color: COLORS.accent, fontStyle: 'bold' }).setOrigin(0.5).setLetterSpacing(8);
      this.add.text(width / 2, height * 0.24 + 52, 'Claim the moon. Haul the ore.', { fontFamily: FONT, fontSize: '18px', color: '#c9c7c0' }).setOrigin(0.5);
      const play = this.button(width / 2, height * 0.42, 'Play vs Computer  (Enter)', () => this.start());
      const diff = this.button(width / 2, height * 0.42 + 48, 'Difficulty: ' + (this.difficulty === 'easy' ? 'Easy' : 'Normal') + '  (D)', () => {
        this.difficulty = this.difficulty === 'easy' ? 'normal' : 'easy';
        draw();
      });
      void play;
      void diff;
      this.add.text(width / 2, height * 0.42 + 110, HELP, { fontFamily: FONT, fontSize: '15px', color: '#b9b7c4', align: 'left', lineSpacing: 4 }).setOrigin(0.5, 0);
    };
    draw();
    this.scale.on('resize', draw);
    this.events.once('shutdown', () => this.scale.off('resize', draw));
    this.input.keyboard?.on('keydown-ENTER', () => this.start());
    this.input.keyboard?.on('keydown-D', () => {
      this.difficulty = this.difficulty === 'easy' ? 'normal' : 'easy';
      draw();
    });
  }

  private button(x: number, y: number, label: string, onClick: () => void): Phaser.GameObjects.Text {
    const t = this.add
      .text(x, y, label, { fontFamily: FONT, fontSize: '20px', color: '#e8e6df', backgroundColor: '#22243a', padding: { x: 16, y: 8 } })
      .setOrigin(0.5)
      .setInteractive({ useHandCursor: true });
    t.on('pointerover', () => t.setBackgroundColor('#33365a'));
    t.on('pointerout', () => t.setBackgroundColor('#22243a'));
    t.on('pointerdown', onClick);
    return t;
  }

  private start(): void {
    this.scene.start('game', { difficulty: this.difficulty });
  }
}
