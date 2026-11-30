import { createWorld } from '../../sim/sim';
import { Handshake, type HandshakeError, type MatchStart } from '../../net/handshake';
import { Lockstep } from '../../net/lockstep';
import type { Role } from '../../net/protocol';
import type { Transport } from '../../net/transport';
import { type Cancel, hostRoom, joinRoom } from './peer';

export type LobbyState =
  | { kind: 'menu' }
  | { kind: 'creating' }
  | { kind: 'hosting'; code: string; link: string }
  | { kind: 'joining'; code: string }
  | { kind: 'countdown'; n: number; code: string }
  | { kind: 'error'; title: string; message: string };

export interface Connector {
  host(cb: { onReady(code: string): void; onGuest(t: Transport): void; onError(msg: string): void }): Cancel;
  join(code: string, cb: { onOpen(t: Transport): void; onError(msg: string): void }): Cancel;
}

export const peerConnector: Connector = { host: hostRoom, join: joinRoom };

const COUNTDOWN = 3;

/** The invite link for a room on this same page (works on the live site and local previews). */
export function roomLink(code: string): string {
  return location.origin + location.pathname + '#room=' + code;
}

function errorScreen(kind: HandshakeError, detail: string): LobbyState {
  if (kind === 'version') return { kind: 'error', title: 'Different game versions', message: 'You and the other player have different versions of Orehawk. Both reload the page, then try a new game. (' + detail + ')' };
  if (kind === 'full') return { kind: 'error', title: 'Room full', message: detail };
  return { kind: 'error', title: 'Connection problem', message: detail };
}

/**
 * The online lobby: create or join a room, swap hellos, count down, then hand a running
 * lockstep link to the game. All transport details sit behind the Connector.
 */
export class OnlineLobby {
  state: LobbyState = { kind: 'menu' };
  private pending: Cancel | null = null;
  private transport: Transport | null = null;
  private net: Lockstep | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private code = '';

  constructor(
    private onChange: (s: LobbyState) => void,
    private onMatch: (net: Lockstep) => void,
    private connector: Connector = peerConnector,
  ) {}

  private set(s: LobbyState): void {
    this.state = s;
    this.onChange(s);
  }

  create(): void {
    this.reset();
    this.set({ kind: 'creating' });
    this.pending = this.connector.host({
      onReady: (code) => {
        this.code = code;
        this.set({ kind: 'hosting', code, link: roomLink(code) });
      },
      onGuest: (t) => this.connected(t, 'host'),
      onError: (msg) => this.set({ kind: 'error', title: "Couldn't create a game", message: msg }),
    });
  }

  join(code: string): void {
    this.reset();
    this.code = code;
    this.set({ kind: 'joining', code });
    this.pending = this.connector.join(code, {
      onOpen: (t) => this.connected(t, 'guest'),
      onError: (msg) => this.set({ kind: 'error', title: "Couldn't join " + code, message: msg }),
    });
  }

  private connected(t: Transport, role: Role): void {
    this.transport = t;
    t.onClose = () => {
      if (this.state.kind !== 'error') this.fail('The other player left', 'The connection closed before the match started.');
    };
    const seed = (crypto.getRandomValues(new Uint32Array(1))[0] ?? Date.now()) | 0 || 1;
    const hs = new Handshake(
      t,
      role,
      {
        onStart: (s) => this.started(t, s),
        onError: (kind, detail) => {
          this.set(errorScreen(kind, detail));
          this.dropTransport();
        },
      },
      { seed },
    );
    hs.begin();
  }

  private started(t: Transport, s: MatchStart): void {
    // The link starts listening now, so early inputs are kept during the countdown.
    const net = new Lockstep(createWorld(s.seed), s.side, t, { seed: s.seed, delay: s.delay });
    this.net = net;
    let n = COUNTDOWN;
    this.set({ kind: 'countdown', n, code: this.code });
    const tick = (): void => {
      if (net.status === 'left' || net.connectionLost) {
        this.fail('The other player left', 'They left before the match started.');
        return;
      }
      if (net.status !== 'running') {
        this.fail('Connection problem', net.error || 'Something went wrong starting the match.');
        return;
      }
      n--;
      if (n > 0) {
        this.set({ kind: 'countdown', n, code: this.code });
        this.timer = setTimeout(tick, 1000);
        return;
      }
      this.timer = null;
      this.net = null;
      this.transport = null;
      this.pending = null;
      this.onMatch(net);
    };
    this.timer = setTimeout(tick, 1000);
  }

  private fail(title: string, message: string): void {
    this.set({ kind: 'error', title, message });
    this.dropTransport();
  }

  private dropTransport(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    const t = this.transport;
    this.transport = null;
    this.net = null;
    if (t) {
      t.onClose = null;
      t.close();
    }
  }

  /** Back to the online menu, closing any room or connection. */
  reset(): void {
    this.pending?.cancel();
    this.pending = null;
    if (this.net) this.net.leave();
    this.net = null;
    this.dropTransport();
    this.state = { kind: 'menu' };
  }
}
