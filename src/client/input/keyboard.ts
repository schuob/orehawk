import { UNIT_TYPES, ordersFor } from '../../sim/config';
import type { World } from '../../sim/sim';
import { type Command, EMPTY_COMMAND, type Side } from '../../sim/types';
import type { Controller } from '../game/loop';

const UP = ['KeyW', 'ArrowUp'];
const DOWN = ['KeyS', 'ArrowDown'];
const LEFT = ['KeyA', 'ArrowLeft'];
const RIGHT = ['KeyD', 'ArrowRight'];

/** Aim vector in sim world units, relative to the player's craft, or null. */
export type AimSource = (world: World) => [number, number] | null;

/** Keyboard plus mouse: left button (held) fires toward the cursor. */
export class KeyboardController implements Controller {
  private held = new Set<string>();
  private latched: Command = { ...EMPTY_COMMAND };
  /** Left mouse button is held over the game view. */
  mouseFire = false;
  aimSource: AimSource | null = null;
  /** The side this player controls. */
  side: Side = 0;
  /** The view is turned 180 degrees, so screen directions are reversed in the world. */
  flip = false;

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
    this.mouseFire = false;
  }

  number(i: number, world: World, buyOpen: boolean): void {
    const craft = world.state.crafts[this.side];
    if (craft.carrying !== null) {
      // Keys follow the carried unit's own order menu.
      const carried = world.state.units.find((u) => u.id === craft.carrying);
      const o = carried ? ordersFor(carried.type)[i] : undefined;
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

  next(world: World): Command {
    const f = this.flip ? -1 : 1;
    const cmd: Command = {
      ...this.latched,
      mx: f * ((this.down(RIGHT) ? 1 : 0) - (this.down(LEFT) ? 1 : 0)),
      my: f * ((this.down(DOWN) ? 1 : 0) - (this.down(UP) ? 1 : 0)),
      fire: this.held.has('KeyJ') || this.mouseFire,
    };
    if (this.mouseFire) {
      const aim = this.aimSource?.(world);
      if (aim) {
        cmd.aimX = aim[0];
        cmd.aimY = aim[1];
      }
    }
    this.latched = { ...EMPTY_COMMAND };
    return cmd;
  }
}
