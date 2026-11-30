import { TILE } from '../../sim/config';
import type { GameState } from '../../sim/types';

export const toW = (v: number): number => v / TILE;

export interface Vec2 {
  x: number;
  z: number;
}

export function craftKey(i: number): number {
  return -1 - i;
}

export class Interp {
  private prev = new Map<number, number>();
  private curr = new Map<number, number>();
  private prevY = new Map<number, number>();
  private currY = new Map<number, number>();

  clear(): void {
    this.prev.clear();
    this.curr.clear();
    this.prevY.clear();
    this.currY.clear();
  }

  snapshot(state: GameState): void {
    [this.prev, this.curr] = [this.curr, this.prev];
    [this.prevY, this.currY] = [this.currY, this.prevY];
    this.curr.clear();
    this.currY.clear();
    state.crafts.forEach((c, i) => {
      this.curr.set(craftKey(i), c.x);
      this.currY.set(craftKey(i), c.y);
    });
    for (const u of state.units) {
      this.curr.set(u.id, u.x);
      this.currY.set(u.id, u.y);
    }
  }

  get(key: number, x: number, y: number, a: number, out: Vec2): Vec2 {
    const px = this.prev.get(key);
    const cx = this.curr.get(key);
    const py = this.prevY.get(key);
    const cy = this.currY.get(key);
    if (px === undefined || cx === undefined || py === undefined || cy === undefined) {
      out.x = toW(x);
      out.z = toW(y);
    } else {
      out.x = toW(px + (cx - px) * a);
      out.z = toW(py + (cy - py) * a);
    }
    return out;
  }

  delta(key: number, out: Vec2): Vec2 {
    const px = this.prev.get(key);
    const cx = this.curr.get(key);
    const py = this.prevY.get(key);
    const cy = this.currY.get(key);
    if (px === undefined || cx === undefined || py === undefined || cy === undefined) {
      out.x = 0;
      out.z = 0;
    } else {
      out.x = toW(cx - px);
      out.z = toW(cy - py);
    }
    return out;
  }
}
