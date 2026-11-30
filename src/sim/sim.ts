import {
  BULLET_HIT_UNIT,
  CAPTURE_CREWS,
  CHASE_RADIUS,
  CRAFT,
  DEFEND_LEASH,
  DEFEND_RADIUS,
  HQ_HP,
  INCOME_PERIOD,
  INCOME_PER_STRUCTURE,
  LAVA_DAMAGE,
  ORDERS,
  PATROL_RADIUS,
  START_ORE,
  TILE,
  UNIT_MAX_POWER,
  UNITS,
  orderAllowed,
  type OrderType,
  type UnitType,
} from './config';
import { type GameMap, Terrain, buildMap, groundPassable, terrainAt, tileCenter } from './map';
import { FlowFields, UNREACHABLE } from './path';
import { nextRng } from './rng';
import type { Command, Craft, GameState, Side, Structure, Unit } from './types';

export interface World {
  map: GameMap;
  flow: FlowFields;
  state: GameState;
}

function newCraft(side: Side, x: number, y: number): Craft {
  return {
    side,
    x,
    y,
    fx: side === 0 ? 1 : -1,
    fy: 0,
    vx: 0,
    vy: 0,
    mode: 'fly',
    hp: CRAFT.hp,
    power: CRAFT.maxPower,
    carrying: null,
    respawn: 0,
    cooldown: 0,
    repairWait: 0,
    lastHp: CRAFT.hp,
  };
}

export function createWorld(seed: number): World {
  const map = buildMap();
  const structures: Structure[] = [];
  let nextId = 1;
  map.hq.forEach(([tx, ty], i) => {
    structures.push({ id: nextId++, kind: 'hq', side: i as Side, x: tileCenter(tx), y: tileCenter(ty), hp: HQ_HP, capture: [0, 0] });
  });
  for (const [tx, ty] of map.rigs) {
    structures.push({ id: nextId++, kind: 'rig', side: null, x: tileCenter(tx), y: tileCenter(ty), hp: 0, capture: [0, 0] });
  }
  const hq0 = structures[0];
  const hq1 = structures[1];
  if (!hq0 || !hq1) throw new Error('map has no HQs');
  const state: GameState = {
    tick: 0,
    rng: seed | 0,
    nextId,
    ore: [START_ORE, START_ORE],
    crafts: [newCraft(0, hq0.x, hq0.y), newCraft(1, hq1.x, hq1.y)],
    units: [],
    structures,
    jobs: [],
    bullets: [],
    shots: [],
    events: [],
    winner: null,
  };
  return { map, flow: new FlowFields(map), state };
}

function rand(state: GameState, n: number): number {
  const [next, v] = nextRng(state.rng);
  state.rng = next;
  return v % n;
}

function dist2(ax: number, ay: number, bx: number, by: number): number {
  const dx = ax - bx;
  const dy = ay - by;
  return dx * dx + dy * dy;
}

function clampWorld(map: GameMap, v: number, isX: boolean): number {
  const max = (isX ? map.w : map.h) * TILE - 1;
  return v < 0 ? 0 : v > max ? max : v;
}

/**
 * The unit this craft grabs if it presses pick up now: the nearest of its side's
 * units not already carried, within CRAFT.pickupRadius; ties go to the lowest id.
 * Null when there is none, or the craft can't pick up (down, walking or already
 * carrying). The renderer uses this too, so its highlight always matches.
 */
export function pickupTarget(state: GameState, craft: Craft): Unit | null {
  if (craft.respawn > 0 || craft.mode !== 'fly' || craft.carrying !== null) return null;
  let best: Unit | null = null;
  let bestD = CRAFT.pickupRadius * CRAFT.pickupRadius;
  for (const u of state.units) {
    if (u.side !== craft.side || u.state === 'carried') continue;
    const d = dist2(u.x, u.y, craft.x, craft.y);
    if (d < bestD || (d === bestD && (best === null || u.id < best.id))) {
      best = u;
      bestD = d;
    }
  }
  return best;
}

export function hqOf(state: GameState, side: Side): Structure {
  const hq = state.structures.find((s) => s.kind === 'hq' && s.side === side);
  if (!hq) throw new Error('missing HQ');
  return hq;
}

