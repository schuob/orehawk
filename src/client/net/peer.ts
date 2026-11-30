import { type DataConnection, Peer, type PeerError } from 'peerjs';
import { makeRoomCode } from '../../net/protocol';
import type { Transport } from '../../net/transport';
import type { Cancel, Connector } from './online';

/**
 * WebRTC transport through PeerJS. The free PeerJS cloud broker only introduces the two
 * browsers (the room code becomes the host's peer id); game data then flows directly
 * between them over a reliable data channel.
 */

const ID_PREFIX = 'orehawk-1-';
const JOIN_TIMEOUT_MS = 20000;

export function peerIdFor(code: string): string {
  return ID_PREFIX + code.toLowerCase();
}

/** A connected data channel. Buffers messages that arrive before a receiver is set. */
export class PeerTransport implements Transport {
  onClose: (() => void) | null = null;
  private receiver: ((data: unknown) => void) | null = null;
  private queue: unknown[] = [];
  private closed = false;

  constructor(
    private conn: DataConnection,
    private peer: Peer,
  ) {
    conn.on('data', (d) => {
      if (this.receiver) this.receiver(d);
      else if (this.queue.length < 1000) this.queue.push(d);
    });
    conn.on('close', () => this.ended());
    conn.on('error', () => this.ended());
  }

  get onMessage(): ((data: unknown) => void) | null {
    return this.receiver;
  }

  set onMessage(f: ((data: unknown) => void) | null) {
    this.receiver = f;
    while (this.receiver && this.queue.length) this.receiver(this.queue.shift());
  }

  send(data: string): void {
    if (this.closed || !this.conn.open) return;
    void this.conn.send(data);
  }

  private ended(): void {
    if (this.closed) return;
    this.closed = true;
    this.onClose?.();
    this.peer.destroy();
  }

  close(): void {
    if (this.closed) return;
    try {
      this.conn.close();
    } catch {
      // Already gone.
    }
    this.ended();
  }
}

function describe(err: PeerError<string>): string {
  switch (err.type) {
    case 'browser-incompatible':
      return "This browser can't do direct connections (WebRTC). Try a recent Chrome, Firefox, Safari or Edge.";
    case 'network':
    case 'server-error':
    case 'socket-error':
    case 'socket-closed':
    case 'unavailable-id':
      return "Couldn't reach the matchmaking server. Check your internet connection and try again.";
    case 'webrtc':
      return "Couldn't open a direct connection. One of your networks may block it (some office or school networks do).";
    default:
      return 'Connection problem (' + err.type + ').';
  }
}

/**
 * Opens a room: registers a fresh room code with the broker, then waits for one guest.
 * A second guest is told the room is full.
 */
export function hostRoom(cb: { onReady(code: string): void; onGuest(t: Transport): void; onError(msg: string): void }): Cancel {
  let peer: Peer | null = null;
  let attempts = 0;
  let done = false;
  let guest: PeerTransport | null = null;
  const open = (): void => {
    const code = makeRoomCode();
    const p = new Peer(peerIdFor(code), { debug: 1 });
    peer = p;
    p.on('open', () => {
      if (!done) cb.onReady(code);
    });
    p.on('connection', (conn) => {
      if (done || guest) {
        conn.on('open', () => {
          void conn.send(JSON.stringify({ t: 'full' }));
          setTimeout(() => conn.close(), 1000);
        });
        return;
      }
      conn.on('open', () => {
        if (done || guest) return;
        guest = new PeerTransport(conn, p);
        cb.onGuest(guest);
      });
    });
    p.on('error', (err) => {
      if (done || guest) return; // once playing, the data channel reports problems itself
      if (err.type === 'unavailable-id' && attempts++ < 3) {
        p.destroy();
        open();
        return;
      }
      done = true;
      p.destroy();
      cb.onError(describe(err));
    });
  };
  open();
  return {
    cancel() {
      done = true;
      if (!guest) peer?.destroy();
    },
  };
}

/** The real connector: rooms through the PeerJS cloud broker. */
export const peerConnector: Connector = { host: (cb) => hostRoom(cb), join: (code, cb) => joinRoom(code, cb) };

/** Joins a room by code. */
export function joinRoom(code: string, cb: { onOpen(t: Transport): void; onError(msg: string): void }): Cancel {
  let done = false;
  const peer = new Peer({ debug: 1 });
  const fail = (msg: string): void => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    peer.destroy();
    cb.onError(msg);
  };
  const timer = setTimeout(() => fail("Couldn't connect to the other player in time. Check the code, or ask them to create a new game."), JOIN_TIMEOUT_MS);
  peer.on('open', () => {
    if (done) return;
    const conn = peer.connect(peerIdFor(code), { reliable: true, serialization: 'json' });
    conn.on('open', () => {
      if (done) return;
      done = true;
      clearTimeout(timer);
      cb.onOpen(new PeerTransport(conn, peer));
    });
    conn.on('error', () => fail("Couldn't open a direct connection. One of your networks may block it."));
  });
  peer.on('error', (err) => {
    if (err.type === 'peer-unavailable') fail('No game with the code ' + code + '. It may have ended, or the code is mistyped.');
    else fail(describe(err));
  });
  return {
    cancel() {
      if (done) return;
      done = true;
      clearTimeout(timer);
      peer.destroy();
    },
  };
}
