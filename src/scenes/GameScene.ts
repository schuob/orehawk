import Phaser from 'phaser';
import { CpuPlayer, type Difficulty } from '../sim/ai';
import { CRAFT, HQ_HP, ORDERS, ORDER_TYPES, TICK_RATE, TILE, UNITS, UNIT_TYPES, type OrderType, type UnitType } from '../sim/config';
import { createWorld, rigCount, step, type World } from '../sim/sim';
import { type Bullet, type Command, EMPTY_COMMAND, type Side } from '../sim/types';
import type { EndData } from './EndScene';
import { FxPool } from './fx';
import { COLORS, FONT, HEX, sideColor, sideKey } from './style';
import { MARGIN, PX, buildMinimap, buildTerrain } from './terrain';
import { bakeAll, image, setTex } from './textures';

const TICK_MS = 1000 / TICK_RATE;
const toPx = (v: number): number => (v * PX) / TILE;
const MM_W = 192;
const MM_H = 144;
const MM_PAD = 6;

type Img = Phaser.GameObjects.Image;
type Txt = Phaser.GameObjects.Text;

interface Keys {
  up: Phaser.Input.Keyboard.Key[];
  down: Phaser.Input.Keyboard.Key[];
  left: Phaser.Input.Keyboard.Key[];
  right: Phaser.Input.Keyboard.Key[];
  fire: Phaser.Input.Keyboard.Key;
}

interface UnitView {
  shadow: Img;
  body: Img;
  barrel: Img | null;
  seen: boolean;
}

interface StructView {
  ring: Img | null;
  body: Img;
  glow: Img;
}

interface CraftView {
  shadow: Img;
  flame: Img;
  body: Img;
  barrel: Img;
  carry: Img;
  walkShadow: Img;
}

interface Known {
  x: number;
  y: number;
  type: UnitType;
  side: Side;
  carried: boolean;
}

interface RecentShot {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  side: Side;
  born: number;
}

interface LavaPt {
  x: number;
  y: number;
  nx: number;
  ny: number;
}

interface Card {
  glow: Img;
  unit: Img;
  ore: Img;
  name: Txt;
  cost: Txt;
}

interface Chip {
  name: Txt;
  cost: Txt;
  ore: Img;
}

export class GameScene extends Phaser.Scene {
  protected world!: World;
  private cpu!: CpuPlayer;
  private difficulty: Difficulty = 'normal';
  protected acc = 0;
  protected simMs = 0;
  protected paused = false;
  protected buyOpen = false;
  private keys!: Keys;
  private latched: Command = { ...EMPTY_COMMAND };
  private prev = new Map<string, [number, number]>();
  private curr = new Map<string, [number, number]>();
  private toastUntil = 0;
  private lastHqAlarm = -1000;
  private oreEarned = 0;
  private lastOre = 0;

  private fxGround!: FxPool;
  protected fxAir!: FxPool;
  private dyn!: Phaser.GameObjects.Graphics;
  private air!: Phaser.GameObjects.Graphics;
  private glowG!: Phaser.GameObjects.Graphics;
  private lavaG!: Phaser.GameObjects.Graphics;
  private lava: LavaPt[][] = [];
  private unitViews = new Map<number, UnitView>();
  private structViews = new Map<number, StructView>();
  private craftViews: CraftView[] = [];
  private known = new Map<number, Known>();
  private face = new Map<number, number>();
  private aim = new Map<number, number>();
  private lastDust = new Map<number, number>();
  private bulletsSeen = new Map<Bullet, [number, number, number]>();
  private shots: RecentShot[] = [];
  private craftMode: string[] = ['fly', 'fly'];
  private craftPos: [number, number][] = [
    [0, 0],
    [0, 0],
  ];
  private lastHqSpark = [0, 0];
  protected view = { x: 0, y: 0, w: 0, h: 0 };

  private hudBack!: Phaser.GameObjects.Graphics;
  private hudFront!: Phaser.GameObjects.Graphics;
  private pauseG!: Phaser.GameObjects.Graphics;
  private vignette!: Img;
  private oreIcon!: Img;
  private oreText!: Txt;
  private lblPower!: Txt;
  private lblHull!: Txt;
  private lblRigs!: Txt;
  private lblStatus!: Txt;
  private valHull!: Txt;
  private valStatus!: Txt;
  private cells: Img[] = [];
  private hexes: Img[] = [];
  private lblRival!: Txt;
  private lblRivalRigs!: Txt;
  private buyText!: Txt;
  private buyHeader!: Txt;
  private cards: Card[] = [];
  private carryTitle!: Txt;
  private chips: Chip[] = [];
  private minimap!: Img;
  private mmGlows: Img[] = [];
  private hudToast!: Txt;
  private hudPause!: Txt;

  constructor(key = 'game') {
    super(key);
  }

  init(data: { difficulty?: Difficulty }): void {
    this.difficulty = data.difficulty ?? 'normal';
    this.acc = 0;
    this.simMs = 0;
    this.paused = false;
    this.buyOpen = false;
    this.latched = { ...EMPTY_COMMAND };
    this.prev.clear();
    this.curr.clear();
    this.oreEarned = 0;
    this.toastUntil = 0;
    this.lastHqAlarm = -1000;
    this.unitViews.clear();
    this.structViews.clear();
    this.craftViews = [];
    this.known.clear();
    this.face.clear();
    this.aim.clear();
    this.lastDust.clear();
    this.bulletsSeen.clear();
    this.shots = [];
    this.craftMode = ['fly', 'fly'];
    this.cells = [];
    this.hexes = [];
    this.cards = [];
    this.chips = [];
    this.mmGlows = [];
  }

  protected newWorld(): World {
    return createWorld((Date.now() & 0x7fffffff) | 1);
  }

