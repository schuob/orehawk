import Phaser from 'phaser';
import { CpuPlayer, type Difficulty } from '../sim/ai';
import { CRAFT, HQ_HP, ORDERS, ORDER_TYPES, TICK_RATE, TILE, UNITS, UNIT_TYPES, type OrderType, type UnitType } from '../sim/config';
import { Terrain } from '../sim/map';
import { createWorld, rigCount, step, type World } from '../sim/sim';
import { type Command, EMPTY_COMMAND, type Side } from '../sim/types';
import type { EndData } from './EndScene';
import { COLORS, FONT, sideColor } from './style';

const PX = 32;
const TICK_MS = 1000 / TICK_RATE;
const toPx = (v: number): number => (v * PX) / TILE;

interface Keys {
  up: Phaser.Input.Keyboard.Key[];
  down: Phaser.Input.Keyboard.Key[];
  left: Phaser.Input.Keyboard.Key[];
  right: Phaser.Input.Keyboard.Key[];
  fire: Phaser.Input.Keyboard.Key;
}

export class GameScene extends Phaser.Scene {
  private world!: World;
  private cpu!: CpuPlayer;
  private difficulty: Difficulty = 'normal';
  private acc = 0;
  private paused = false;
  private buyOpen = false;
  private keys!: Keys;
  private latched: Command = { ...EMPTY_COMMAND };
  private prev = new Map<string, [number, number]>();
  private curr = new Map<string, [number, number]>();
  private dyn!: Phaser.GameObjects.Graphics;
  private hudG!: Phaser.GameObjects.Graphics;
  private hudTop!: Phaser.GameObjects.Text;
  private hudEnemy!: Phaser.GameObjects.Text;
  private hudBuy!: Phaser.GameObjects.Text;
  private hudCarry!: Phaser.GameObjects.Text;
  private hudToast!: Phaser.GameObjects.Text;
  private hudPause!: Phaser.GameObjects.Text;
  private toastUntil = 0;
  private lastHqAlarm = -1000;
  private oreEarned = 0;
  private lastOre = 0;

  constructor() {
    super('game');
  }

  init(data: { difficulty?: Difficulty }): void {
    this.difficulty = data.difficulty ?? 'normal';
    this.acc = 0;
    this.paused = false;
    this.buyOpen = false;
    this.latched = { ...EMPTY_COMMAND };
    this.prev.clear();
    this.curr.clear();
    this.oreEarned = 0;
    this.toastUntil = 0;
    this.lastHqAlarm = -1000;
  }

  create(): void {
    this.world = createWorld((Date.now() & 0x7fffffff) | 1);
    this.cpu = new CpuPlayer(1, this.difficulty);
    this.lastOre = this.world.state.ore[0];
    this.drawTerrain();
    this.dyn = this.add.graphics().setDepth(10);

    const { map } = this.world;
    const margin = 260;
    this.cameras.main.setBounds(-margin, -margin, map.w * PX + 2 * margin, map.h * PX + 2 * margin);

    this.hudG = this.add.graphics().setScrollFactor(0).setDepth(100);
    const textStyle = { fontFamily: FONT, fontSize: '14px', color: '#e8e6df' };
    this.hudTop = this.add.text(16, 14, '', textStyle).setScrollFactor(0).setDepth(101);
    this.hudEnemy = this.add.text(0, 14, '', textStyle).setScrollFactor(0).setDepth(101);
    this.hudBuy = this.add.text(16, 0, '', { ...textStyle, lineSpacing: 3 }).setScrollFactor(0).setDepth(101);
    this.hudCarry = this.add.text(0, 0, '', { ...textStyle, align: 'center', lineSpacing: 3 }).setScrollFactor(0).setDepth(101).setOrigin(0.5, 1);
    this.hudToast = this.add.text(0, 60, '', { ...textStyle, fontSize: '18px', color: COLORS.accent }).setScrollFactor(0).setDepth(101).setOrigin(0.5, 0);
    this.hudPause = this.add.text(0, 0, 'PAUSED\nEsc to resume  \u00b7  Q to quit to title', { fontFamily: FONT, fontSize: '28px', color: '#e8e6df', align: 'center' }).setScrollFactor(0).setDepth(102).setOrigin(0.5).setVisible(false);

    const kb = this.input.keyboard;
    if (!kb) throw new Error('keyboard unavailable');
    const K = Phaser.Input.Keyboard.KeyCodes;
    this.keys = {
      up: [kb.addKey(K.W), kb.addKey(K.UP)],
      down: [kb.addKey(K.S), kb.addKey(K.DOWN)],
      left: [kb.addKey(K.A), kb.addKey(K.LEFT)],
      right: [kb.addKey(K.D), kb.addKey(K.RIGHT)],
      fire: kb.addKey(K.J),
    };
    kb.addCapture([K.SPACE, K.UP, K.DOWN, K.LEFT, K.RIGHT]);
    kb.on('keydown-SPACE', () => (this.latched.toggleMode = true));
    kb.on('keydown-E', () => (this.latched.pickupDrop = true));
    kb.on('keydown-B', () => (this.buyOpen = !this.buyOpen));
    kb.on('keydown-ESC', () => {
      this.paused = !this.paused;
      this.hudPause.setVisible(this.paused);
    });
    kb.on('keydown-Q', () => {
      if (this.paused) this.scene.start('title');
    });
    const numbers = ['ONE', 'TWO', 'THREE', 'FOUR'] as const;
    numbers.forEach((name, i) => {
      kb.on('keydown-' + name, () => this.onNumber(i));
    });
  }

