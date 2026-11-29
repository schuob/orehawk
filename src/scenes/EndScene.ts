import Phaser from 'phaser';
import { COLORS, FONT } from './style';

export interface EndData {
  won: boolean;
  seconds: number;
  rigs: number;
  ore: number;
  difficulty: string;
}

export class EndScene extends Phaser.Scene {
  constructor() {
    super('end');
  }

  create(data: EndData): void {
    const { width, height } = this.scale;
    const mins = Math.floor(data.seconds / 60);
    const secs = String(data.seconds % 60).padStart(2, '0');
    this.add.text(width / 2, height * 0.35, data.won ? 'VICTORY' : 'HQ LOST', { fontFamily: FONT, fontSize: '64px', color: data.won ? COLORS.accent : '#e06a5a', fontStyle: 'bold' }).setOrigin(0.5).setLetterSpacing(8);
    const line = (data.won ? 'Rival HQ destroyed' : 'Your HQ was destroyed') + ' in ' + mins + ':' + secs + '  \u00b7  Rigs held ' + data.rigs + '/6  \u00b7  Ore earned ' + data.ore.toLocaleString();
    this.add.text(width / 2, height * 0.35 + 60, line, { fontFamily: FONT, fontSize: '18px', color: '#e8e6df' }).setOrigin(0.5);
    const again = this.add.text(width / 2 - 90, height * 0.55, 'Play again', { fontFamily: FONT, fontSize: '20px', color: '#e8e6df', backgroundColor: '#22243a', padding: { x: 16, y: 8 } }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    const title = this.add.text(width / 2 + 90, height * 0.55, 'Title', { fontFamily: FONT, fontSize: '20px', color: '#e8e6df', backgroundColor: '#22243a', padding: { x: 16, y: 8 } }).setOrigin(0.5).setInteractive({ useHandCursor: true });
    again.on('pointerdown', () => this.scene.start('game', { difficulty: data.difficulty }));
    title.on('pointerdown', () => this.scene.start('title'));
    this.input.keyboard?.on('keydown-ENTER', () => this.scene.start('game', { difficulty: data.difficulty }));
  }
}