export function structureUnder(state: GameState, x: number, y: number, side: Side): Structure | null {
  const r2 = CRAFT.serviceRadius * CRAFT.serviceRadius;
  for (const s of state.structures) {
    if (s.side === side && dist2(s.x, s.y, x, y) <= r2) return s;
  }
  return null;
}

function spend(state: GameState, side: Side, amount: number): boolean {
  if (state.ore[side] < amount) {
    state.events.push({ kind: 'noFunds', side });
    return false;
  }
  state.ore[side] -= amount;
  return true;
}

function applyCommand(world: World, craft: Craft, cmd: Command): void {
  const { state, map } = world;
  const side = craft.side;

  if (cmd.buy) {
    const spec = UNITS[cmd.buy];
    if (spend(state, side, spec.cost)) {
      const at = structureUnder(state, craft.x, craft.y, side) ?? hqOf(state, side);
      state.jobs.push({ side, type: cmd.buy, ticksLeft: spec.buildTicks, structureId: at.id });
    }
  }

  if (craft.respawn > 0) return;

  const carried = craft.carrying === null ? undefined : state.units.find((u) => u.id === craft.carrying);

  if (cmd.order && carried) {
    // A unit only takes orders it can carry out (Claim is drone crews only).
    if (orderAllowed(carried.type, cmd.order) && spend(state, side, ORDERS[cmd.order].cost)) carried.order = cmd.order;
  }

  if (cmd.toggleMode && !carried) {
    if (craft.mode === 'fly') {
      if (groundPassable(terrainAt(map, craft.x, craft.y))) craft.mode = 'walker';
    } else {
      craft.mode = 'fly';
    }
  }

  if (cmd.pickupDrop && craft.mode === 'fly') {
    if (carried) {
      if (terrainAt(map, craft.x, craft.y) === Terrain.Ground) {
        if (carried.order === null) {
          if (spend(state, side, ORDERS.hold.cost)) carried.order = 'hold';
        }
        if (carried.order !== null) {
          carried.state = 'active';
          carried.x = craft.x;
          carried.y = craft.y;
          carried.homeX = craft.x;
          carried.homeY = craft.y;
          carried.wpX = craft.x;
          carried.wpY = craft.y;
          // A defender picks its post afresh from the new drop point.
          delete carried.guard;
          craft.carrying = null;
        }
      }
    } else {
      const best = pickupTarget(state, craft);
      if (best) {
        best.state = 'carried';
        craft.carrying = best.id;
      }
    }
  }

  const mx = Math.sign(cmd.mx);
  const my = Math.sign(cmd.my);
  const ox = craft.x;
  const oy = craft.y;
  if (mx !== 0 || my !== 0) {
    craft.fx = mx;
    craft.fy = my;
    const speed = craft.mode === 'fly' ? CRAFT.flySpeed : CRAFT.walkSpeed;
    const diag = mx !== 0 && my !== 0;
    const step = diag ? Math.trunc((speed * 707) / 1000) : speed;
    const nx = clampWorld(map, craft.x + mx * step, true);
    const ny = clampWorld(map, craft.y + my * step, false);
    if (craft.mode === 'fly') {
      craft.x = nx;
      craft.y = ny;
    } else {
      if (groundPassable(terrainAt(map, nx, craft.y))) craft.x = nx;
      if (groundPassable(terrainAt(map, craft.x, ny))) craft.y = ny;
    }
  }

  craft.vx = craft.x - ox;
  craft.vy = craft.y - oy;

  if (craft.cooldown > 0) craft.cooldown--;
  if (cmd.fire && craft.cooldown === 0 && !carried) {
    craft.cooldown = CRAFT.fireCooldown;
    let dx: number;
    let dy: number;
    const aim = aimVector(cmd);
    if (aim) {
      [dx, dy] = aimedVelocity(state, craft, aim[0], aim[1]);
    } else {
      const diag = craft.fx !== 0 && craft.fy !== 0;
      const sp = diag ? Math.trunc((CRAFT.bulletSpeed * 707) / 1000) : CRAFT.bulletSpeed;
      dx = craft.fx * sp;
      dy = craft.fy * sp;
    }
    state.bullets.push({
      side,
      x: craft.x,
      y: craft.y,
      dx,
      dy,
      damage: craft.mode === 'fly' ? CRAFT.flyDamage : CRAFT.walkDamage,
      ttl: CRAFT.bulletTtl,
    });
  }
}

