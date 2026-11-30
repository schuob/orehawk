import { CpuPlayer, type Difficulty } from '../../sim/ai';
import { TICK_RATE } from '../../sim/config';
import { step, type World } from '../../sim/sim';
import type { Command, Side } from '../../sim/types';

export const TICK_MS = 1000 / TICK_RATE;

export interface Controller {
  next(world: World): Command;
}

export class CpuController implements Controller {
  private cpu: CpuPlayer;
  constructor(side: Side, difficulty: Difficulty) {
    this.cpu = new CpuPlayer(side, difficulty);
  }
  next(world: World): Command {
    return this.cpu.think(world);
  }
}

export class FixedLoop {
  private acc = 0;

  constructor(
    readonly world: World,
    public controllers: [Controller, Controller],
    private onTick: () => void,
  ) {}

  tickOnce(): void {
    const w = this.world;
    step(w, [this.controllers[0].next(w), this.controllers[1].next(w)]);
    this.onTick();
  }

  advance(dtMs: number): void {
    this.acc += Math.min(dtMs, 250);
    while (this.acc >= TICK_MS && this.world.state.winner === null) {
      this.acc -= TICK_MS;
      this.tickOnce();
    }
  }

  get alpha(): number {
    return this.acc / TICK_MS;
  }
}
