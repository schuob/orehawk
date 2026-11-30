import { CRAFT, ORDERS, TILE, UNITS, type OrderType, type UnitType } from './config';
import { Terrain, terrainAt } from './map';
import { hqOf, structureUnder, type World } from './sim';
import { type Command, EMPTY_COMMAND, type Side, type Structure, type Unit } from './types';

export type Difficulty = 'easy' | 'normal';

interface Plan {
  order: OrderType;
  x: number;
  y: number;
}

/** Computer opponent: reads the world and produces one Command per tick, like a player. */
export class CpuPlayer {
  private plan: Plan | null = null;
  private refuelling = false;
  private buyIndex = 0;

  constructor(
    private readonly side: Side,
    private readonly difficulty: Difficulty,
  ) {}

  think(world: World): Command {
    const { state } = world;
    const side = this.side;
    const craft = state.crafts[side];
    const cmd: Command = { ...EMPTY_COMMAND };
    const period = this.difficulty === 'easy' ? 80 : 30;

    if (state.tick % period === 0) cmd.buy = this.chooseBuy(world);
    if (craft.respawn > 0) return cmd;

    if (craft.mode === 'walker') {
      cmd.toggleMode = true;
      return cmd;
    }

    const base = structureUnder(state, craft.x, craft.y, side);
    if (craft.power < CRAFT.maxPower * 0.3) this.refuelling = true;
    if (this.refuelling) {
      if (base) {
        if (craft.power >= CRAFT.maxPower * 0.9) this.refuelling = false;
        return cmd;
      }
      const home = this.nearestOwnStructure(world, craft.x, craft.y);
      this.steer(cmd, craft.x, craft.y, home.x, home.y);
      return cmd;
    }

    const carried = craft.carrying === null ? undefined : state.units.find((u) => u.id === craft.carrying);
    if (carried) {
      if (!this.plan) this.plan = this.makePlan(world, carried);
      if (carried.order !== this.plan.order) {
        if (state.ore[side] >= ORDERS[this.plan.order].cost) cmd.order = this.plan.order;
        else if (!base) {
          const home = this.nearestOwnStructure(world, craft.x, craft.y);
          this.steer(cmd, craft.x, craft.y, home.x, home.y);
        }
        return cmd;
      }
      const near = Math.abs(craft.x - this.plan.x) < 500 && Math.abs(craft.y - this.plan.y) < 500;
      if (near && terrainAt(world.map, craft.x, craft.y) === Terrain.Ground) {
        cmd.pickupDrop = true;
        this.plan = null;
      } else {
        this.steer(cmd, craft.x, craft.y, this.plan.x, this.plan.y);
      }
      return cmd;
    }

    const waiting = this.nearestWaiting(world, craft.x, craft.y);
    if (waiting) {
      if (Math.abs(waiting.x - craft.x) < 600 && Math.abs(waiting.y - craft.y) < 600) cmd.pickupDrop = true;
      else this.steer(cmd, craft.x, craft.y, waiting.x, waiting.y);
      return cmd;
    }

    const hq = hqOf(state, side);
    this.steer(cmd, craft.x, craft.y, hq.x, hq.y);
    return cmd;
  }

  private steer(cmd: Command, x: number, y: number, tx: number, ty: number): void {
    const dead = 200;
    cmd.mx = tx - x > dead ? 1 : tx - x < -dead ? -1 : 0;
    cmd.my = ty - y > dead ? 1 : ty - y < -dead ? -1 : 0;
  }

  private chooseBuy(world: World): UnitType | null {
    const { state } = world;
    const side = this.side;
    const queued = state.jobs.filter((j) => j.side === side).length;
    const waiting = state.units.filter((u) => u.side === side && u.state === 'waiting').length;
    if (queued >= 2 || waiting >= 3) return null;
    const unclaimed = state.structures.some((s) => s.kind === 'rig' && s.side !== side);
    const drones = state.units.filter((u) => u.side === side && u.type === 'drone').length + state.jobs.filter((j) => j.side === side && j.type === 'drone').length;
    const reserve = ORDERS.claim.cost;
    if (unclaimed && drones < 4 && state.ore[side] >= UNITS.drone.cost + reserve) return 'drone';
    const rotation: UnitType[] = this.difficulty === 'easy' ? ['scout', 'drone', 'scout', 'crawler'] : ['scout', 'crawler', 'drone', 'flak', 'crawler'];
    const pick = rotation[this.buyIndex % rotation.length] ?? 'scout';
    if (state.ore[side] >= UNITS[pick].cost + reserve) {
      this.buyIndex++;
      return pick;
    }
    return null;
  }

  private makePlan(world: World, u: Unit): Plan {
    const { state } = world;
    const side = this.side;
    const enemyHq = hqOf(state, side === 0 ? 1 : 0);
    const ownHq = hqOf(state, side);
    const army = state.units.filter((v) => v.side === side && v.state === 'active' && v.type !== 'drone').length;
    const assaultAt = this.difficulty === 'easy' ? 8 : 4;
    const target = this.nearestRig(world, u.x, u.y);

    if (u.type === 'drone' && target) {
      return { order: 'claim', ...this.dropNear(world, target.x, target.y, ownHq) };
    }
    if (army >= assaultAt && u.type !== 'flak') {
      const x = Math.trunc((enemyHq.x * 2 + ownHq.x) / 3);
      const y = Math.trunc((enemyHq.y * 2 + ownHq.y) / 3);
      return { order: 'assault', ...this.dropNear(world, x, y, ownHq) };
    }
    // Combat units can't claim rigs: they patrol by the rig the drones are heading for.
    if (target) return { order: 'patrol', ...this.dropNear(world, target.x, target.y, ownHq) };
    return { order: 'patrol', ...this.dropNear(world, ownHq.x, ownHq.y, enemyHq) };
  }

  private dropNear(world: World, x: number, y: number, toward: Structure): { x: number; y: number } {
    const dx = Math.sign(toward.x - x) * 2 * TILE;
    const dy = Math.sign(toward.y - y) * 2 * TILE;
    for (const [ox, oy] of [
      [dx, dy],
      [dx, 0],
      [0, dy],
      [0, 0],
    ] as const) {
      if (terrainAt(world.map, x + ox, y + oy) === Terrain.Ground) return { x: x + ox, y: y + oy };
    }
    return { x, y };
  }

  private nearestRig(world: World, x: number, y: number): Structure | null {
    let best: Structure | null = null;
    let bestD = Infinity;
    for (const s of world.state.structures) {
      if (s.kind !== 'rig' || s.side === this.side) continue;
      const d = (s.x - x) ** 2 + (s.y - y) ** 2 + (s.side === null ? 0 : 400 * TILE * TILE);
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    return best;
  }

  private nearestOwnStructure(world: World, x: number, y: number): Structure {
    let best = hqOf(world.state, this.side);
    let bestD = (best.x - x) ** 2 + (best.y - y) ** 2;
    for (const s of world.state.structures) {
      if (s.side !== this.side) continue;
      const d = (s.x - x) ** 2 + (s.y - y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = s;
      }
    }
    return best;
  }

  private nearestWaiting(world: World, _x: number, _y: number): Unit | null {
    for (const u of world.state.units) {
      if (u.side === this.side && u.state === 'waiting') return u;
    }
    return null;
  }
}