  create(): void {
    this.world = this.newWorld();
    this.cpu = new CpuPlayer(1, this.difficulty);
    this.lastOre = this.world.state.ore[0];
    this.cameras.main.setBackgroundColor('#141319');
    bakeAll(this);
    const { map } = this.world;
    const info = buildTerrain(this, map, 'terrain');
    this.add.image(-MARGIN, -MARGIN, 'terrain').setOrigin(0).setDepth(0);
    this.lava = info.lava.map((line) => this.resample(line, 6));
    buildMinimap(this, map, 'minimap', MM_W, MM_H, MM_PAD);
    this.cameras.main.setBounds(-MARGIN, -MARGIN, map.w * PX + 2 * MARGIN, map.h * PX + 2 * MARGIN);

    this.lavaG = this.add.graphics().setDepth(1).setBlendMode(Phaser.BlendModes.ADD);
    this.fxGround = new FxPool(this, 160, 4);
    this.dyn = this.add.graphics().setDepth(20);
    this.air = this.add.graphics().setDepth(29);
    this.glowG = this.add.graphics().setDepth(35).setBlendMode(Phaser.BlendModes.ADD);
    this.fxAir = new FxPool(this, 420, 40);
    for (let i = 0; i < 2; i++) {
      this.craftViews.push({
        shadow: image(this, 0, 0, 'craft_sh').setDepth(3.6),
        flame: image(this, 0, 0, 'flame').setDepth(29.8).setBlendMode(Phaser.BlendModes.ADD),
        body: image(this, 0, 0, 'craft_' + i).setDepth(30),
        barrel: image(this, 0, 0, 'barrel'),
        carry: image(this, 0, 0, 'u_drone_0').setDepth(29.5),
        walkShadow: image(this, 0, 0, 'shadow').setDepth(3),
      });
    }
    for (const u of this.world.state.units) this.known.set(u.id, { x: u.x, y: u.y, type: u.type, side: u.side, carried: u.state === 'carried' });
    this.createHud();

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

  private resample(line: [number, number][], stepPx: number): LavaPt[] {
    const out: LavaPt[] = [];
    for (let i = 0; i < line.length - 1; i++) {
      const [x0, y0] = line[i] ?? [0, 0];
      const [x1, y1] = line[i + 1] ?? [0, 0];
      const len = Math.hypot(x1 - x0, y1 - y0);
      const n = Math.max(1, Math.round(len / stepPx));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        out.push({ x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t, nx: -(y1 - y0) / len, ny: (x1 - x0) / len });
      }
    }
    for (let i = 1; i < out.length - 1; i++) {
      const a = out[i - 1];
      const b = out[i];
      const c = out[i + 1];
      if (a && b && c) b.y = (a.y + b.y * 2 + c.y) / 4;
    }
    return out;
  }