const AIM_LIMIT = 1_000_000;

function isqrt(v: number): number {
  return Math.trunc(Math.sqrt(v));
}

/** The command's aim vector as clamped integers, or null when it has none. */
function aimVector(cmd: Command): [number, number] | null {
  const clamp = (v: number | undefined): number => {
    if (v === undefined || !Number.isFinite(v)) return 0;
    const t = Math.trunc(v);
    return t > AIM_LIMIT ? AIM_LIMIT : t < -AIM_LIMIT ? -AIM_LIMIT : t;
  };
  const ax = clamp(cmd.aimX);
  const ay = clamp(cmd.aimY);
  return ax === 0 && ay === 0 ? null : [ax, ay];
}

/**
 * Bullet velocity along an aim vector. A flying craft aiming within about 20
 * degrees of a flying enemy craft in bullet range snaps to it, leading the
 * target by its last movement.
 */
function aimedVelocity(state: GameState, craft: Craft, ax: number, ay: number): [number, number] {
  const sp = CRAFT.bulletSpeed;
  let tx = ax;
  let ty = ay;
  const enemy = state.crafts[craft.side === 0 ? 1 : 0];
  if (craft.mode === 'fly' && enemy.respawn === 0 && enemy.mode === 'fly') {
    const ex = enemy.x - craft.x;
    const ey = enemy.y - craft.y;
    const ed = isqrt(ex * ex + ey * ey);
    const al = isqrt(ax * ax + ay * ay);
    if (ed > 0 && al > 0 && ed <= sp * CRAFT.bulletTtl + CRAFT.hitRadius) {
      const nx = Math.trunc((ax * 1024) / al);
      const ny = Math.trunc((ay * 1024) / al);
      if ((nx * ex + ny * ey) * 1000 >= CRAFT.assistCos * 1024 * ed) {
        let px = ex;
        let py = ey;
        for (let i = 0; i < 2; i++) {
          const t = Math.trunc(isqrt(px * px + py * py) / sp);
          px = ex + enemy.vx * t;
          py = ey + enemy.vy * t;
        }
        tx = px;
        ty = py;
      }
    }
  }
  const len = isqrt(tx * tx + ty * ty);
  if (len === 0) return [craft.fx * sp, craft.fy * sp];
  return [Math.trunc((tx * sp) / len), Math.trunc((ty * sp) / len)];
}

function killCraft(state: GameState, craft: Craft): void {
  if (craft.carrying !== null) {
    const id = craft.carrying;
    state.units = state.units.filter((u) => u.id !== id);
    craft.carrying = null;
  }
  craft.respawn = CRAFT.respawnTicks;
  craft.mode = 'fly';
  state.events.push({ kind: 'craftDown', side: craft.side });
}

function updateCraft(world: World, craft: Craft): void {
  const { state, map } = world;
  if (craft.respawn > 0) {
    craft.respawn--;
    if (craft.respawn === 0) {
      const hq = hqOf(state, craft.side);
      craft.x = hq.x;
      craft.y = hq.y;
      craft.hp = CRAFT.hp;
      craft.lastHp = CRAFT.hp;
      craft.repairWait = 0;
      craft.power = Math.trunc(CRAFT.maxPower / 2);
      craft.cooldown = 0;
      craft.vx = 0;
      craft.vy = 0;
    }
    return;
  }
  // Any damage since the last update (shots, bullets, lava) restarts the repair delay.
  if (craft.hp < craft.lastHp) craft.repairWait = CRAFT.repairDelay;
  else if (craft.repairWait > 0) craft.repairWait--;
  const drain = craft.carrying !== null ? CRAFT.drainHaul : craft.mode === 'fly' ? CRAFT.drainFly : CRAFT.drainWalk;
  craft.power -= drain;
  if (craft.mode === 'walker' && terrainAt(map, craft.x, craft.y) === Terrain.Lava) craft.hp -= LAVA_DAMAGE;
  const base = craft.mode === 'fly' ? structureUnder(state, craft.x, craft.y, craft.side) : null;
  if (base) {
    craft.power = Math.min(CRAFT.maxPower, craft.power + CRAFT.recharge);
    if (craft.repairWait === 0) craft.hp = Math.min(CRAFT.hp, craft.hp + CRAFT.repair);
    if (craft.carrying !== null) {
      const u = state.units.find((v) => v.id === craft.carrying);
      if (u) {
        u.power = Math.min(UNIT_MAX_POWER, u.power + CRAFT.recharge);
        u.hp = Math.min(UNITS[u.type].hp, u.hp + CRAFT.repair);
      }
    }
  }
  if (craft.power <= 0 || craft.hp <= 0) {
    craft.power = 0;
    killCraft(state, craft);
  }
  const carried = craft.carrying === null ? undefined : state.units.find((u) => u.id === craft.carrying);
  if (carried) {
    carried.x = craft.x;
    carried.y = craft.y;
  }
  craft.lastHp = craft.hp;
}

