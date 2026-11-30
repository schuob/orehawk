import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { type Connector, type LobbyState, OnlineLobby } from '../src/client/net/online';
import type { Lockstep } from '../src/net/lockstep';
import { FakeNet, type Transport } from '../src/net/transport';

// The lobby builds invite links from the page address.
(globalThis as { location?: unknown }).location = { origin: 'https://example.test', pathname: '/orehawk/' };

/** A connector that pairs host and guest over a fake network driven by a real timer. */
function fakeConnector(): Connector & { stop(): void } {
  const net = new FakeNet({ latency: 5 });
  const timer = setInterval(() => net.advance(5), 5);
  timer.unref();
  const rooms = new Map<string, (t: Transport) => void>();
  return {
    stop: () => clearInterval(timer),
    host(cb) {
      const code = 'ORE-7K2Q';
      rooms.set(code, cb.onGuest);
      setTimeout(() => cb.onReady(code), 5);
      return { cancel: () => rooms.delete(code) };
    },
    join(code, cb) {
      const host = rooms.get(code);
      setTimeout(() => {
        if (!host) {
          cb.onError('No game with the code ' + code);
          clearInterval(timer);
          return;
        }
        const [h, g] = net.pair();
        host(h);
        cb.onOpen(g);
      }, 10);
      return { cancel: () => clearInterval(timer) };
    },
  };
}

describe('online lobby', () => {
  it('creates a room, joins it by code, counts down and starts both sides', async () => {
    const c = fakeConnector();
    const hostStates: LobbyState[] = [];
    const guestStates: LobbyState[] = [];
    const nets: Lockstep[] = [];
    const done = new Promise<void>((resolve) => {
      const onMatch = (n: Lockstep): void => {
        nets.push(n);
        if (nets.length === 2) resolve();
      };
      const host = new OnlineLobby((s) => hostStates.push(s), onMatch, c);
      host.create();
      setTimeout(() => new OnlineLobby((s) => guestStates.push(s), onMatch, c).join('ORE-7K2Q'), 30);
    });
    await done;
    const hosting = hostStates.find((s) => s.kind === 'hosting');
    assert.deepEqual(hosting, { kind: 'hosting', code: 'ORE-7K2Q', link: 'https://example.test/orehawk/#room=ORE-7K2Q' });
    assert.deepEqual(
      guestStates.map((s) => s.kind),
      ['joining', 'countdown', 'countdown', 'countdown'].slice(0, guestStates.length),
    );
    assert.deepEqual(
      hostStates.filter((s) => s.kind === 'countdown').map((s) => (s.kind === 'countdown' ? s.n : 0)),
      [3, 2, 1],
    );
    const [a, b] = nets;
    assert.ok(a && b);
    assert.deepEqual([a.side, b.side].sort(), [0, 1]);
    assert.equal(a.seed, b.seed);
    for (const n of nets) n.leave();
    c.stop();
  });

  it('shows an error for a room that does not exist', async () => {
    const c = fakeConnector();
    const states: LobbyState[] = [];
    await new Promise<void>((resolve) => {
      new OnlineLobby(
        (s) => {
          states.push(s);
          if (s.kind === 'error') resolve();
        },
        () => {},
        c,
      ).join('ORE-ZZZZ');
    });
    c.stop();
    const last = states[states.length - 1];
    assert.equal(last?.kind, 'error');
  });
});
