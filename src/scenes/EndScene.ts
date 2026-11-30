import Phaser from 'phaser';
import { backdrop, glassBox, glassButton, hoverCraft, logo } from './menu';
import { FONT, HEX } from './style';

export interface EndData {
  won: boolean;
  seconds: number;
  rigs: number;
  ore: number;
  difficulty: string;
}

export class EndScene extends Phaser.Scene {
  private stopCraft: (() => void) | null = null;

  constructor() {
    super('end');
  }

  create(data: EndData): void {
    const again = (): void => {
      this.scene.start('game', { difficulty: data.difficulty });
    };
    const title = (): void => {
      this.scene.start('title');
    };
    const draw = (): void => {
      this.stopCraft?.();
      this.stopCraft = null;
      this.children.removeAll(true);
      const { width, height } = this.scale;
      const cx = width / 2;
      backdrop(this, data.won ? 21 : 33, data.won ? 'night' : 'dusk');
      if (data.won) this.stopCraft = hoverCraft(this, Math.min(width - 90, cx + 420), height * 0.3, 1.1);
      logo(this, data.won ? 'VICTORY' : 'HQ LOST', cx, height * 0.3, data.won ? ['#fff3cf', '#ffcf5a', '#d87d1e', 'rgba(255,170,60,0.6)'] : ['#ffd8d0', '#ff5a46', '#a8201a', 'rgba(255,70,50,0.55)']);
      const mins = Math.floor(data.seconds / 60);
      const secs = String(data.seconds % 60).padStart(2, '0');
      this.add.text(cx, height * 0.3 + 44, data.won ? 'Rival HQ destroyed' : 'Your HQ was destroyed', { fontFamily: FONT, fontSize: '20px', color: '#d8d4de' }).setOrigin(0.5);
      const stats: [string, string][] = [
        ['TIME', mins + ':' + secs],
        ['RIGS HELD', data.rigs + '/6'],
        ['ORE EARNED', data.ore.toLocaleString()],
        ['DIFFICULTY', data.difficulty === 'easy' ? 'Easy' : 'Normal'],
      ];
      const pw = Math.min(width - 40, 560);
      const ph = 84;
      const px = cx - pw / 2;
      const py = height * 0.3 + 80;
      glassBox(this, px, py, pw, ph);
      stats.forEach(([k, v], i) => {
        const x = px + (pw / stats.length) * (i + 0.5);
        this.add.text(x, py + 22, k, { fontFamily: FONT, fontSize: '11px', fontStyle: '600', color: HEX.dim }).setOrigin(0.5).setLetterSpacing(1);
        this.add.text(x, py + 52, v, { fontFamily: FONT, fontSize: '22px', fontStyle: '600', color: i === 2 ? HEX.ore : HEX.text }).setOrigin(0.5);
      });
      const by = py + ph + 56;
      glassButton(this, cx - 120, by, 220, 48, 'Play again  (Enter)', true, again);
      glassButton(this, cx + 120, by, 220, 48, 'Title  (T)', false, title);
    };
    draw();
    this.scale.on('resize', draw);
    this.events.once('shutdown', () => {
      this.scale.off('resize', draw);
      this.stopCraft?.();
      this.stopCraft = null;
    });
    this.input.keyboard?.on('keydown-ENTER', again);
    this.input.keyboard?.on('keydown-T', title);
  }
}