/** The craft is over its own HQ or rig but not repairing because it was hit recently. */
export function repairPaused(state: GameState, craft: Craft): boolean {
  return craft.respawn === 0 && craft.repairWait > 0 && craft.mode === 'fly' && craft.hp < CRAFT.hp && structureUnder(state, craft.x, craft.y, craft.side) !== null;
}

function updateJobs(state: GameState): void {
  const remaining = [];
  for (const job of state.jobs) {
    job.ticksLeft--;
    if (job.ticksLeft > 0) {
      remaining.push(job);
      continue;
    }
    let at = state.structures.find((s) => s.id === job.structureId);
    if (!at || at.side !== job.side) at = hqOf(state, job.side);
    const waiting = state.units.filter((u) => u.state === 'waiting' && Math.abs(u.x - at.x) < 2 * TILE && Math.abs(u.y - at.y) < 2 * TILE).length;
    const ox = ((waiting % 3) - 1) * 600;
    const oy = (Math.trunc(waiting / 3) % 3) * 600 - 600;
    const spec = UNITS[job.type];
    const x = at.x + ox;
    const y = at.y + oy;
    state.units.push({
      id: state.nextId++,
      side: job.side,
      type: job.type,
      x,
      y,
      hp: spec.hp,
      power: UNIT_MAX_POWER,
      state: 'waiting',
      order: null,
      homeX: x,
      homeY: y,
      wpX: x,
      wpY: y,
      cooldown: 0,
    });
    state.events.push({ kind: 'unitReady', side: job.side, type: job.type });
  }
  state.jobs = remaining;
}

function nearestRigTarget(state: GameState, u: Unit): Structure | null {
  let best: Structure | null = null;
  let bestD = Infinity;
  for (const s of state.structures) {
    if (s.kind !== 'rig' || s.side === u.side) continue;
    const d = dist2(s.x, s.y, u.x, u.y);
    if (d < bestD) {
      bestD = d;
      best = s;
    }
  }
  return best;
}

/**
 * A patrol waypoint is only worth walking to if the lava-free route there is not much
 * longer than the straight line (no 40-tile detours round a lava channel to reach a spot
 * just across it).
 */
function patrolReachable(world: World, u: Unit, wx: number, wy: number): boolean {
  const f = world.flow.field(Math.floor(wx / TILE), Math.floor(wy / TILE), true);
  const c = world.flow.cost(f, u.x, u.y);
  if (c === UNREACHABLE) return false;
  const ax = Math.abs(Math.floor(wx / TILE) - Math.floor(u.x / TILE));
  const ay = Math.abs(Math.floor(wy / TILE) - Math.floor(u.y / TILE));
  return c <= 2 * (10 * Math.max(ax, ay) + 4 * Math.min(ax, ay)) + 20;
}

