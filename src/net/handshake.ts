import type { Side } from '../sim/types';
import { DEFAULT_DELAY } from './lockstep';
import { BUILD_VERSION, type Role, parseMsg, sendMsg } from './protocol';
import type { Transport } from './transport';

export interface MatchStart {
  seed: number;
  side: Side;
  delay: number;
}

export type HandshakeError = 'version' | 'full' | 'protocol';

export interface HandshakeOpts {
  /** Host only: the match seed. */
  seed?: number;
  delay?: number;
  /** Override the build tag (tests). */
  version?: string;
}

/**
 * The start of a match. Both ends say hello with their build tag; on a match, the host
 * (blue, side 0) sends the seed and the input delay, and the guest plays red (side 1).
 * onStart fires on the host when it sends the start and on the guest when it gets it;
 * the caller must take over transport.onMessage straight away (messages that follow,
 * such as early inputs, are meant for the match).
 */
export class Handshake {
  private gotHello = false;
  private done = false;
  private version: string;

  constructor(
    private transport: Transport,
    private role: Role,
    private cb: { onStart(s: MatchStart): void; onError(kind: HandshakeError, detail: string): void },
    private opts: HandshakeOpts = {},
  ) {
    this.version = opts.version ?? BUILD_VERSION;
    transport.onMessage = (d) => this.receive(d);
  }

  begin(): void {
    sendMsg((d) => this.transport.send(d), { t: 'hello', v: this.version, role: this.role });
  }

  private finish(): void {
    this.done = true;
    this.transport.onMessage = null;
  }

  private receive(raw: unknown): void {
    if (this.done) return;
    const m = parseMsg(raw);
    if (!m) {
      this.finish();
      this.cb.onError('protocol', 'Unexpected data from the other player');
      return;
    }
    if (m.t === 'full') {
      this.finish();
      this.cb.onError('full', 'That room already has two players.');
      return;
    }
    if (m.t === 'hello') {
      if (m.role === this.role) {
        this.finish();
        this.cb.onError('protocol', 'Both players tried to ' + (this.role === 'host' ? 'host' : 'join'));
        return;
      }
      if (m.v !== this.version) {
        this.finish();
        this.cb.onError('version', 'You have ' + this.version + ', the other player has ' + m.v + '.');
        return;
      }
      this.gotHello = true;
      if (this.role === 'host') {
        const seed = (this.opts.seed ?? 1) | 0;
        const delay = this.opts.delay ?? DEFAULT_DELAY;
        sendMsg((d) => this.transport.send(d), { t: 'start', seed, delay });
        this.finish();
        this.cb.onStart({ seed, side: 0, delay });
      }
      return;
    }
    if (m.t === 'start' && this.role === 'guest' && this.gotHello) {
      this.finish();
      this.cb.onStart({ seed: m.seed, side: 1, delay: m.delay });
    }
  }
}
