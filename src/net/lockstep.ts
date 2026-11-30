import { TICK_RATE } from '../sim/config';
import { hashState } from '../sim/hash';
import { step, type World } from '../sim/sim';
import type { Command, Side } from '../sim/types';
import { BUILD_VERSION, EMPTY_WIRE, MAX_BATCH, type Msg, type WireInput, decodeCommand, encodeCommand, parseMsg, sendMsg } from './protocol';
import type { Transport } from './transport';

export const TICK_MS = 1000 / TICK_RATE;
/** Inputs are scheduled this many ticks ahead (3 ticks = 150 ms). */
export const DEFAULT_DELAY = 3;
/** State hashes are swapped every this many ticks (1 s). */
export const HASH_EVERY = 20;

/** Most ticks one advance() call runs, so a long catch-up is spread over a few frames. */
const MAX_STEPS = 25;
/** While waiting on the opponent, resend our unacknowledged inputs this often. */
const RESEND_MS = 200;
/** How far past our own tick the opponent's inputs can legitimately reach. */
const MAX_LEAD = 400;

export type NetStatus = 'running' | 'desync' | 'left' | 'error';

export interface LockstepOpts {
  seed: number;
  delay?: number;
  hashEvery?: number;
  /** Called after every simulation tick. */
  onTick?: () => void;
}

export interface MatchLog {
  game: 'orehawk';
  version: string;
  seed: number;
  side: Side;
  delay: number;
  tick: number;
  desyncTick: number;
  myHashes: Record<number, string>;
  theirHashes: Record<number, string>;
  /** inputs[i] = [side 0, side 1] wire inputs applied at tick i + 1. */
  inputs: [WireInput, WireInput][];
}

/**
 * Deterministic lockstep for two players. Each tick needs both players' commands:
 * our own are sampled `delay` ticks early and sent at once, and the tick runs only
 * when the opponent's command for it has arrived. Every input is resent until the
 * opponent acknowledges it, and state hashes are compared once a second.
 */
export class Lockstep {
  readonly delay: number;
  readonly hashEvery: number;
  readonly seed: number;
  status: NetStatus = 'running';
  error = '';
  /** First tick whose hashes differed, or -1. */
  desyncTick = -1;
  /** The connection dropped without a goodbye: inputs will stall from here. */
  connectionLost = false;
  /** How long (ms) the simulation has been held up waiting for the opponent. */
  waitingMs = 0;
  /** Both players' wire inputs, [side 0, side 1], for every tick run so far. */
  readonly log: [WireInput, WireInput][] = [];
  private acc = 0;
  private clock = 0;
  private lastSend = -1e9;
  private local = new Map<number, WireInput>();
  private remote = new Map<number, WireInput>();
  /** Last tick we have scheduled our own input for. */
  private sentUpTo: number;
  /** Last tick up to which we hold all the opponent's inputs. */
  private remoteUpTo: number;
  /** Last tick up to which the opponent has confirmed holding ours. */
  private peerAck: number;
  private myHashes = new Map<number, string>();
  private theirHashes = new Map<number, string>();
  private allMine: Record<number, string> = {};
  private allTheirs: Record<number, string> = {};
  private onTick: (() => void) | undefined;

  constructor(
    readonly world: World,
    readonly side: Side,
    private transport: Transport,
    opts: LockstepOpts,
  ) {
    this.seed = opts.seed;
    this.delay = opts.delay ?? DEFAULT_DELAY;
    this.hashEvery = opts.hashEvery ?? HASH_EVERY;
    this.onTick = opts.onTick;
    // Ticks 1..delay have no input from anyone: both sides agree they are empty.
    for (let t = 1; t <= this.delay; t++) {
      this.local.set(t, EMPTY_WIRE);
      this.remote.set(t, EMPTY_WIRE);
    }
    this.sentUpTo = this.delay;
    this.remoteUpTo = this.delay;
    this.peerAck = this.delay;
    transport.onMessage = (d) => this.receive(d);
    transport.onClose = () => {
      if (this.status === 'running') this.connectionLost = true;
    };
  }

  setOnTick(f: (() => void) | undefined): void {
    this.onTick = f;
  }

  get tick(): number {
    return this.world.state.tick;
  }

  /** Render interpolation between the last tick and the next. */
  get alpha(): number {
    return Math.min(1, this.acc / TICK_MS);
  }

  get running(): boolean {
    return this.status === 'running' && this.world.state.winner === null;
  }

  /**
   * Moves the match on by dtMs of real time: samples our input when a new tick needs
   * one, and runs every tick whose inputs are all in. Returns the ticks run.
   */
  advance(dtMs: number, input: (world: World) => Command): number {
    this.clock += dtMs;
    if (!this.running) return 0;
    this.acc += Math.min(Math.max(0, dtMs), 1000);
    let n = 0;
    let blocked = false;
    while (this.acc >= TICK_MS && n < MAX_STEPS) {
      this.schedule(input);
      if (!this.ready()) {
        blocked = true;
        break;
      }
      this.acc -= TICK_MS;
      this.stepOnce();
      n++;
      if (!this.running) break;
    }
    if (blocked) {
      // Don't bank time while stalled, or the game would lurch forward when inputs arrive.
      this.acc = Math.min(this.acc, TICK_MS);
      if (n === 0) this.waitingMs += dtMs;
      if (this.clock - this.lastSend >= RESEND_MS) this.flush();
    }
    if (n > 0) this.waitingMs = 0;
    return n;
  }