function moveUnitToward(world: World, u: Unit, tx: number, ty: number): boolean {
  if (u.power <= 0) return false;
  const { flow, map } = world;
  const ttx = Math.floor(tx / TILE);
  const tty = Math.floor(ty / TILE);
  const utx = Math.floor(u.x / TILE);
  const uty = Math.floor(u.y / TILE);
  let gx = tx;
  let gy = ty;
  if (utx !== ttx || uty !== tty) {
    // Prefer a route that keeps off lava; cross it only when there is no other way.
    let safe = true;
    let field = flow.field(ttx, tty, true);
    if (flow.cost(field, u.x, u.y) === UNREACHABLE) {
      safe = false;
      field = flow.field(ttx, tty, false);
    }
    const step = flow.nextStep(field, u.x, u.y, safe);
    if (!step) return false;
    [gx, gy] = step;
  }
  const dx = gx - u.x;
  const dy = gy - u.y;
  const d = Math.trunc(Math.sqrt(dx * dx + dy * dy));
  const speed = UNITS[u.type].speed;
  if (d <= speed) {
    if (groundPassable(terrainAt(map, gx, gy))) {
      u.x = gx;
      u.y = gy;
    }
  } else {
    const sx = Math.trunc((dx * speed) / d);
    const sy = Math.trunc((dy * speed) / d);
    // Slide along a wall rather than stop dead when the straight step clips a blocked corner.
    if (groundPassable(terrainAt(map, u.x + sx, u.y + sy))) {
      u.x += sx;
      u.y += sy;
    } else if (sx !== 0 && groundPassable(terrainAt(map, u.x + Math.sign(sx) * speed, u.y))) {
      u.x += Math.sign(sx) * Math.min(speed, Math.abs(dx));
    } else if (sy !== 0 && groundPassable(terrainAt(map, u.x, u.y + Math.sign(sy) * speed))) {
      u.y += Math.sign(sy) * Math.min(speed, Math.abs(dy));
    }
  }
  if (world.state.tick % 2 === 0) u.power--;
  return true;
}

type Target = { kind: 'unit'; u: Unit } | { kind: 'craft'; c: Craft } | { kind: 'hq'; s: Structure };

function findTarget(state: GameState, u: Unit, radius: number): Target | null {
  const spec = UNITS[u.type];
  const r2 = radius * radius;
  if (spec.antiAir) {
    const c = state.crafts[u.side === 0 ? 1 : 0];
    if (c.respawn === 0 && dist2(c.x, c.y, u.x, u.y) <= r2) return { kind: 'craft', c };
    return null;
  }
  let best: Unit | null = null;
  let bestD = r2;
  for (const e of state.units) {
    if (e.side === u.side || e.state !== 'active') continue;
    const d = dist2(e.x, e.y, u.x, u.y);
    if (d <= bestD) {
      bestD = d;
      best = e;
    }
  }
  if (best) return { kind: 'unit', u: best };
  const c = state.crafts[u.side === 0 ? 1 : 0];
  if (c.respawn === 0 && c.mode === 'walker' && dist2(c.x, c.y, u.x, u.y) <= r2) return { kind: 'craft', c };
  const hq = hqOf(state, u.side === 0 ? 1 : 0);
  if (dist2(hq.x, hq.y, u.x, u.y) <= r2) return { kind: 'hq', s: hq };
  return null;
}

function targetPos(t: Target): [number, number] {
  switch (t.kind) {
    case 'unit':
      return [t.u.x, t.u.y];
    case 'craft':
      return [t.c.x, t.c.y];
    case 'hq':
      return [t.s.x, t.s.y];
  }
}

function damageTarget(state: GameState, t: Target, dmg: number, side: Side): void {
  switch (t.kind) {
    case 'unit':
      t.u.hp -= dmg;
      break;
    case 'craft':
      t.c.hp -= dmg;
      break;
    case 'hq':
      t.s.hp -= dmg;
      state.events.push({ kind: 'hqHit', side: side === 0 ? 1 : 0 });
      break;
  }
}

function tryFire(state: GameState, u: Unit): boolean {
  const spec = UNITS[u.type];
  if (u.cooldown > 0) return false;
  const t = findTarget(state, u, spec.range);
  if (!t) return false;
  const [tx, ty] = targetPos(t);
  damageTarget(state, t, spec.damage, u.side);
  u.cooldown = spec.cooldown;
  state.shots.push({ side: u.side, x1: u.x, y1: u.y, x2: tx, y2: ty });
  return true;
}

