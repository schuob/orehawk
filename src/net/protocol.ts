import { ORDER_TYPES, UNIT_TYPES } from '../sim/config';
import { type Command, EMPTY_COMMAND } from '../sim/types';

/**
 * Wire protocol for online play. Both browsers run the same simulation and swap only
 * their player's commands (lockstep), so everything here is small and strictly checked:
 * anything from the network that doesn't parse cleanly is rejected.
 */

/** Bumped when the messages below change shape. */
export const PROTOCOL = 1;

declare const __BUILD_ID__: string | undefined;

/** Build tag both players must share: a different build could simulate differently. */
export const BUILD_VERSION = 'p' + PROTOCOL + '-' + (typeof __BUILD_ID__ === 'string' ? __BUILD_ID__ : 'dev');

/** Largest aim component the sim accepts (it clamps to this too). */
export const AIM_LIMIT = 1_000_000;

/**
 * One tick's command on the wire: a 13-bit number, or [bits, aimX, aimY] when the
 * command carries an aim vector.
 *   bits 0-1 mx+1, 2-3 my+1, 4 toggleMode, 5 fire, 6 pickupDrop,
 *   7-9 buy (0 none, else 1 + index in UNIT_TYPES), 10-12 order (0 none, else 1 + index in ORDER_TYPES)
 */
export type WireInput = number | [number, number, number];

const MAX_BITS = 1 << 13;

function clampAim(v: number | undefined): number {
  if (v === undefined || !Number.isFinite(v)) return 0;
  const t = Math.trunc(v);
  return t > AIM_LIMIT ? AIM_LIMIT : t < -AIM_LIMIT ? -AIM_LIMIT : t;
}

export function encodeCommand(c: Command): WireInput {
  const buy = c.buy ? UNIT_TYPES.indexOf(c.buy) + 1 : 0;
  const order = c.order ? ORDER_TYPES.indexOf(c.order) + 1 : 0;
  const bits =
    (Math.sign(c.mx || 0) + 1) |
    ((Math.sign(c.my || 0) + 1) << 2) |
    (c.toggleMode ? 16 : 0) |
    (c.fire ? 32 : 0) |
    (c.pickupDrop ? 64 : 0) |
    (Math.max(0, buy) << 7) |
    (Math.max(0, order) << 10);
  const ax = clampAim(c.aimX);
  const ay = clampAim(c.aimY);
  return ax === 0 && ay === 0 ? bits : [bits, ax, ay];
}

function isInt(v: unknown, lo: number, hi: number): v is number {
  return typeof v === 'number' && Number.isInteger(v) && v >= lo && v <= hi;
}

/** The command for a wire input, or null if it isn't a valid one. */
export function decodeCommand(w: unknown): Command | null {
  let bits: unknown = w;
  let ax = 0;
  let ay = 0;
  if (Array.isArray(w)) {
    if (w.length !== 3 || !isInt(w[1], -AIM_LIMIT, AIM_LIMIT) || !isInt(w[2], -AIM_LIMIT, AIM_LIMIT)) return null;
    bits = w[0];
    ax = w[1];
    ay = w[2];
  }
  if (!isInt(bits, 0, MAX_BITS - 1)) return null;
  const mx = bits & 3;
  const my = (bits >> 2) & 3;
  const buy = (bits >> 7) & 7;
  const order = (bits >> 10) & 7;
  if (mx > 2 || my > 2 || buy > UNIT_TYPES.length || order > ORDER_TYPES.length) return null;
  const cmd: Command = {
    mx: mx - 1,
    my: my - 1,
    toggleMode: (bits & 16) !== 0,
    fire: (bits & 32) !== 0,
    pickupDrop: (bits & 64) !== 0,
    buy: buy ? (UNIT_TYPES[buy - 1] ?? null) : null,
    order: order ? (ORDER_TYPES[order - 1] ?? null) : null,
  };
  if (ax !== 0 || ay !== 0) {
    cmd.aimX = ax;
    cmd.aimY = ay;
  }
  return cmd;
}

