import { ORDER_TYPES, UNIT_TYPES } from '../../sim/config';
import type { World } from '../../sim/sim';
import { type Command, EMPTY_COMMAND } from '../../sim/types';
import type { Controller } from '../game/loop';

const UP = ['KeyW', 'ArrowUp'];
const DOWN = ['KeyS', 'ArrowDown'];
const LEFT = ['KeyA', 'ArrowLeft'];
const RIGHT = ['KeyD', 'ArrowRight'];

export class KeyboardController implements Controller {
  private held = new Set<string>();
  private latched: Command = { ...EMPTY_COMMAND };

  keyDown(code: string): void {
    this.held.add(code);
    if (code === 'Space') this.latched.toggleMode = true;
    else if (code === 'KeyE') this.latched.pickupDrop = true;
  }

  keyUp(code: string): void {
    this.held.delete(code);
  }

  releaseAll(): void {
    this.held.clear();
  }

  number(i: number, world: World, buyOpen: boolean): void {
    const craft = world.state.crafts[0];
    if (craft.carrying !== null) {
      const o = ORDER_TYPES[i];
      if (o) this.latched.order = o;
    } else if (buyOpen) {
      const t = UNIT_TYPES[i];
      if (t) this.latched.buy = t;
    }
  }

  private down(codes: string[]): boolean {
    for (const c of codes) if (this.held.has(c)) return true;
    return false;
  }

  next(_world: World): Command {
    const cmd: Command = {
      ...this.latched,
      mx: (this.down(RIGHT) ? 1 : 0) - (this.down(LEFT) ? 1 : 0),
      my: (this.down(DOWN) ? 1 : 0) - (this.down(UP) ? 1 : 0),
      fire: this.held.has('KeyJ'),
    };
    this.latched = { ...EMPTY_COMMAND };
    return cmd;
  }
}