function updateUnit(world: World, u: Unit): void {
  const { state, map } = world;
  if (u.state !== 'active') return;
  if (u.cooldown > 0) u.cooldown--;
  if (u.power < UNIT_MAX_POWER && structureUnder(state, u.x, u.y, u.side)) u.power = Math.min(UNIT_MAX_POWER, u.power + 10);
  if (terrainAt(map, u.x, u.y) === Terrain.Lava) u.hp -= LAVA_DAMAGE;
  const spec = UNITS[u.type];
  const engaged = tryFire(state, u) || u.cooldown > 0 && findTarget(state, u, spec.range) !== null;

  switch (u.order) {
    case 'hold':
    case null:
      break;
    case 'patrol': {
      if (engaged) break;
      const chase = findTarget(state, u, CHASE_RADIUS);
      if (chase && dist2(u.homeX, u.homeY, u.x, u.y) < CHASE_RADIUS * CHASE_RADIUS) {
        const [tx, ty] = targetPos(chase);
        moveUnitToward(world, u, tx, ty);
        break;
      }
      if (dist2(u.wpX, u.wpY, u.x, u.y) < 300 * 300) {
        for (let tries = 0; tries < 4; tries++) {
          const wx = clampWorld(map, u.homeX + rand(state, 2 * PATROL_RADIUS) - PATROL_RADIUS, true);
          const wy = clampWorld(map, u.homeY + rand(state, 2 * PATROL_RADIUS) - PATROL_RADIUS, false);
          if (terrainAt(map, wx, wy) === Terrain.Ground && patrolReachable(world, u, wx, wy)) {
            u.wpX = wx;
            u.wpY = wy;
            break;
          }
        }
      }
      if (!moveUnitToward(world, u, u.wpX, u.wpY)) {
        u.wpX = u.x;
        u.wpY = u.y;
      }
      break;
    }
    case 'claim': {
      const rig = nearestRigTarget(state, u);
      if (u.type === 'drone') {
        if (!rig) break;
        if (dist2(rig.x, rig.y, u.x, u.y) <= 600 * 600) {
          rig.capture[u.side]++;
          u.hp = 0;
          if (rig.capture[u.side] >= CAPTURE_CREWS) {
            rig.side = u.side;
            rig.capture = [0, 0];
            state.events.push({ kind: 'captured', side: u.side, structureId: rig.id });
          }
        } else {
          moveUnitToward(world, u, rig.x, rig.y);
        }
      }
      // Other unit types never get Claim (orderAllowed); if one ever did, it holds.
      break;
    }
    case 'assault': {
      if (engaged) break;
      const hq = hqOf(state, u.side === 0 ? 1 : 0);
      moveUnitToward(world, u, hq.x, hq.y);
      break;
    }
    case 'defend': {
      const post = guardPost(state, u);
      const near = (t: Target | null): boolean => {
        if (!t) return false;
        const [ex, ey] = targetPos(t);
        return dist2(ex, ey, post.x, post.y) <= DEFEND_RADIUS * DEFEND_RADIUS;
      };
      // Stand and fight only over the post; away from it, shoot what's in range on the way back.
      if (engaged && near(findTarget(state, u, spec.range))) break;
      // Go after an enemy that comes within the guard radius of the post, then come back.
      const reach = DEFEND_RADIUS + DEFEND_LEASH;
      const intruder = findTarget(state, u, reach);
      if (intruder && near(intruder)) {
        const [ex, ey] = targetPos(intruder);
        moveUnitToward(world, u, ex, ey);
        break;
      }
      if (dist2(post.x, post.y, u.x, u.y) > DEFEND_LEASH * DEFEND_LEASH) moveUnitToward(world, u, post.x, post.y);
      break;
    }
  }
}

/**
 * The structure a defending unit guards: the rig its side owns nearest to where it was
 * dropped, or its HQ when the side owns no rig. If the rig is lost, it re-picks the nearest
 * owned rig from where it stands (or the HQ).
 */
function guardPost(state: GameState, u: Unit): Structure {
  const cur = u.guard === undefined ? undefined : state.structures.find((s) => s.id === u.guard);
  if (cur && cur.side === u.side) return cur;
  const fromX = u.guard === undefined ? u.homeX : u.x;
  const fromY = u.guard === undefined ? u.homeY : u.y;
  let best: Structure | null = null;
  let bestD = Infinity;
  for (const s of state.structures) {
    if (s.kind !== 'rig' || s.side !== u.side) continue;
    const d = dist2(s.x, s.y, fromX, fromY);
    if (d < bestD || (d === bestD && best !== null && s.id < best.id)) {
      bestD = d;
      best = s;
    }
  }
  const post = best ?? hqOf(state, u.side);
  u.guard = post.id;
  return post;
}

