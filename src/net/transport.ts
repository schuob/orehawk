/**
 * A message pipe between the two players. The match code only needs this, so the
 * PeerJS (WebRTC) transport can be swapped for a relay server or, in tests, a fake.
 * Messages are strings; delivery should be reliable and in order, but the lockstep
 * layer resends inputs until they are acknowledged, so a lost message only costs time.
 */
export interface Transport {
  send(data: string): void;
  /** Set by the receiver. Called for each incoming message. */
  onMessage: ((data: unknown) => void) | null;
  /** Called once when the connection closes, from either end. */
  onClose: (() => void) | null;
  close(): void;
}

export interface FakeNetOpts {
  /** One-way delay in ms. */
  latency?: number;
  /** Extra random delay, 0 to this many ms. */
  jitter?: number;
  /** Chance (0 to 1) that a message is lost. */
  drop?: number;
  /** Keep each direction in order (like a reliable data channel). Default true. */
  ordered?: boolean;
  seed?: number;
}

interface InFlight {
  at: number;
  seq: number;
  to: FakeEnd;
  data: string;
}

/** A simulated network for tests: two ends, a virtual clock, delay, jitter and loss. */
export class FakeNet {
  now = 0;
  sent = 0;
  dropped = 0;
  private queue: InFlight[] = [];
  private seq = 0;
  private rng: number;
  private lastAt = new Map<FakeEnd, number>();

  constructor(private opts: FakeNetOpts = {}) {
    this.rng = opts.seed ?? 1;
  }

  private rand(): number {
    this.rng = (Math.imul(this.rng, 1103515245) + 12345) | 0;
    return ((this.rng >>> 8) & 0xffff) / 0x10000;
  }

  pair(): [FakeEnd, FakeEnd] {
    const a = new FakeEnd(this);
    const b = new FakeEnd(this);
    a.peer = b;
    b.peer = a;
    return [a, b];
  }

  /** @internal */
  post(to: FakeEnd, data: string): void {
    this.sent++;
    if ((this.opts.drop ?? 0) > 0 && this.rand() < (this.opts.drop ?? 0)) {
      this.dropped++;
      return;
    }
    let at = this.now + (this.opts.latency ?? 0) + Math.floor(this.rand() * (this.opts.jitter ?? 0));
    if (this.opts.ordered !== false) {
      at = Math.max(at, this.lastAt.get(to) ?? 0);
      this.lastAt.set(to, at);
    }
    this.queue.push({ at, seq: this.seq++, to, data });
  }

  /** Moves the clock forward and delivers everything due. */
  advance(ms: number): void {
    this.now += ms;
    const due = this.queue.filter((m) => m.at <= this.now).sort((x, y) => x.at - y.at || x.seq - y.seq);
    this.queue = this.queue.filter((m) => m.at > this.now);
    for (const m of due) if (!m.to.closed) m.to.onMessage?.(m.data);
  }
}

export class FakeEnd implements Transport {
  peer: FakeEnd | null = null;
  closed = false;
  onMessage: ((data: unknown) => void) | null = null;
  onClose: (() => void) | null = null;

  constructor(private net: FakeNet) {}

  send(data: string): void {
    if (this.closed || !this.peer || this.peer.closed) return;
    this.net.post(this.peer, data);
  }

  close(): void {
    if (this.closed) return;
    this.closed = true;
    this.onClose?.();
    const p = this.peer;
    if (p && !p.closed) {
      p.closed = true;
      p.onClose?.();
    }
  }
}
