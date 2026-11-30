export const TICK_RATE = 20;
export const TILE = 1000;
export const MAP_W = 64;
export const MAP_H = 48;

export type UnitType = 'drone' | 'scout' | 'crawler' | 'flak';
export type OrderType = 'hold' | 'patrol' | 'claim' | 'defend' | 'assault';

export interface UnitSpec {
  name: string;
  cost: number;
  buildTicks: number;
  hp: number;
  speed: number;
  range: number;
  damage: number;
  cooldown: number;
  antiAir: boolean;
}

export const UNIT_TYPES: readonly UnitType[] = ['drone', 'scout', 'crawler', 'flak'];

export const UNITS: Record<UnitType, UnitSpec> = {
  drone: { name: 'Drone crew', cost: 500, buildTicks: 60, hp: 30, speed: 60, range: 3 * TILE, damage: 3, cooldown: 15, antiAir: false },
  scout: { name: 'Scout rover', cost: 900, buildTicks: 100, hp: 60, speed: 130, range: 4 * TILE, damage: 4, cooldown: 6, antiAir: false },
  crawler: { name: 'Crawler', cost: 3000, buildTicks: 200, hp: 300, speed: 45, range: 5 * TILE, damage: 30, cooldown: 30, antiAir: false },
  flak: { name: 'Flak rover', cost: 4000, buildTicks: 240, hp: 120, speed: 70, range: 7 * TILE, damage: 16, cooldown: 10, antiAir: true },
};

export const ORDER_TYPES: readonly OrderType[] = ['hold', 'patrol', 'claim', 'defend', 'assault'];

export const ORDERS: Record<OrderType, { name: string; cost: number }> = {
  hold: { name: 'Hold', cost: 100 },
  patrol: { name: 'Patrol', cost: 500 },
  claim: { name: 'Claim nearest rig', cost: 800 },
  defend: { name: 'Defend nearest rig', cost: 500 },
  assault: { name: 'Assault enemy HQ', cost: 3500 },
};

/**
 * The orders a unit type can carry out, in menu order (keys 1-4). Only drone crews can
 * capture rigs, so only they get Claim; combat units get Defend in that slot instead.
 */
export function ordersFor(type: UnitType): readonly OrderType[] {
  return type === 'drone' ? DRONE_ORDERS : COMBAT_ORDERS;
}
const DRONE_ORDERS: readonly OrderType[] = ['hold', 'patrol', 'claim', 'assault'];
const COMBAT_ORDERS: readonly OrderType[] = ['hold', 'patrol', 'defend', 'assault'];

export function orderAllowed(type: UnitType, order: OrderType): boolean {
  return ordersFor(type).includes(order);
}

/** Defend: a guard returns to within this distance of its rig or HQ (inside the recharge radius)... */
export const DEFEND_LEASH = 1200;
/** ...and goes after enemies that come within this distance of it. */
export const DEFEND_RADIUS = 5 * TILE;

export const START_ORE = 5000;
export const INCOME_PERIOD = 40;
export const INCOME_PER_STRUCTURE = 60;
export const CAPTURE_CREWS = 4;
export const HQ_HP = 3000;

export const CRAFT = {
  hp: 400,
  maxPower: 6000,
  flySpeed: 250,
  walkSpeed: 80,
  drainFly: 2,
  drainHaul: 6,
  drainWalk: 1,
  recharge: 40,
  repair: 3,
  /** Repair at its own base pauses until the craft has gone this many ticks without damage (2 s). */
  repairDelay: 40,
  serviceRadius: 1500,
  /**
   * Pick up grabs the nearest own unit within this distance (3 tiles). Generous on
   * purpose: the jet flies high, so on screen it sits well above the spot it's over.
   */
  pickupRadius: 3000,
  respawnTicks: 100,
  fireCooldown: 5,
  bulletSpeed: 600,
  bulletTtl: 12,
  flyDamage: 6,
  walkDamage: 20,
  /** Bullets hit a craft within this distance (units use BULLET_HIT_UNIT). */
  hitRadius: 900,
  /** Aim assist snaps an aimed air-to-air shot to an enemy craft within this angle (cos 20 degrees, per mille). */
  assistCos: 940,
};

export const BULLET_HIT_UNIT = 700;

export const UNIT_MAX_POWER = 3000;
export const LAVA_DAMAGE = 2;
export const PATROL_RADIUS = 4 * TILE;
export const CHASE_RADIUS = 5 * TILE;
export const SIGHT_RADIUS = 6 * TILE;