  /** True when both inputs for the next tick are here. */
  ready(): boolean {
    const t = this.tick + 1;
    return this.local.has(t) && t <= this.remoteUpTo;
  }

  private schedule(input: (world: World) => Command): void {
    let added = false;
    while (this.sentUpTo < this.tick + 1 + this.delay) {
      this.sentUpTo++;
      this.local.set(this.sentUpTo, encodeCommand(input(this.world)));
      added = true;
    }
    if (added) this.flush();
  }

  /** Sends every input the opponent hasn't confirmed, plus our ack of theirs. */
  private flush(): void {
    const c: WireInput[] = [];
    const s = this.peerAck + 1;
    for (let t = s; t <= this.sentUpTo && c.length < MAX_BATCH; t++) {
      const w = this.local.get(t);
      if (w === undefined) break;
      c.push(w);
    }
    this.send({ t: 'i', a: this.remoteUpTo, s, c });
    this.lastSend = this.clock;
  }

  private send(m: Msg): void {
    try {
      sendMsg((d) => this.transport.send(d), m);
    } catch {
      // A closed channel throws; the stall shows on screen.
    }
  }

  private stepOnce(): void {
    const t = this.tick + 1;
    const mine = this.local.get(t) ?? EMPTY_WIRE;
    const theirs = this.remote.get(t) ?? EMPTY_WIRE;
    const pair: [WireInput, WireInput] = this.side === 0 ? [mine, theirs] : [theirs, mine];
    const c0 = decodeCommand(pair[0]);
    const c1 = decodeCommand(pair[1]);
    if (!c0 || !c1) {
      this.fail('Bad input');
      return;
    }
    step(this.world, [c0, c1]);
    this.log.push(pair);
    this.remote.delete(t);
    if (t <= this.peerAck) this.local.delete(t);
    if (t % this.hashEvery === 0) {
      const h = hashState(this.world.state);
      this.myHashes.set(t, h);
      this.allMine[t] = h;
      this.send({ t: 'h', k: t, h });
      this.check(t);
    }
    this.onTick?.();
  }

  private check(k: number): void {
    const a = this.myHashes.get(k);
    const b = this.theirHashes.get(k);
    if (a === undefined || b === undefined) return;
    this.myHashes.delete(k);
    this.theirHashes.delete(k);
    if (a !== b && this.status === 'running') {
      this.status = 'desync';
      this.desyncTick = k;
    }
  }

  private fail(msg: string): void {
    if (this.status !== 'running') return;
    this.status = 'error';
    this.error = msg;
  }

  /** Handles one message from the opponent. */
  receive(raw: unknown): void {
    if (this.status === 'left' || this.status === 'error') return;
    const m = parseMsg(raw);
    if (!m) {
      this.fail('Bad data from the other player');
      return;
    }
    if (m.t === 'i') {
      if (m.a > this.sentUpTo) {
        this.fail('Bad acknowledgement from the other player');
        return;
      }
      if (m.a > this.peerAck) {
        this.peerAck = m.a;
        for (const t of this.local.keys()) if (t <= this.peerAck && t <= this.tick) this.local.delete(t);
      }
      for (let i = 0; i < m.c.length; i++) {
        const t = m.s + i;
        if (t <= this.remoteUpTo) continue;
        if (t !== this.remoteUpTo + 1) break; // a gap: wait for the resend
        if (t > this.tick + MAX_LEAD) {
          this.fail('The other player ran too far ahead');
          return;
        }
        const w = m.c[i];
        if (w === undefined) break;
        this.remote.set(t, w);
        this.remoteUpTo = t;
      }
    } else if (m.t === 'h') {
      if (m.k > this.tick + MAX_LEAD) return;
      this.theirHashes.set(m.k, m.h);
      this.allTheirs[m.k] = m.h;
      this.check(m.k);
    } else if (m.t === 'bye') {
      if (this.status === 'running') this.status = 'left';
    }
  }

  /** Tells the opponent we're leaving and closes the connection. */
  leave(): void {
    this.send({ t: 'bye' });
    if (this.status === 'running') this.status = 'left';
    this.transport.onClose = null;
    // Give the goodbye a moment to go out before the channel closes.
    setTimeout(() => this.transport.close(), 300);
  }

  /** Everything needed to replay this match, for an out-of-sync report. */
  exportLog(): MatchLog {
    return {
      game: 'orehawk',
      version: BUILD_VERSION,
      seed: this.seed,
      side: this.side,
      delay: this.delay,
      tick: this.tick,
      desyncTick: this.desyncTick,
      myHashes: { ...this.allMine },
      theirHashes: { ...this.allTheirs },
      inputs: this.log.slice(),
    };
  }
}