  private createHud(): void {
    const base = { fontFamily: FONT, color: HEX.text };
    const label = { ...base, fontSize: '11px', color: HEX.dim, fontStyle: '600' };
    const fix = <T extends Phaser.GameObjects.Components.ScrollFactor & Phaser.GameObjects.Components.Depth>(o: T, d: number): T => {
      o.setScrollFactor(0);
      o.setDepth(d);
      return o;
    };
    this.vignette = fix(this.add.image(0, 0, 'vignette').setOrigin(0), 90);
    this.hudBack = fix(this.add.graphics(), 100);
    this.hudFront = fix(this.add.graphics(), 102);
    this.pauseG = fix(this.add.graphics(), 111);
    this.oreIcon = fix(image(this, 0, 0, 'hud_ore'), 101);
    this.oreText = fix(this.add.text(0, 0, '', { ...base, fontSize: '24px', fontStyle: '600' }).setOrigin(0, 0.5), 103);
    this.lblPower = fix(this.add.text(0, 0, 'POWER CELLS', label).setLetterSpacing(1), 103);
    this.lblHull = fix(this.add.text(0, 0, 'HULL', label).setLetterSpacing(1), 103);
    this.lblRigs = fix(this.add.text(0, 0, 'RIGS', label).setLetterSpacing(1), 103);
    this.lblStatus = fix(this.add.text(0, 0, 'STATUS', label).setLetterSpacing(1), 103);
    this.valHull = fix(this.add.text(0, 0, '', { ...base, fontSize: '16px', fontStyle: '600' }), 103);
    this.valStatus = fix(this.add.text(0, 0, '', { ...base, fontSize: '15px', fontStyle: '600' }), 103);
    for (let i = 0; i < 10; i++) this.cells.push(fix(image(this, 0, 0, 'cell_off'), 101));
    for (let i = 0; i < 6; i++) this.hexes.push(fix(image(this, 0, 0, 'hex_n'), 101));
    this.lblRival = fix(this.add.text(0, 0, 'RIVAL HQ', label).setLetterSpacing(1), 103);
    this.lblRivalRigs = fix(this.add.text(0, 0, '', label).setLetterSpacing(1).setOrigin(1, 0), 103);
    this.buyText = fix(this.add.text(0, 0, '', { ...base, fontSize: '14px', lineSpacing: 4 }), 103);
    this.buyHeader = fix(this.add.text(0, 0, '', label).setLetterSpacing(1), 103);
    UNIT_TYPES.forEach((t, i) => {
      this.cards.push({
        glow: fix(image(this, 0, 0, 'card_glow'), 101),
        unit: fix(image(this, 0, 0, 'u_' + t + '_0').setScale(1.3), 101.5),
        ore: fix(image(this, 0, 0, 'hud_ore_s'), 101.5),
        name: fix(this.add.text(0, 0, i + 1 + '  ' + UNITS[t].name, { ...base, fontSize: '13px', fontStyle: '600' }), 103),
        cost: fix(this.add.text(0, 0, UNITS[t].cost.toLocaleString(), { ...base, fontSize: '13px', fontStyle: '600', color: HEX.ore }), 103),
      });
    });
    this.carryTitle = fix(this.add.text(0, 0, '', { ...base, fontSize: '14px' }).setOrigin(0.5, 0), 103);
    ORDER_TYPES.forEach((o, i) => {
      this.chips.push({
        name: fix(this.add.text(0, 0, i + 1 + '  ' + ORDERS[o].name, { ...base, fontSize: '14px', fontStyle: '600' }), 103),
        cost: fix(this.add.text(0, 0, ORDERS[o].cost.toLocaleString(), { ...base, fontSize: '12px', fontStyle: '600', color: HEX.ore }), 103),
        ore: fix(image(this, 0, 0, 'hud_ore_s').setScale(0.8), 101.5),
      });
    });
    this.minimap = fix(this.add.image(0, 0, 'minimap').setOrigin(0), 101);
    for (let i = 0; i < 12; i++) this.mmGlows.push(fix(image(this, 0, 0, 'glow_white').setBlendMode(Phaser.BlendModes.ADD), 101.5));
    this.hudToast = fix(this.add.text(0, 0, '', { ...base, fontSize: '15px', fontStyle: '600', color: HEX.ore }).setOrigin(0.5), 103);
    this.hudPause = fix(
      this.add.text(0, 0, 'PAUSED\n\nEsc to resume  \u00b7  Q to quit to title', { ...base, fontSize: '24px', fontStyle: '600', align: 'center' }).setOrigin(0.5).setVisible(false),
      112,
    );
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

  private moved(key: string): [number, number] {
    const p = this.prev.get(key);
    const c = this.curr.get(key);
    if (!p || !c) return [0, 0];
    return [c[0] - p[0], c[1] - p[1]];
  }

  protected stepTick(cmds: [Command, Command]): boolean {
    step(this.world, cmds);
    this.simMs += TICK_MS;
    this.snapshot();
    this.observe();
    this.handleEvents();
    const ore = this.world.state.ore[0];
    if (ore > this.lastOre) this.oreEarned += ore - this.lastOre;
    this.lastOre = ore;
    return this.world.state.winner !== null;
  }

  update(_time: number, delta: number): void {
    if (!this.paused) {
      this.acc += Math.min(delta, 250);
      while (this.acc >= TICK_MS) {
        this.acc -= TICK_MS;
        if (this.stepTick([this.readCommand(), this.cpu.think(this.world)])) {
          this.finish(this.world.state.winner ?? 1);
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

  private inView(x: number, y: number, pad = 80): boolean {
    const v = this.view;
    return x > v.x - pad && x < v.x + v.w + pad && y > v.y - pad && y < v.y + v.h + pad;
  }

  protected explode(x: number, y: number, size: number): void {
    if (!this.inView(x, y, 200)) return;
    const now = this.simMs;
    const f = this.fxAir;
    f.emit(now, { key: 'fireball', x, y, life: 650, s0: 0.3 * size, s1: 1.0 * size, add: true });
    f.emit(now, { key: 'fireball', x: x + 6 * size, y: y - 4 * size, life: 420, s0: 0.15 * size, s1: 0.6 * size, add: true, delay: 90 });
    f.emit(now, { key: 'glow_white', x, y, life: 200, s0: 0.8 * size, s1: 1.6 * size, add: true });
    const puffs = 3 + Math.round(size * 3);
    for (let i = 0; i < puffs; i++) {
      f.emit(now, {
        key: i % 2 ? 'smoke0' : 'smoke1',
        x: x + (Math.random() - 0.5) * 14 * size,
        y: y - Math.random() * 8 * size,
        vx: 8 + Math.random() * 16,
        vy: -(22 + Math.random() * 26) * Math.min(1.6, size),
        life: 1300 + Math.random() * 700,
        s0: 0.4 * size,
        s1: (0.9 + Math.random() * 0.5) * size,
        a0: 0.9,
        delay: i * 25,
        rot: Math.random() * 6,
      });
    }
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.random() * 0.4;
      const sp = (70 + Math.random() * 90) * Math.min(1.5, size);
      f.emit(now, { key: 'spark', x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp * 0.8, life: 380 + Math.random() * 200, s0: 1, s1: 0.4, add: true });
    }
  }

  private observe(): void {
    const { state } = this.world;
    const now = this.simMs;
    const seen = new Set<number>();
    for (const u of state.units) {
      seen.add(u.id);
      if (!this.known.has(u.id)) {
        const x = toPx(u.x);
        const y = toPx(u.y);
        if (this.inView(x, y)) this.fxAir.emit(now, { key: u.side === 0 ? 'glow_blueHi' : 'glow_redHi', x, y, life: 500, s0: 0.3, s1: 1.4, add: true });
      }
      this.known.set(u.id, { x: u.x, y: u.y, type: u.type, side: u.side, carried: u.state === 'carried' });
    }
    for (const [id, k] of this.known) {
      if (seen.has(id)) continue;
      this.known.delete(id);
      this.face.delete(id);
      this.aim.delete(id);
      this.lastDust.delete(id);
      if (k.carried) continue;
      const x = toPx(k.x);
      const y = toPx(k.y);
      const rig = state.structures.find((s) => s.kind === 'rig' && Math.abs(s.x - k.x) < 900 && Math.abs(s.y - k.y) < 900);
      if (k.type === 'drone' && rig) {
        if (!this.inView(x, y)) continue;
        this.fxAir.emit(now, { key: k.side === 0 ? 'glow_blue' : 'glow_red', x, y, life: 450, s0: 0.2, s1: 1.2, add: true });
        for (let i = 0; i < 5; i++) {
          this.fxAir.emit(now, { key: 'spark', x, y, vx: (Math.random() - 0.5) * 30, vy: -60 - Math.random() * 60, life: 500, s0: 1, s1: 0.3, add: true, delay: i * 40 });
        }
      } else {
        this.explode(x, y, k.type === 'drone' ? 0.6 : k.type === 'scout' ? 0.8 : 1.15);
      }
    }
    for (const s of state.shots) {
      const shooter = state.units.find((u) => u.x === s.x1 && u.y === s.y1 && u.side === s.side);
      if (shooter) this.aim.set(shooter.id, Math.atan2(s.y2 - s.y1, s.x2 - s.x1));
      this.shots.push({ ...s, born: now });
      const x2 = toPx(s.x2);
      const y2 = toPx(s.y2);
      if (this.inView(x2, y2)) this.fxAir.emit(now, { key: 'glow_white', x: x2 + (Math.random() - 0.5) * 6, y: y2 + (Math.random() - 0.5) * 6, life: 160, s0: 0.35, s1: 0.1, add: true });
    }
    const live = new Set(state.bullets);
    for (const [b, [x, y, ttl]] of this.bulletsSeen) {
      if (live.has(b)) continue;
      this.bulletsSeen.delete(b);
      if (ttl > 1 && this.inView(toPx(x), toPx(y))) {
        this.fxAir.emit(now, { key: 'glow_ore', x: toPx(x), y: toPx(y), life: 180, s0: 0.5, s1: 0.15, add: true });
        for (let i = 0; i < 3; i++) this.fxAir.emit(now, { key: 'spark', x: toPx(x), y: toPx(y), vx: (Math.random() - 0.5) * 140, vy: (Math.random() - 0.5) * 140, life: 260, s0: 0.8, s1: 0.2, add: true });
      }
    }
    for (const b of state.bullets) this.bulletsSeen.set(b, [b.x, b.y, b.ttl]);
    for (const e of state.events) {
      if (e.kind === 'craftDown') {
        const [x, y] = this.craftPos[e.side] ?? [0, 0];
        this.explode(x, y, 1.6);
      } else if (e.kind === 'captured') {
        const s = state.structures.find((st) => st.id === e.structureId);
        if (s && this.inView(toPx(s.x), toPx(s.y), 200)) {
          this.fxAir.emit(now, { key: e.side === 0 ? 'glow_blue' : 'glow_red', x: toPx(s.x), y: toPx(s.y), life: 900, s0: 0.5, s1: 4, add: true });
          this.fxAir.emit(now, { key: 'glow_ore', x: toPx(s.x), y: toPx(s.y) - 66, life: 700, s0: 0.5, s1: 2.2, add: true });
        }
      } else if (e.kind === 'hqHit' && now - (this.lastHqSpark[e.side] ?? 0) > 140) {
        this.lastHqSpark[e.side] = now;
        const hq = state.structures.find((s) => s.kind === 'hq' && s.side === e.side);
        if (hq && this.inView(toPx(hq.x), toPx(hq.y))) {
          const x = toPx(hq.x) + (Math.random() - 0.5) * 60;
          const y = toPx(hq.y) - 20 - Math.random() * 40;
          this.fxAir.emit(now, { key: 'fireball', x, y, life: 260, s0: 0.12, s1: 0.32, add: true });
          this.fxAir.emit(now, { key: 'smoke0', x, y, vx: 10, vy: -30, life: 900, s0: 0.2, s1: 0.55, a0: 0.6, delay: 60 });
        }
      }
    }
    state.crafts.forEach((c, i) => {
      if (c.respawn === 0) this.craftPos[i] = [toPx(c.x), toPx(c.y)];
      const mode = c.respawn > 0 ? 'down' : c.mode;
      if (mode !== this.craftMode[i] && mode !== 'down' && this.craftMode[i] !== 'down') {
        const x = toPx(c.x);
        const y = toPx(c.y) + 14;
        for (let k = 0; k < 7; k++) {
          const a = (k / 7) * Math.PI * 2;
          this.fxGround.emit(now, { key: 'dust', x, y, vx: Math.cos(a) * 50, vy: Math.sin(a) * 22, life: 650, s0: 0.4, s1: 1.1, a0: 0.75 });
        }
      }
      this.craftMode[i] = mode;
    });
  }

  protected render(a: number): void {
    const { state } = this.world;
    const now = this.time.now;
    const fxNow = this.simMs + this.acc;
    const cam = this.cameras.main;
    const me = state.crafts[0];
    const [cx, cy] = me.respawn > 0 ? [toPx(state.structures[0]?.x ?? 0), toPx(state.structures[0]?.y ?? 0)] : this.lerp('c0', me.x, me.y, a);
    cam.centerOn(cx, cy);
    const b = this.world.map;
    const minX = -MARGIN;
    const minY = -MARGIN;
    const maxX = b.w * PX + MARGIN - cam.width;
    const maxY = b.h * PX + MARGIN - cam.height;
    const sx = maxX < minX ? (minX + maxX) / 2 : Math.max(minX, Math.min(maxX, cx - cam.width / 2));
    const sy = maxY < minY ? (minY + maxY) / 2 : Math.max(minY, Math.min(maxY, cy - cam.height / 2));
    this.view = { x: sx, y: sy, w: cam.width, h: cam.height };

    const g = this.dyn;
    g.clear();
    this.air.clear();
    this.glowG.clear();
    this.renderLava(now);

    for (const s of state.structures) {
      const x = toPx(s.x);
      const y = toPx(s.y);
      let v = this.structViews.get(s.id);
      if (!v) {
        v = {
          ring: s.kind === 'rig' ? image(this, x, y, 'ring_n').setDepth(2) : null,
          body: image(this, x, y, s.kind === 'hq' ? 'hq_' + (s.side ?? 0) : 'rig_n').setDepth(10 + y / 10000),
          glow: image(this, x, y - (s.kind === 'hq' ? 78 : 66), s.kind === 'hq' ? (s.side === 0 ? 'glow_blueHi' : 'glow_redHi') : 'glow_ore')
            .setBlendMode(Phaser.BlendModes.ADD)
            .setDepth(10 + y / 10000 + 0.00001),
        };
        this.structViews.set(s.id, v);
      }
      const vis = this.inView(x, y, 140);
      v.body.setVisible(vis);
      v.glow.setVisible(vis);
      if (v.ring) {
        v.ring.setVisible(vis);
        setTex(v.ring, 'ring_' + sideKey(s.side));
        setTex(v.body, 'rig_' + sideKey(s.side));
      }
      if (!vis) continue;
      const pulse = 0.5 + 0.5 * Math.sin(now * 0.004 + s.id);
      v.glow.setAlpha(0.45 + 0.35 * pulse).setScale(s.kind === 'hq' ? 0.9 + 0.3 * pulse : 0.7 + 0.25 * pulse);
      if (v.ring) v.ring.setAlpha(0.8 + 0.2 * pulse);
      if (s.kind === 'hq') {
        const pct = Math.max(0, s.hp) / HQ_HP;
        g.fillStyle(0x0b0b12, 0.85).fillRoundedRect(x - 46, y - 120, 92, 9, 3);
        g.fillStyle(pct > 0.3 ? 0x62e07a : 0xff6a4a, 1).fillRect(x - 44, y - 118, 88 * pct, 5);
        g.fillStyle(0xffffff, 0.3).fillRect(x - 44, y - 118, 88 * pct, 2);
      } else {
        for (const side of [0, 1] as const) {
          for (let i = 0; i < s.capture[side]; i++) {
            const px = x - 15 + i * 10;
            const py = y + 38 + side * 10;
            this.glowG.fillStyle(sideColor(side), 0.3).fillCircle(px, py, 6);
            g.fillStyle(0x0b0b12, 0.8).fillCircle(px, py, 4.5);
            g.fillStyle(sideColor(side), 1).fillCircle(px, py, 3.2);
          }
        }
      }
    }

    for (const v of this.unitViews.values()) v.seen = false;
    for (const u of state.units) {
      if (u.state === 'carried') continue;
      const [x, y] = this.lerp('u' + u.id, u.x, u.y, a);
      let v = this.unitViews.get(u.id);
      if (!v) {
        v = {
          shadow: image(this, x, y, 'shadow').setDepth(3),
          body: image(this, x, y, 'u_' + u.type + '_' + u.side),
          barrel: u.type === 'crawler' ? image(this, x, y, 'barrel') : null,
          seen: true,
        };
        const sh = u.type === 'drone' ? 0.3 : u.type === 'scout' ? 0.5 : u.type === 'crawler' ? 0.68 : 0.58;
        v.shadow.setScale(sh, sh * 0.9);
        this.unitViews.set(u.id, v);
      }
      v.seen = true;
      const vis = this.inView(x, y, 40);
      v.body.setVisible(vis);
      v.shadow.setVisible(vis);
      v.barrel?.setVisible(vis);
      if (!vis) continue;
      const [dx, dy] = this.moved('u' + u.id);
      const moving = Math.abs(dx) + Math.abs(dy) > 4;
      if (moving) this.face.set(u.id, Math.atan2(dy, dx));
      const ang = this.face.get(u.id) ?? (u.side === 0 ? 0 : Math.PI);
      const depth = 10 + y / 10000;
      const alpha = u.state === 'waiting' ? 0.75 : 1;
      v.body.setPosition(x, y).setDepth(depth).setAlpha(alpha);
      v.shadow.setPosition(x + 5, y + (u.type === 'drone' ? 7 : 12)).setAlpha(alpha);
      if (u.type === 'scout') v.body.setRotation(ang);
      if (u.type === 'drone') v.body.setY(y - 2 + Math.sin(now * 0.006 + u.id) * 1.5);
      if (v.barrel) v.barrel.setPosition(x, y - 6).setRotation(this.aim.get(u.id) ?? ang).setDepth(depth + 0.000001).setAlpha(alpha);
      if (moving && u.type !== 'drone') {
        const interval = u.type === 'scout' ? 70 : 120;
        if (fxNow - (this.lastDust.get(u.id) ?? -1e9) > interval) {
          this.lastDust.set(u.id, fxNow);
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          this.fxGround.emit(fxNow, { key: 'dust', x: x - ca * 12 + (Math.random() - 0.5) * 6, y: y - sa * 10 + 8, vx: -ca * 10, vy: -sa * 10 - 6, life: 700, s0: 0.25, s1: u.type === 'scout' ? 0.75 : 0.95, a0: 0.7 });
        }
      }
      if (u.state === 'waiting' && u.side === 0) g.lineStyle(1.5, COLORS.blue, 0.4 + 0.3 * Math.sin(now * 0.006)).strokeEllipse(x, y + 8, 30, 14);
      if (u.state === 'active' && u.hp < UNITS[u.type].hp) {
        g.fillStyle(0x0b0b12, 0.85).fillRect(x - 11, y - 25, 22, 5);
        const pct = u.hp / UNITS[u.type].hp;
        g.fillStyle(pct > 0.35 ? 0x62e07a : 0xff6a4a, 1).fillRect(x - 10, y - 24, 20 * pct, 3);
      }
      if (u.state === 'active' && u.power <= 0) g.lineStyle(1, 0xffffff, 0.6).strokeCircle(x, y, 13);
    }
    for (const [id, v] of this.unitViews) {
      if (v.seen) continue;
      v.body.destroy();
      v.shadow.destroy();
      v.barrel?.destroy();
      this.unitViews.delete(id);
    }

    this.shots = this.shots.filter((s) => fxNow - s.born < 170);
    for (const s of this.shots) {
      const x1 = toPx(s.x1);
      const y1 = toPx(s.y1);
      const x2 = toPx(s.x2);
      const y2 = toPx(s.y2);
      if (!this.inView(x1, y1, 300) && !this.inView(x2, y2, 300)) continue;
      const k = 1 - (fxNow - s.born) / 170;
      const col = s.side === 0 ? 0x5aa2ff : 0xff5a46;
      this.glowG.lineStyle(8, col, 0.16 * k).lineBetween(x1, y1 - 6, x2, y2);
      this.glowG.lineStyle(3.5, col, 0.5 * k).lineBetween(x1, y1 - 6, x2, y2);
      this.glowG.lineStyle(1.5, 0xfff2c2, 0.95 * k).lineBetween(x1, y1 - 6, x2, y2);
    }
    for (const bl of state.bullets) {
      const x = toPx(bl.x + bl.dx * a);
      const y = toPx(bl.y + bl.dy * a);
      if (!this.inView(x, y)) continue;
      const tx = x - toPx(bl.dx) * 0.8;
      const ty = y - toPx(bl.dy) * 0.8;
      this.glowG.lineStyle(5, 0xffb84a, 0.25).lineBetween(tx, ty, x, y);
      this.glowG.lineStyle(2, 0xfff2b0, 0.9).lineBetween(tx, ty, x, y);
      this.glowG.fillStyle(0xffcf5a, 0.35).fillCircle(x, y, 6);
      this.glowG.fillStyle(0xffffff, 1).fillCircle(x, y, 2.2);
    }

    state.crafts.forEach((c, i) => this.renderCraft(c, i, a, now, fxNow));

    this.fxGround.update(fxNow);
    this.fxAir.update(fxNow);
    this.renderHud();
  }

  private renderLava(now: number): void {
    const lg = this.lavaG;
    lg.clear();
    const spacing = 8;
    for (const line of this.lava) {
      const n = line.length;
      for (const [lane, speed, width, alpha, len] of [
        [0, 0.012, 5, 0.75, 3],
        [-14, 0.008, 2.5, 0.35, 2],
        [14, 0.009, 2.5, 0.35, 2],
      ] as const) {
        const off = Math.floor(now * speed + lane * 3) % spacing;
        lg.lineStyle(width, 0xffe68c, alpha);
        for (let k = (off + spacing) % spacing; k + len < n; k += spacing) {
          const p = line[k];
          const q = line[k + len];
          if (!p || !q || !this.inView(p.x, p.y, 40)) continue;
          const wob = Math.sin(k * 0.7 + now * 0.002) * 2;
          lg.lineBetween(p.x + p.nx * (lane + wob), p.y + p.ny * (lane + wob), q.x + q.nx * (lane + wob), q.y + q.ny * (lane + wob));
        }
      }
    }
  }

  private renderCraft(c: World['state']['crafts'][number], i: number, a: number, now: number, fxNow: number): void {
    const v = this.craftViews[i];
    if (!v) return;
    const { state } = this.world;
    const hideAll = (): void => {
      for (const im of [v.shadow, v.flame, v.body, v.barrel, v.carry, v.walkShadow]) im.setVisible(false);
    };
    if (c.respawn > 0) return hideAll();
    const [x, y] = this.lerp('c' + i, c.x, c.y, a);
    if (!this.inView(x, y, 120)) return hideAll();
    const [dx, dy] = this.moved('c' + i);
    const speed = Math.hypot(dx, dy);
    const ang = Math.atan2(c.fy, c.fx);
    if (c.mode === 'fly') {
      const by = y + Math.sin(now * 0.004 + i) * 1.5;
      v.walkShadow.setVisible(false);
      v.barrel.setVisible(false);
      setTex(v.body, 'craft_' + c.side);
      v.body.setVisible(true).setPosition(x, by).setRotation(ang).setDepth(30);
      v.shadow.setVisible(true).setPosition(x + 22, y + 36).setRotation(ang);
      const moving = speed > 40;
      const flick = 0.9 + Math.random() * 0.2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      v.flame
        .setVisible(true)
        .setPosition(x - ca * 10, by - sa * 10)
        .setRotation(ang)
        .setScale((moving ? 0.85 : 0.42) * flick, moving ? 1 : 0.85);
      if (moving && fxNow - (this.lastDust.get(-1 - i) ?? -1e9) > 45) {
        this.lastDust.set(-1 - i, fxNow);
        this.fxAir.emit(fxNow, { key: 'glow_blueHi', x: x - ca * 26, y: by - sa * 26, vx: -ca * 40, vy: -sa * 40, life: 260, s0: 0.28, s1: 0.06, add: true });
      }
      const carried = c.carrying === null ? undefined : state.units.find((u) => u.id === c.carrying);
      if (carried) {
        this.air.lineStyle(1.5, 0xdddddd, 0.85).lineBetween(x, by + 6, x, by + 22);
        setTex(v.carry, 'u_' + carried.type + '_' + carried.side);
        v.carry.setVisible(true).setPosition(x, by + 30).setScale(0.9);
      } else v.carry.setVisible(false);
    } else {
      v.shadow.setVisible(false);
      v.flame.setVisible(false);
      v.carry.setVisible(false);
      const walking = speed > 5;
      const frame = walking ? Math.floor(now / 160) % 2 : 0;
      setTex(v.body, 'walker_' + c.side + '_' + frame);
      const depth = 10 + y / 10000;
      v.body.setVisible(true).setPosition(x, y).setRotation(0).setDepth(depth);
      v.barrel.setVisible(true).setPosition(x, y - 14).setRotation(ang).setDepth(depth + 0.000001);
      v.walkShadow.setVisible(true).setPosition(x + 6, y + 20).setScale(0.85, 0.7);
      if (walking && fxNow - (this.lastDust.get(-1 - i) ?? -1e9) > 130) {
        this.lastDust.set(-1 - i, fxNow);
        this.fxGround.emit(fxNow, { key: 'dust', x: x + (frame ? 12 : -12), y: y + 20, vx: -dx * 0.05, vy: -8, life: 650, s0: 0.3, s1: 0.85, a0: 0.75 });
      }
    }
  }

  private glass(x: number, y: number, w: number, h: number, r = 8): void {
    const g = this.hudBack;
    g.fillStyle(0x1c1d27, 0.92).fillRoundedRect(x, y, w, h, r);
    g.fillStyle(0x000000, 0.22).fillRoundedRect(x, y + h / 2, w, h / 2, { tl: 0, tr: 0, bl: r, br: r });
    g.fillStyle(0xffffff, 0.05).fillRoundedRect(x + 1, y + 1, w - 2, h / 2 - 1, { tl: r - 1, tr: r - 1, bl: 0, br: 0 });
    g.lineStyle(1, 0xffffff, 0.14).strokeRoundedRect(x, y, w, h, r);
  }

  private renderHud(): void {
    const { state } = this.world;
    const { width, height } = this.scale;
    const me = state.crafts[0];
    this.hudBack.clear();
    this.hudFront.clear();
    const f = this.hudFront;
    this.vignette.setDisplaySize(width, height);

    const top = 16;
    this.oreIcon.setPosition(40, top + 28);
    this.oreText.setText(state.ore[0].toLocaleString()).setPosition(58, top + 29);
    let x = Math.max(150, 58 + this.oreText.width + 26);
    this.lblPower.setPosition(x, top + 10);
    const powerPct = Math.max(0, me.power) / CRAFT.maxPower;
    const bars = Math.ceil(powerPct * 10);
    this.cells.forEach((c, i) => setTex(c.setPosition(x + 6 + i * 15, top + 38), i < bars ? (powerPct < 0.25 ? 'cell_low' : 'cell_on') : 'cell_off'));
    x += 170;
    this.lblHull.setPosition(x, top + 10);
    const hull = Math.max(0, Math.round((me.hp / CRAFT.hp) * 100));
    this.valHull.setText(hull + '%').setPosition(x, top + 27).setColor(hull < 30 ? '#ff8a7a' : HEX.text);
    x += 64;
    this.lblRigs.setText('RIGS ' + rigCount(state, 0) + '/6').setPosition(x, top + 10);
    const mine = rigCount(state, 0);
    const theirs = rigCount(state, 1);
    this.hexes.forEach((h, i) => setTex(h.setPosition(x + 9 + i * 22, top + 38), i < mine ? 'hex_0' : i >= 6 - theirs ? 'hex_1' : 'hex_n'));
    x += 6 * 22 + 18;
    const status = me.respawn > 0 ? 'Rebuilding ' + Math.ceil(me.respawn / TICK_RATE) + 's' : me.mode === 'fly' ? (me.carrying !== null ? 'Hauling' : 'Flying') : 'Walker';
    this.lblStatus.setPosition(x, top + 10);
    this.valStatus.setText(status).setPosition(x, top + 28).setColor(me.respawn > 0 ? '#ff8a7a' : HEX.text);
    x += Math.max(70, this.valStatus.width) + 18;
    this.glass(16, top, x - 16, 56);

    const enemyHq = state.structures.find((s) => s.kind === 'hq' && s.side === 1);
    const hpPct = enemyHq ? Math.max(0, enemyHq.hp) / HQ_HP : 0;
    const rw = 280;
    const rx = width - 16 - rw;
    this.glass(rx, top, rw, 56);
    this.lblRival.setPosition(rx + 18, top + 12);
    this.lblRivalRigs.setText('RIGS ' + theirs + '/6').setPosition(rx + rw - 18, top + 12);
    f.fillStyle(0x2c2b36, 1).fillRect(rx + 18, top + 32, rw - 36, 10);
    const bw = (rw - 36) * hpPct;
    f.fillStyle(COLORS.red, 0.18).fillRoundedRect(rx + 15, top + 29, bw + 6, 16, 5);
    f.fillStyle(COLORS.red, 0.3).fillRoundedRect(rx + 16.5, top + 30.5, bw + 3, 13, 4);
    f.fillStyle(COLORS.red, 1).fillRect(rx + 18, top + 32, bw, 10);
    f.fillStyle(0xff8a6a, 0.8).fillRect(rx + 18, top + 32, bw, 4);

    const queued = state.jobs.filter((j) => j.side === 0);
    const waiting = state.units.filter((u) => u.side === 0 && u.state === 'waiting');
    const info: string[] = [];
    if (queued.length) info.push('Building: ' + queued.map((j) => UNITS[j.type].name + ' ' + Math.ceil(j.ticksLeft / TICK_RATE) + 's').join(', '));
    if (waiting.length) info.push('Ready to pick up: ' + waiting.length + ' (fly over, E)');
    const carried = me.carrying === null ? undefined : state.units.find((u) => u.id === me.carrying);
    const showCards = this.buyOpen && !carried;
    let buyH: number;
    if (showCards) {
      const cw = 112;
      const pw = 16 + cw * 4;
      const infoH = info.length ? 20 * info.length : 0;
      buyH = 30 + 112 + infoH;
      const py = height - 16 - buyH;
      this.glass(16, py, pw, buyH);
      this.buyHeader.setVisible(true).setText('BUY UNITS  \u00b7  PRESS 1-4  \u00b7  B TO CLOSE').setPosition(30, py + 12);
      UNIT_TYPES.forEach((t, i) => {
        const card = this.cards[i];
        if (!card) return;
        const cx = 24 + i * cw;
        const cy = py + 32;
        const afford = state.ore[0] >= UNITS[t].cost;
        this.hudBack.fillStyle(0xffffff, 0.035).fillRoundedRect(cx, cy, cw - 8, 104, 8);
        card.glow.setVisible(true).setPosition(cx + (cw - 8) / 2, cy + 30).setAlpha(afford ? 1 : 0.35);
        card.unit.setVisible(true).setPosition(cx + (cw - 8) / 2, cy + 32).setAlpha(afford ? 1 : 0.5);
        card.name.setVisible(true).setPosition(cx + 8, cy + 60).setAlpha(afford ? 1 : 0.6);
        card.ore.setVisible(true).setPosition(cx + 14, cy + 87);
        card.cost.setVisible(true).setPosition(cx + 24, cy + 79).setColor(afford ? HEX.ore : '#ff8a7a');
      });
      this.buyText.setVisible(info.length > 0).setText(info.join('\n')).setPosition(30, py + 32 + 112 - 2);
    } else {
      for (const card of this.cards) for (const o of [card.glow, card.unit, card.ore, card.name, card.cost]) o.setVisible(false);
      this.buyHeader.setVisible(false);
      const lines = [carried ? 'B  Buy units (drop the unit first)' : 'B  Buy units', ...info];
      this.buyText.setVisible(true).setText(lines.join('\n'));
      buyH = this.buyText.height + 20;
      const py = height - 16 - buyH;
      this.buyText.setPosition(30, py + 10);
      this.glass(16, py, this.buyText.width + 28, buyH);
    }

    if (carried) {
      const title = 'Carrying ' + UNITS[carried.type].name + (carried.order ? '  \u00b7  order: ' + ORDERS[carried.order].name + '  \u00b7  E to drop' : '  \u00b7  pick an order (1-4), then E to drop');
      this.carryTitle.setVisible(true).setText(title);
      const widths = this.chips.map((c) => Math.max(c.name.width, c.cost.width + 16) + 24);
      const chipsW = widths.reduce((s, w) => s + w, 0) + 8 * (widths.length - 1);
      const pw = Math.max(chipsW, this.carryTitle.width) + 32;
      const ph = 96;
      const wide = width - 2 * 240 > pw;
      const py = wide ? height - 16 - ph : height - 16 - buyH - 12 - ph;
      const px = width / 2 - pw / 2;
      this.glass(px, py, pw, ph);
      this.carryTitle.setPosition(width / 2, py + 10);
      let chx = width / 2 - chipsW / 2;
      ORDER_TYPES.forEach((o, i) => {
        const chip = this.chips[i];
        const w = widths[i] ?? 100;
        if (!chip) return;
        const sel = carried.order === o;
        const cy = py + 38;
        this.hudBack.fillStyle(sel ? COLORS.blue : 0xffffff, sel ? 0.18 : 0.05).fillRoundedRect(chx, cy, w, 46, 7);
        if (sel) {
          f.lineStyle(5, COLORS.blue, 0.25).strokeRoundedRect(chx - 1, cy - 1, w + 2, 48, 8);
          f.lineStyle(2, COLORS.blue, 1).strokeRoundedRect(chx, cy, w, 46, 7);
        } else f.lineStyle(1, 0xffffff, 0.12).strokeRoundedRect(chx, cy, w, 46, 7);
        const afford = state.ore[0] >= ORDERS[o].cost;
        chip.name.setVisible(true).setPosition(chx + 12, cy + 6);
        chip.ore.setVisible(true).setPosition(chx + 17, cy + 34);
        chip.cost.setVisible(true).setPosition(chx + 26, cy + 26).setColor(afford ? HEX.ore : '#ff8a7a');
        chx += w + 8;
      });
    } else {
      this.carryTitle.setVisible(false);
      for (const c of this.chips) for (const o of [c.name, c.cost, c.ore]) o.setVisible(false);
    }

    const mx = width - MM_W - 28;
    const my = height - MM_H - 28;
    this.glass(mx - 12, my - 12, MM_W + 24, MM_H + 24, 10);
    this.minimap.setPosition(mx - MM_PAD, my - MM_PAD);
    const msx = MM_W / (this.world.map.w * TILE);
    for (const u of state.units) {
      if (u.state !== 'active') continue;
      f.fillStyle(sideColor(u.side), 1).fillRect(mx + u.x * msx - 1.5, my + u.y * msx - 1.5, 3, 3);
    }
    let gi = 0;
    for (const s of state.structures) {
      const glow = this.mmGlows[gi++];
      const px = mx + s.x * msx;
      const py = my + s.y * msx;
      const r = s.kind === 'hq' ? 6 : 4.5;
      glow?.setPosition(px, py).setScale(s.kind === 'hq' ? 0.6 : 0.42).setVisible(true);
      if (glow) setTex(glow, s.side === 0 ? 'glow_blue' : s.side === 1 ? 'glow_red' : 'glow_neutral');
      f.fillStyle(0x0b0b12, 0.7).fillCircle(px, py, r + 1.5);
      f.fillStyle(sideColor(s.side), 1).fillCircle(px, py, r);
      f.fillStyle(0xffffff, 0.35).fillCircle(px - r * 0.3, py - r * 0.3, r * 0.4);
    }
    for (const c of state.crafts) {
      const glow = this.mmGlows[gi++];
      if (c.respawn > 0) {
        glow?.setVisible(false);
        continue;
      }
      const px = mx + c.x * msx;
      const py = my + c.y * msx;
      glow?.setPosition(px, py).setScale(c.side === 0 ? 0.5 : 0.35).setVisible(true);
      if (glow) setTex(glow, 'glow_white');
      f.fillStyle(c.side === 0 ? 0xffffff : 0xffb0a8, 1).fillCircle(px, py, c.side === 0 ? 3.2 : 2.4);
    }
    for (; gi < this.mmGlows.length; gi++) this.mmGlows[gi]?.setVisible(false);
    const v = this.view;
    const k = (TILE * msx) / PX;
    const vx0 = Math.max(0, v.x * k);
    const vy0 = Math.max(0, v.y * k);
    const vx1 = Math.min(MM_W, (v.x + v.w) * k);
    const vy1 = Math.min(MM_H, (v.y + v.h) * k);
    f.lineStyle(1.5, 0xffffff, 0.75).strokeRect(mx + vx0, my + vy0, vx1 - vx0, vy1 - vy0);

    const toastOn = this.time.now < this.toastUntil;
    this.hudToast.setVisible(toastOn);
    if (toastOn) {
      const tw = this.hudToast.width + 44;
      this.glass(width / 2 - tw / 2, 86, tw, 36, 8);
      this.hudToast.setPosition(width / 2, 104);
    }
    this.hudPause.setPosition(width / 2, height / 2);
    this.pauseG.clear();
    if (this.paused) {
      this.pauseG.fillStyle(0x000000, 0.55).fillRect(0, 0, width, height);
      const pw = this.hudPause.width + 80;
      const ph = this.hudPause.height + 50;
      this.pauseG.fillStyle(0x1c1d27, 0.95).fillRoundedRect(width / 2 - pw / 2, height / 2 - ph / 2, pw, ph, 12);
      this.pauseG.lineStyle(1, 0xffffff, 0.16).strokeRoundedRect(width / 2 - pw / 2, height / 2 - ph / 2, pw, ph, 12);
    }
  }
}