  private onNumber(i: number): void {
    const craft = this.world.state.crafts[0];
    if (craft.carrying !== null) {
      const o: OrderType | undefined = ORDER_TYPES[i];
      if (o) this.latched.order = o;
    } else if (this.buyOpen) {
      const t: UnitType | undefined = UNIT_TYPES[i];
      if (t) this.latched.buy = t;
    }
  }

  private drawTerrain(): void {
    const { map } = this.world;
    const g = this.add.graphics().setDepth(0);
    for (let y = 0; y < map.h; y++) {
      for (let x = 0; x < map.w; x++) {
        const t = map.tiles[y * map.w + x];
        const color =
          t === Terrain.Crater ? COLORS.crater : t === Terrain.Ridge ? COLORS.ridge : t === Terrain.Lava ? COLORS.lava : (x * 7 + y * 13) % 5 === 0 ? COLORS.groundAlt : COLORS.ground;
        g.fillStyle(color).fillRect(x * PX, y * PX, PX, PX);
      }
    }
    for (let y = 0; y < map.h; y++) {
      for (let x = 0; x < map.w; x++) {
        if (map.tiles[y * map.w + x] === Terrain.Ridge) {
          g.fillStyle(0x5c5770).fillRect(x * PX + 4, y * PX + 4, PX - 8, PX - 8);
        } else if (map.tiles[y * map.w + x] === Terrain.Crater) {
          g.lineStyle(1, 0x24232e).strokeRect(x * PX + 0.5, y * PX + 0.5, PX - 1, PX - 1);
        }
      }
    }
  }

  private readCommand(): Command {
    const down = (ks: Phaser.Input.Keyboard.Key[]): boolean => ks.some((k) => k.isDown);
    const cmd: Command = {
      ...this.latched,
      mx: (down(this.keys.right) ? 1 : 0) - (down(this.keys.left) ? 1 : 0),
      my: (down(this.keys.down) ? 1 : 0) - (down(this.keys.up) ? 1 : 0),
      fire: this.keys.fire.isDown,
    };
    this.latched = { ...EMPTY_COMMAND };
    return cmd;
  }

  private snapshot(): void {
    const { state } = this.world;
    [this.prev, this.curr] = [this.curr, this.prev];
    this.curr.clear();
    state.crafts.forEach((c, i) => this.curr.set('c' + i, [c.x, c.y]));
    for (const u of state.units) this.curr.set('u' + u.id, [u.x, u.y]);
  }

  private lerp(key: string, x: number, y: number, a: number): [number, number] {
    const p = this.prev.get(key);
    const c = this.curr.get(key);
    if (!p || !c) return [toPx(x), toPx(y)];
    return [toPx(p[0] + (c[0] - p[0]) * a), toPx(p[1] + (c[1] - p[1]) * a)];
  }