/**
 * True when the craft lies within r of the bullet's path over its next step
 * (from where it is now to where it will be next tick). Integer-only: the
 * early-out keeps every product well inside exact double range.
 */
function craftOnPath(b: { x: number; y: number; dx: number; dy: number }, craft: Craft, r: number): boolean {
  const len2 = b.dx * b.dx + b.dy * b.dy;
  const rx = craft.x - b.x;
  const ry = craft.y - b.y;
  const reach = r + Math.abs(b.dx) + Math.abs(b.dy);
  if (Math.abs(rx) > reach || Math.abs(ry) > reach) return false;
  const dot = rx * b.dx + ry * b.dy;
  if (len2 === 0 || dot <= 0) return rx * rx + ry * ry <= r * r;
  if (dot >= len2) return dist2(craft.x, craft.y, b.x + b.dx, b.y + b.dy) <= r * r;
  // Squared distance from the craft to the path, times len2.
  return (rx * rx + ry * ry) * len2 - dot * dot <= r * r * len2;
}

function updateBullets(state: GameState): void {
  const hitR2 = BULLET_HIT_UNIT * BULLET_HIT_UNIT;
  const craftR2 = CRAFT.hitRadius * CRAFT.hitRadius;
  const keep = [];
  for (const b of state.bullets) {
    b.x += b.dx;
    b.y += b.dy;
    b.ttl--;
    let hit = false;
    const enemy = state.crafts[b.side === 0 ? 1 : 0];
    if (enemy.respawn === 0 && dist2(enemy.x, enemy.y, b.x, b.y) <= craftR2) {
      enemy.hp -= b.damage;
      hit = true;
    }
    let unitHit: Unit | null = null;
    if (!hit) {
      for (const u of state.units) {
        if (u.side === b.side || u.state !== 'active') continue;
        if (dist2(u.x, u.y, b.x, b.y) <= hitR2) {
          unitHit = u;
          break;
        }
      }
    }
    const hq = hqOf(state, b.side === 0 ? 1 : 0);
    const hqHit = !hit && !unitHit && dist2(hq.x, hq.y, b.x, b.y) <= 1000 * 1000;
    // A unit or the HQ is in the way, but the enemy craft sits on the bullet's
    // path just beyond (say, hovering over its HQ): the craft takes the hit.
    if ((unitHit || hqHit) && enemy.respawn === 0 && craftOnPath(b, enemy, CRAFT.hitRadius)) {
      enemy.hp -= b.damage;
      hit = true;
    } else if (unitHit) {
      unitHit.hp -= b.damage;
      hit = true;
    } else if (hqHit) {
      hq.hp -= b.damage;
      state.events.push({ kind: 'hqHit', side: hq.side ?? 0 });
      hit = true;
    }
    if (!hit && b.ttl > 0) keep.push(b);
  }
  state.bullets = keep;
}

function updateEconomy(state: GameState): void {
  if (state.tick % INCOME_PERIOD !== 0) return;
  for (const s of state.structures) {
    if (s.side !== null) state.ore[s.side] += INCOME_PER_STRUCTURE;
  }
}

export function step(world: World, commands: [Command, Command]): void {
  const { state } = world;
  if (state.winner !== null) return;
  state.tick++;
  state.events = [];
  state.shots = [];
  applyCommand(world, state.crafts[0], commands[0]);
  applyCommand(world, state.crafts[1], commands[1]);
  updateCraft(world, state.crafts[0]);
  updateCraft(world, state.crafts[1]);
  updateJobs(state);
  for (const u of state.units) updateUnit(world, u);
  updateBullets(state);
  for (const c of state.crafts) {
    if (c.respawn === 0 && c.hp <= 0) killCraft(state, c);
  }
  state.units = state.units.filter((u) => u.hp > 0);
  updateEconomy(state);
  for (const side of [0, 1] as const) {
    if (hqOf(state, side).hp <= 0) state.winner = side === 0 ? 1 : 0;
  }
}

export function rigCount(state: GameState, side: Side): number {
  return state.structures.filter((s) => s.kind === 'rig' && s.side === side).length;
}

export function orderCost(o: OrderType): number {
  return ORDERS[o].cost;
}

export function unitCost(t: UnitType): number {
  return UNITS[t].cost;
}