export const EMPTY_WIRE: WireInput = encodeCommand(EMPTY_COMMAND);

export type Role = 'host' | 'guest';

export type Msg =
  /** First message each way: build tag and role. */
  | { t: 'hello'; v: string; role: Role }
  /** Host to guest: the match seed and input delay; the countdown starts on it. */
  | { t: 'start'; seed: number; delay: number }
  /** Host to a second guest: this room already has two players. */
  | { t: 'full' }
  /** Inputs for ticks s, s+1, ... and an ack: the sender holds our inputs up to tick a. */
  | { t: 'i'; a: number; s: number; c: WireInput[] }
  /** State hash after tick k, for the out-of-sync check. */
  | { t: 'h'; k: number; h: string }
  /** The sender is leaving the match. */
  | { t: 'bye' };

/** Most inputs one message may carry. */
export const MAX_BATCH = 64;
const MAX_TICK = 2 ** 31 - 1;

/** Parses and checks a message from the network. Returns null for anything malformed. */
export function parseMsg(raw: unknown): Msg | null {
  let m: unknown = raw;
  if (typeof raw === 'string') {
    if (raw.length > 8192) return null;
    try {
      m = JSON.parse(raw);
    } catch {
      return null;
    }
  }
  if (typeof m !== 'object' || m === null || Array.isArray(m)) return null;
  const o = m as Record<string, unknown>;
  switch (o.t) {
    case 'hello':
      if (typeof o.v !== 'string' || o.v.length > 64 || (o.role !== 'host' && o.role !== 'guest')) return null;
      return { t: 'hello', v: o.v, role: o.role };
    case 'start':
      if (!isInt(o.seed, -MAX_TICK - 1, MAX_TICK) || !isInt(o.delay, 1, 20)) return null;
      return { t: 'start', seed: o.seed, delay: o.delay };
    case 'full':
      return { t: 'full' };
    case 'i': {
      if (!isInt(o.a, 0, MAX_TICK) || !isInt(o.s, 1, MAX_TICK) || !Array.isArray(o.c) || o.c.length > MAX_BATCH) return null;
      for (const w of o.c) if (decodeCommand(w) === null) return null;
      return { t: 'i', a: o.a, s: o.s, c: o.c as WireInput[] };
    }
    case 'h':
      if (!isInt(o.k, 1, MAX_TICK) || typeof o.h !== 'string' || !/^[0-9a-f]{8}$/.test(o.h)) return null;
      return { t: 'h', k: o.k, h: o.h };
    case 'bye':
      return { t: 'bye' };
    default:
      return null;
  }
}

export function sendMsg(send: (data: string) => void, m: Msg): void {
  send(JSON.stringify(m));
}

/** Room codes look like ORE-7K2Q: four characters with no look-alikes (no 0/O, 1/I/L). */
const CODE_CHARS = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

export function makeRoomCode(rand: () => number = Math.random): string {
  let s = '';
  for (let i = 0; i < 4; i++) s += CODE_CHARS[Math.floor(rand() * CODE_CHARS.length) % CODE_CHARS.length];
  return 'ORE-' + s;
}

/** Normalises a typed or linked room code ("ore-7k2q", "7K2Q") to ORE-7K2Q, or null if it isn't one. */
export function normaliseRoomCode(input: string): string | null {
  const s = input.trim().toUpperCase().replace(/^ORE-?/, '');
  if (s.length !== 4) return null;
  for (const ch of s) if (!CODE_CHARS.includes(ch)) return null;
  return 'ORE-' + s;
}

/** The room code in a location hash like "#room=ORE-7K2Q", or null. */
export function roomFromHash(hash: string): string | null {
  const m = /(?:^#|&)room=([^&]+)/.exec(hash);
  return m?.[1] ? normaliseRoomCode(decodeURIComponent(m[1])) : null;
}