  update(_time: number, delta: number): void {
    if (!this.paused) {
      this.acc += Math.min(delta, 250);
      while (this.acc >= TICK_MS) {
        this.acc -= TICK_MS;
        step(this.world, [this.readCommand(), this.cpu.think(this.world)]);
        this.snapshot();
        this.handleEvents();
        const ore = this.world.state.ore[0];
        if (ore > this.lastOre) this.oreEarned += ore - this.lastOre;
        this.lastOre = ore;
        if (this.world.state.winner !== null) {
          this.finish(this.world.state.winner);
          return;
        }
      }
    }
    this.render(this.acc / TICK_MS);
  }

  private finish(winner: Side): void {
    const data: EndData = {
      won: winner === 0,
      seconds: Math.floor(this.world.state.tick / TICK_RATE),
      rigs: rigCount(this.world.state, 0),
      ore: this.oreEarned,
      difficulty: this.difficulty,
    };
    this.scene.start('end', data);
  }

  private toast(msg: string): void {
    this.hudToast.setText(msg);
    this.toastUntil = this.time.now + 2500;
  }

  private handleEvents(): void {
    const { state } = this.world;
    for (const e of state.events) {
      if (e.kind === 'noFunds' && e.side === 0) this.toast('Not enough ore');
      else if (e.kind === 'unitReady' && e.side === 0) this.toast(UNITS[e.type].name + ' ready');
      else if (e.kind === 'captured') this.toast(e.side === 0 ? 'Rig claimed!' : 'Rival claimed a rig');
      else if (e.kind === 'craftDown' && e.side === 0) this.toast('Your lifter went down. Rebuilding at HQ...');
      else if (e.kind === 'craftDown' && e.side === 1) this.toast('Rival lifter destroyed');
      else if (e.kind === 'hqHit' && e.side === 0 && state.tick - this.lastHqAlarm > TICK_RATE * 5) {
        this.lastHqAlarm = state.tick;
        this.toast('ALERT: your HQ is under attack!');
      }
    }
  }

  private render(a: number): void {
    const { state } = this.world;
    const g = this.dyn;
    g.clear();

    for (const s of state.structures) {
      const x = toPx(s.x);
      const y = toPx(s.y);
      const col = sideColor(s.side);
      if (s.kind === 'hq') {
        g.fillStyle(col, 1).fillRect(x - 22, y - 22, 44, 44);
        g.lineStyle(3, 0x0e0f16).strokeRect(x - 14, y - 14, 28, 28);
        g.fillStyle(0x111111).fillRect(x - 22, y - 32, 44, 5);
        g.fillStyle(0x6fdc6f).fillRect(x - 22, y - 32, (44 * Math.max(0, s.hp)) / HQ_HP, 5);
      } else {
        g.lineStyle(3, col).strokeCircle(x, y, 18);
        g.fillStyle(col, 0.35).fillCircle(x, y, 18);
        g.fillStyle(col).fillTriangle(x - 7, y + 8, x + 7, y + 8, x, y - 10);
        for (const side of [0, 1] as const) {
          for (let i = 0; i < s.capture[side]; i++) g.fillStyle(sideColor(side)).fillCircle(x - 12 + i * 8, y + (side === 0 ? 26 : -26), 3);
        }
      }
    }

    for (const u of state.units) {
      if (u.state === 'carried') continue;
      const [x, y] = this.lerp('u' + u.id, u.x, u.y, a);
      const col = sideColor(u.side);
      g.fillStyle(col, u.state === 'waiting' ? 0.6 : 1);
      switch (u.type) {
        case 'drone':
          g.fillCircle(x, y, 5);
          break;
        case 'scout':
          g.fillTriangle(x - 7, y + 6, x + 7, y + 6, x, y - 8);
          break;
        case 'crawler':
          g.fillRect(x - 9, y - 9, 18, 18);
          g.fillStyle(0x0e0f16).fillRect(x - 2, y - 12, 4, 10);
          break;
        case 'flak':
          g.fillRect(x - 7, y - 7, 14, 14);
          g.fillStyle(0xffffff).fillTriangle(x - 4, y + 3, x + 4, y + 3, x, y - 5);
          break;
      }
      if (u.state === 'active' && u.hp < UNITS[u.type].hp) {
        g.fillStyle(0x111111).fillRect(x - 10, y - 16, 20, 3);
        g.fillStyle(0x6fdc6f).fillRect(x - 10, y - 16, (20 * u.hp) / UNITS[u.type].hp, 3);
      }
      if (u.state === 'active' && u.power <= 0) g.lineStyle(1, 0xffffff, 0.6).strokeCircle(x, y, 11);
    }

    g.lineStyle(1.5, 0xfff2b0, 0.9);
    for (const s of state.shots) g.lineBetween(toPx(s.x1), toPx(s.y1), toPx(s.x2), toPx(s.y2));
    for (const b of state.bullets) g.fillStyle(0xfff2b0).fillCircle(toPx(b.x), toPx(b.y), 3);

    state.crafts.forEach((c, i) => {
      if (c.respawn > 0) return;
      const [x, y] = this.lerp('c' + i, c.x, c.y, a);
      const col = sideColor(c.side);
      if (c.mode === 'fly') {
        g.fillStyle(0x000000, 0.3).fillEllipse(x + 8, y + 14, 26, 10);
        const ang = Math.atan2(c.fy, c.fx);
        const shape: [number, number][] = [
          [16, 0],
          [-10, -12],
          [-5, 0],
          [-10, 12],
        ];
        const pts = shape.map(([px, py]) => new Phaser.Math.Vector2(x + px * Math.cos(ang) - py * Math.sin(ang), y + px * Math.sin(ang) + py * Math.cos(ang)));
        g.fillStyle(col).fillPoints(pts, true);
        g.lineStyle(2, 0xffffff, 0.8).strokePoints(pts, true);
        if (c.carrying !== null) {
          g.lineStyle(1, 0xffffff, 0.7).lineBetween(x, y, x, y + 16);
          g.fillStyle(col).fillRect(x - 5, y + 16, 10, 8);
        }
      } else {
        g.fillStyle(col).fillRect(x - 10, y - 12, 20, 16);
        g.lineStyle(3, col).lineBetween(x - 8, y + 4, x - 12, y + 14).lineBetween(x + 8, y + 4, x + 12, y + 14);
        g.lineStyle(2, 0xffffff, 0.8).strokeRect(x - 10, y - 12, 20, 16);
      }
    });

    const me = state.crafts[0];
    const [cx, cy] = me.respawn > 0 ? [toPx(state.structures[0]?.x ?? 0), toPx(state.structures[0]?.y ?? 0)] : this.lerp('c0', me.x, me.y, a);
    this.cameras.main.centerOn(cx, cy);
    this.renderHud();
  }

