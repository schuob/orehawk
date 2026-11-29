import type { OrderType, UnitType } from './config';

export type Side = 0 | 1;
export type CraftMode = 'fly' | 'walker';

export interface Craft {
  side: Side;
  x: number;
  y: number;
  fx: number;
  fy: number;
  mode: CraftMode;
  hp: number;
  power: number;
  carrying: number | null;
  respawn: number;
  cooldown: number;
}

export type UnitState = 'waiting' | 'carried' | 'active';

export interface Unit {
  id: number;
  side: Side;
  type: UnitType;
  x: number;
  y: number;
  hp: number;
  power: number;
  state: UnitState;
  order: OrderType | null;
  homeX: number;
  homeY: number;
  wpX: number;
  wpY: number;
  cooldown: number;
}

export interface Structure {
  id: number;
  kind: 'hq' | 'rig';
  side: Side | null;
  x: number;
  y: number;
  hp: number;
  capture: [number, number];
}

export interface BuildJob {
  side: Side;
  type: UnitType;
  ticksLeft: number;
  structureId: number;
}

export interface Bullet {
  side: Side;
  x: number;
  y: number;
  dx: number;
  dy: number;
  damage: number;
  ttl: number;
}

export interface Shot {
  side: Side;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export type GameEvent =
  | { kind: 'hqHit'; side: Side }
  | { kind: 'captured'; side: Side; structureId: number }
  | { kind: 'craftDown'; side: Side }
  | { kind: 'unitReady'; side: Side; type: UnitType }
  | { kind: 'noFunds'; side: Side };

export interface GameState {
  tick: number;
  rng: number;
  nextId: number;
  ore: [number, number];
  crafts: [Craft, Craft];
  units: Unit[];
  structures: Structure[];
  jobs: BuildJob[];
  bullets: Bullet[];
  shots: Shot[];
  events: GameEvent[];
  winner: Side | null;
}

export interface Command {
  mx: number;
  my: number;
  toggleMode: boolean;
  fire: boolean;
  pickupDrop: boolean;
  buy: UnitType | null;
  order: OrderType | null;
}

export const EMPTY_COMMAND: Command = {
  mx: 0,
  my: 0,
  toggleMode: false,
  fire: false,
  pickupDrop: false,
  buy: null,
  order: null,
};
