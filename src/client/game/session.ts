import type { Difficulty } from '../../sim/ai';
import { TICK_RATE, TILE, UNITS } from '../../sim/config';
import { createWorld, rigCount, type World } from '../../sim/sim';
import type { Command } from '../../sim/types';
import type { Sfx } from '../audio/sfx';
import type { Hud, HudState } from '../hud/hud';
import type { EndData } from '../hud/menus';
import { KeyboardController } from '../input/keyboard';
import type { GameView } from '../render/game-view';
import { Interp } from './interp';
import { type Controller, CpuController, FixedLoop } from './loop';

export interface SessionOpts {
  seed?: number;
  controllers?: [Controller, Controller];
}

export class GameSession {
  readonly world: World;
  readonly loop: FixedLoop;
  readonly keyboard = new KeyboardController();
  readonly interp = new Interp();
  readonly ui: HudState = { buyOpen: false, paused: false, soundOn: false, musicOn: true, toast: '', toastOn: false, view: new Float32Array(8) };
  /** Cursor position in normalised device coordinates, and whether it is over the game view. */
  readonly pointer = { nx: 0, ny: 0, inside: false };
  frozen = false;
  private clock = 0;
  private toastUntil = 0;
  private lastHqAlarm = -1000;
  private oreEarned = 0;
  private lastOre: number;
  ended: EndData | null = null;

  constructor(
    readonly difficulty: Difficulty,
    readonly view: GameView,
    readonly hud: Hud,
    readonly audio: Sfx,
    opts: SessionOpts = {},
  ) {
    this.world = createWorld(opts.seed ?? ((Date.now() & 0x7fffffff) | 1));
    this.lastOre = this.world.state.ore[0];
    this.loop = new FixedLoop(this.world, opts.controllers ?? [this.keyboard, new CpuController(1, difficulty)], () => this.onTick());
    view.reset(this.world);
    view.audio = audio;
    view.playerAimYaw = null;
    this.keyboard.aimSource = (world) => this.aimVector(world);
  }

  /** Sim-space vector from the player's craft to the point under the cursor. */
  aimVector(world: World): [number, number] | null {
    if (!this.pointer.inside) return null;
    const p = this.view.aimPoint(this.pointer.nx, this.pointer.ny, world);
    if (!p) return null;
    const c = world.state.crafts[0];
    const ax = Math.round(p.x * TILE) - c.x;
    const ay = Math.round(p.z * TILE) - c.y;
    return ax === 0 && ay === 0 ? null : [ax, ay];
  }

  /** Left mouse button pressed or released over the game view. */
  setMouseFire(down: boolean): void {
    this.keyboard.mouseFire = down && !this.ui.paused;
  }

  stepWith(cmds: [Command, Command]): void {
    const c0 = this.loop.controllers;
    this.loop.controllers = [{ next: () => cmds[0] }, { next: () => cmds[1] }];
    this.loop.tickOnce();
    this.loop.controllers = c0;
  }

  private onTick(): void {
    const { state } = this.world;
    this.interp.snapshot(state);
    this.view.onTick(this.world);
    for (const e of state.events) {
      if (e.kind === 'noFunds' && e.side === 0) {
        this.toast('Not enough ore');
        this.audio.blip(false);
      } else if (e.kind === 'unitReady' && e.side === 0) {
        this.toast(UNITS[e.type].name + ' ready');
        this.audio.blip(true);
      } else if (e.kind === 'captured') this.toast(e.side === 0 ? 'Rig claimed!' : 'Rival claimed a rig');
      else if (e.kind === 'craftDown' && e.side === 0) this.toast('Your lifter went down. Rebuilding at HQ...');
      else if (e.kind === 'craftDown' && e.side === 1) this.toast('Rival lifter destroyed');
      else if (e.kind === 'hqHit' && e.side === 0 && state.tick - this.lastHqAlarm > TICK_RATE * 5) {
        this.lastHqAlarm = state.tick;
        this.toast('ALERT: your HQ is under attack!');
      }
    }
    const ore = state.ore[0];
    if (ore > this.lastOre) this.oreEarned += ore - this.lastOre;
    this.lastOre = ore;
    if (state.winner !== null && !this.ended) {
      this.ended = {
        won: state.winner === 0,
        seconds: Math.floor(state.tick / TICK_RATE),
        rigs: rigCount(state, 0),
        ore: this.oreEarned,
        difficulty: this.difficulty,
      };
    }
  }

  toast(msg: string): void {
    this.ui.toast = msg;
    this.toastUntil = this.clock + 2.5;
  }

  keyDown(code: string, repeat: boolean): 'quit' | null {
    if (code === 'Escape') {
      if (repeat) return null;
      this.ui.paused = !this.ui.paused;
      this.keyboard.releaseAll();
      this.view.playerAimYaw = null;
      return null;
    }
    if (code === 'KeyQ' && this.ui.paused) return 'quit';
    if (this.ui.paused) return null;
    if (code === 'KeyB') {
      if (!repeat) this.ui.buyOpen = !this.ui.buyOpen;
      return null;
    }
    const digit = /^(?:Digit|Numpad)([1-4])$/.exec(code);
    if (digit) {
      if (!repeat) this.keyboard.number(Number(digit[1]) - 1, this.world, this.ui.buyOpen);
      return null;
    }
    if (repeat && (code === 'Space' || code === 'KeyE')) return null;
    this.keyboard.keyDown(code);
    return null;
  }

  keyUp(code: string): void {
    this.keyboard.keyUp(code);
  }

  update(dt: number): void {
    this.clock += dt;
    if (!this.ui.paused && !this.frozen) this.loop.advance(dt * 1000);
    this.ui.toastOn = this.clock < this.toastUntil;
    this.ui.soundOn = this.audio.enabled;
    this.ui.musicOn = this.audio.music.enabled;
  }

  get alpha(): number {
    return this.frozen ? 1 : this.loop.alpha;
  }
}