  private renderHud(): void {
    const { state, map } = this.world;
    const { width, height } = this.scale;
    const me = state.crafts[0];
    const g = this.hudG;
    g.clear();

    const powerPct = Math.max(0, me.power) / CRAFT.maxPower;
    const bars = Math.ceil(powerPct * 10);
    const powerStr = '\u25ae'.repeat(bars) + '\u25af'.repeat(10 - bars);
    const status = me.respawn > 0 ? 'Rebuilding lifter: ' + Math.ceil(me.respawn / TICK_RATE) + 's' : me.mode === 'fly' ? (me.carrying !== null ? 'Hauling' : 'Flying') : 'Walker';
    this.hudTop.setText('Ore ' + state.ore[0].toLocaleString() + '    Power ' + powerStr + '    Hull ' + Math.max(0, Math.round((me.hp / CRAFT.hp) * 100)) + '%    Rigs ' + rigCount(state, 0) + '/6    ' + status);
    this.hudTop.setColor(powerPct < 0.25 ? '#ff8a7a' : '#e8e6df');
    const enemyHq = state.structures.find((s) => s.kind === 'hq' && s.side === 1);
    const hpPct = enemyHq ? Math.max(0, enemyHq.hp) / HQ_HP : 0;
    const eb = Math.ceil(hpPct * 10);
    this.hudEnemy.setText('Rival HQ ' + '\u2588'.repeat(eb) + '\u2591'.repeat(10 - eb) + '   Rigs ' + rigCount(state, 1) + '/6');
    this.hudEnemy.setX(width - this.hudEnemy.width - 16);

    this.panel(g, 8, 8, this.hudTop.width + 16, this.hudTop.height + 12);
    this.panel(g, width - this.hudEnemy.width - 24, 8, this.hudEnemy.width + 16, this.hudEnemy.height + 12);

    const queued = state.jobs.filter((j) => j.side === 0);
    const waiting = state.units.filter((u) => u.side === 0 && u.state === 'waiting');
    const buyLines = this.buyOpen
      ? ['BUY (press 1-4, B to close)', ...UNIT_TYPES.map((t, i) => i + 1 + '  ' + UNITS[t].name + '  ' + UNITS[t].cost.toLocaleString())]
      : ['B  Buy units'];
    if (queued.length) buyLines.push('Building: ' + queued.map((j) => UNITS[j.type].name + ' ' + Math.ceil(j.ticksLeft / TICK_RATE) + 's').join(', '));
    if (waiting.length) buyLines.push('Ready to pick up: ' + waiting.length);
    this.hudBuy.setText(buyLines.join('\n'));
    this.hudBuy.setY(height - this.hudBuy.height - 16);
    this.panel(g, 8, height - this.hudBuy.height - 24, this.hudBuy.width + 16, this.hudBuy.height + 16);

    const carried = me.carrying === null ? undefined : state.units.find((u) => u.id === me.carrying);
    if (carried) {
      const orderLine = ORDER_TYPES.map((o, i) => (carried.order === o ? '[' : '') + (i + 1) + ' ' + ORDERS[o].name + ' ' + ORDERS[o].cost + (carried.order === o ? ']' : '')).join('    ');
      this.hudCarry.setText('Carrying: ' + UNITS[carried.type].name + (carried.order ? '  \u2014  order: ' + ORDERS[carried.order].name : '  \u2014  pick an order') + ', then E to drop\n' + orderLine);
      this.hudCarry.setPosition(width / 2, height - 16).setVisible(true);
      this.panel(g, width / 2 - this.hudCarry.width / 2 - 8, height - this.hudCarry.height - 24, this.hudCarry.width + 16, this.hudCarry.height + 16);
    } else {
      this.hudCarry.setVisible(false);
    }

    const mmW = 192;
    const mmH = (mmW * map.h) / map.w;
    const mx = width - mmW - 16;
    const my = height - mmH - 16;
    this.panel(g, mx - 6, my - 6, mmW + 12, mmH + 12);
    const sx = mmW / (map.w * TILE);
    g.fillStyle(0x222230).fillRect(mx, my, mmW, mmH);
    const tw = mmW / map.w;
    for (let y = 0; y < map.h; y++) {
      for (let x = 0; x < map.w; x++) {
        const t = map.tiles[y * map.w + x];
        if (t === Terrain.Lava) g.fillStyle(COLORS.lava, 0.8).fillRect(mx + x * tw, my + y * tw, tw, tw);
        else if (t === Terrain.Ridge || t === Terrain.Crater) g.fillStyle(0x4a4658, 0.8).fillRect(mx + x * tw, my + y * tw, tw, tw);
      }
    }
    for (const s of state.structures) g.fillStyle(sideColor(s.side)).fillRect(mx + s.x * sx - (s.kind === 'hq' ? 4 : 3), my + s.y * sx - (s.kind === 'hq' ? 4 : 3), s.kind === 'hq' ? 8 : 6, s.kind === 'hq' ? 8 : 6);
    for (const u of state.units) if (u.state === 'active') g.fillStyle(sideColor(u.side)).fillRect(mx + u.x * sx - 1, my + u.y * sx - 1, 2, 2);
    for (const c of state.crafts) if (c.respawn === 0) g.fillStyle(0xffffff).fillCircle(mx + c.x * sx, my + c.y * sx, c.side === 0 ? 3 : 2);
    const cam = this.cameras.main;
    g.lineStyle(1, 0xffffff, 0.5).strokeRect(mx + (cam.scrollX / PX) * TILE * sx, my + (cam.scrollY / PX) * TILE * sx, (cam.width / PX) * TILE * sx, (cam.height / PX) * TILE * sx);

    this.hudToast.setX(width / 2).setVisible(this.time.now < this.toastUntil);
    this.hudPause.setPosition(width / 2, height / 2);
    if (this.paused) g.fillStyle(0x000000, 0.5).fillRect(0, 0, width, height);
  }

  private panel(g: Phaser.GameObjects.Graphics, x: number, y: number, w: number, h: number): void {
    g.fillStyle(0x0a0c14, 0.75).fillRoundedRect(x, y, w, h, 6);
    g.lineStyle(1, 0x444455, 1).strokeRoundedRect(x, y, w, h, 6);
  }
}
