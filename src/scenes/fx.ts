import Phaser from 'phaser';

interface Particle {
  im: Phaser.GameObjects.Image;
  born: number;
  life: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  s0: number;
  s1: number;
  a0: number;
  rot: number;
  live: boolean;
}

export interface Emit {
  key: string;
  x: number;
  y: number;
  vx?: number;
  vy?: number;
  life: number;
  s0: number;
  s1: number;
  a0?: number;
  add?: boolean;
  delay?: number;
  rot?: number;
}

export class FxPool {
  private items: Particle[] = [];
  private free: Particle[] = [];

  constructor(
    private scene: Phaser.Scene,
    size: number,
    private depth: number,
  ) {
    for (let i = 0; i < size; i++) {
      const im = scene.add.image(0, 0, 'spark').setVisible(false).setActive(false);
      const p: Particle = { im, born: 0, life: 1, x: 0, y: 0, vx: 0, vy: 0, s0: 1, s1: 1, a0: 1, rot: 0, live: false };
      this.items.push(p);
      this.free.push(p);
    }
  }

  emit(now: number, e: Emit): void {
    const p = this.free.pop();
    if (!p) return;
    p.live = true;
    p.born = now + (e.delay ?? 0);
    p.life = e.life;
    p.x = e.x;
    p.y = e.y;
    p.vx = e.vx ?? 0;
    p.vy = e.vy ?? 0;
    p.s0 = e.s0;
    p.s1 = e.s1;
    p.a0 = e.a0 ?? 1;
    p.rot = e.rot ?? 0;
    p.im.setTexture(e.key).setOrigin(0.5).setBlendMode(e.add ? Phaser.BlendModes.ADD : Phaser.BlendModes.NORMAL);
    p.im.setDepth(this.depth + (e.add ? 1 : 0) + e.y / 100000).setRotation(p.rot).setVisible(false);
  }

  update(now: number): void {
    for (const p of this.items) {
      if (!p.live) continue;
      const t = (now - p.born) / p.life;
      if (t < 0) {
        p.im.setVisible(false);
        continue;
      }
      if (t >= 1) {
        p.live = false;
        p.im.setVisible(false);
        this.free.push(p);
        continue;
      }
      const secs = (now - p.born) / 1000;
      const ease = 1 - (1 - t) * (1 - t);
      p.im
        .setVisible(true)
        .setPosition(p.x + p.vx * secs, p.y + p.vy * secs)
        .setScale(p.s0 + (p.s1 - p.s0) * ease)
        .setAlpha(p.a0 * (t < 0.15 ? 0.4 + t * 4 : 1 - (t - 0.15) / 0.85));
    }
  }

  clear(): void {
    for (const p of this.items) {
      if (p.live) this.free.push(p);
      p.live = false;
      p.im.setVisible(false);
    }
  }

  get alive(): number {
    return this.items.length - this.free.length;
  }
}
