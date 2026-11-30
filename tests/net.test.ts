import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CpuController, FixedLoop } from '../src/client/game/loop';
import { CpuPlayer } from '../src/sim/ai';
import { ORDER_TYPES, START_ORE, UNIT_TYPES } from '../src/sim/config';
import { hashState } from '../src/sim/hash';
import { createWorld, step } from '../src/sim/sim';
import { type Command, EMPTY_COMMAND, type Side } from '../src/sim/types';
import { Handshake, type HandshakeError, type MatchStart } from '../src/net/handshake';
import { Lockstep, TICK_MS } from '../src/net/lockstep';
import { AIM_LIMIT, EMPTY_WIRE, decodeCommand, encodeCommand, makeRoomCode, normaliseRoomCode, parseMsg, roomFromHash } from '../src/net/protocol';
import { FakeNet, type FakeNetOpts } from '../src/net/transport';

/** The sim's view of a command: what actually changes the game. */
function canon(c: Command): Command {
  const out: Command = { ...EMPTY_COMMAND, mx: Math.sign(c.mx), my: Math.sign(c.my), toggleMode: c.toggleMode, fire: c.fire, pickupDrop: c.pickupDrop, buy: c.buy, order: c.order };
  const ax = Math.max(-AIM_LIMIT, Math.min(AIM_LIMIT, Math.trunc(c.aimX ?? 0)));
  const ay = Math.max(-AIM_LIMIT, Math.min(AIM_LIMIT, Math.trunc(c.aimY ?? 0)));
  if (ax !== 0 || ay !== 0) {
    out.aimX = ax;
    out.aimY = ay;
  }
  return out;
}

describe('input encoding', () => {
  it('round-trips every command shape', () => {
    let n = 0;
    for (const mx of [-1, 0, 1, 5, -0.5])
      for (const my of [-1, 0, 1])
        for (const flags of [0, 1, 2, 4, 7])
          for (const buy of [null, ...UNIT_TYPES])
            for (const order of [null, ...ORDER_TYPES])
              for (const aim of [undefined, [120, -45], [3e6, -3e6], [0.7, 2.9]] as const) {
                const c: Command = { mx, my, toggleMode: (flags & 1) !== 0, fire: (flags & 2) !== 0, pickupDrop: (flags & 4) !== 0, buy, order };
                if (aim) {
                  c.aimX = aim[0];
                  c.aimY = aim[1];
                }
                const w = encodeCommand(c);
                assert.deepEqual(decodeCommand(JSON.parse(JSON.stringify(w))), canon(c));
                n++;
              }
    assert.ok(n > 1000);
    assert.equal(typeof EMPTY_WIRE, 'number');
    assert.deepEqual(decodeCommand(EMPTY_WIRE), EMPTY_COMMAND);
  });

  it('rejects anything that is not a valid input', () => {
    for (const bad of [-1, 8192, 1.5, NaN, Infinity, '5', null, {}, [], [5], [5, 1], [5, 1, 2, 3], [5, 1.5, 0], [5, AIM_LIMIT + 1, 0], [3, 0, 0], [5 | (3 << 0), 1, 1], 3, 12, 5 | (5 << 7), 5 | (6 << 10), [4096 * 2, 1, 1]]) {
      assert.equal(decodeCommand(bad), null, 'accepted ' + JSON.stringify(bad));
    }
  });

  it('checks messages from the network', () => {
    assert.deepEqual(parseMsg('{"t":"i","a":3,"s":4,"c":[5,[37,10,-10]]}'), { t: 'i', a: 3, s: 4, c: [5, [37, 10, -10]] });
    assert.deepEqual(parseMsg({ t: 'h', k: 20, h: '0f42d42b' }), { t: 'h', k: 20, h: '0f42d42b' });
    for (const bad of ['', 'nope', '[]', '{"t":"x"}', '{"t":"i","a":-1,"s":1,"c":[]}', '{"t":"i","a":0,"s":0,"c":[]}', '{"t":"i","a":0,"s":1,"c":[99999]}', '{"t":"i","a":0,"s":1,"c":5}', '{"t":"h","k":20,"h":"zz"}', '{"t":"start","seed":1,"delay":0}', '{"t":"hello","v":1,"role":"host"}', '{"t":"hello","v":"x","role":"boss"}', 'x'.repeat(9000)]) {
      assert.equal(parseMsg(bad), null, 'accepted ' + bad.slice(0, 60));
    }
    const big = { t: 'i', a: 0, s: 1, c: new Array(65).fill(5) };
    assert.equal(parseMsg(JSON.stringify(big)), null);
  });

  it('makes and reads room codes', () => {
    for (let i = 0; i < 200; i++) {
      const code = makeRoomCode();
      assert.match(code, /^ORE-[2-9A-HJKMNP-Z]{4}$/);
      assert.equal(normaliseRoomCode(code.toLowerCase()), code);
      assert.equal(roomFromHash('#room=' + code), code);
    }
    assert.equal(normaliseRoomCode('7k2q'), 'ORE-7K2Q');
    assert.equal(normaliseRoomCode('ORE-7K2O'), null);
    assert.equal(normaliseRoomCode('ORE-7K2'), null);
    assert.equal(roomFromHash('#foo'), null);
    assert.equal(roomFromHash('#room=ORE-7K2Q&x=1'), 'ORE-7K2Q');
  });
});

interface Client {
  ls: Lockstep;
  cpu: CpuPlayer;
}

/** Two lockstep clients on one fake network, each driven by a computer player for its side. */
function match(net: FakeNetOpts, seed = 77): { a: Client; b: Client; net: FakeNet } {
  const fake = new FakeNet(net);
  const [ta, tb] = fake.pair();
  const mk = (side: Side, t: typeof ta): Client => ({ ls: new Lockstep(createWorld(seed), side, t, { seed }), cpu: new CpuPlayer(side, 'normal') });
  return { a: mk(0, ta), b: mk(1, tb), net: fake };
}

/** Runs both clients in 16 ms frames (B's clock a little fast) until both reach `ticks`. */
function run(m: { a: Client; b: Client; net: FakeNet }, ticks: number, maxMs = ticks * TICK_MS * 4, each?: (ms: number) => void): void {
  let ms = 0;
  while ((m.a.ls.tick < ticks || m.b.ls.tick < ticks) && ms < maxMs) {
    ms += 16;
    m.net.advance(16);
    for (const [c, dt] of [
      [m.a, 16],
      [m.b, 17],
    ] as const) {
      if (c.ls.tick < ticks) c.ls.advance(dt, (w) => c.cpu.think(w));
    }
    each?.(ms);
    if (!m.a.ls.running && !m.b.ls.running) break;
  }
}

describe('lockstep', () => {
  it('keeps two clients identical over a laggy, lossy network', () => {
    const m = match({ latency: 60, jitter: 80, drop: 0.1, ordered: false, seed: 9 });
    run(m, 3000);
    assert.equal(m.a.ls.status, 'running');
    assert.equal(m.b.ls.status, 'running');
    assert.ok(m.a.ls.tick >= 3000 && m.b.ls.tick >= 3000, `ticks ${m.a.ls.tick} ${m.b.ls.tick}`);
    assert.ok(m.net.dropped > 0, 'the network dropped some messages');
    const n = 3000;
    assert.deepEqual(m.a.ls.log.slice(0, n), m.b.ls.log.slice(0, n));
    // Replaying the shared log from tick 0 rebuilds the same game.
    const w = createWorld(77);
    for (const [x, y] of m.a.ls.log.slice(0, n)) step(w, [decodeCommand(x)!, decodeCommand(y)!]);
    const ra = createWorld(77);
    for (const [x, y] of m.b.ls.log.slice(0, n)) step(ra, [decodeCommand(x)!, decodeCommand(y)!]);
    assert.equal(hashState(w.state), hashState(ra.state));
    // Both players' inputs were applied: each side bought units and spent ore.
    for (const side of [0, 1] as const) {
      assert.ok(m.a.ls.log.some((p) => decodeCommand(p[side])?.buy), 'side ' + side + ' bought something');
      assert.ok(w.state.units.some((u) => u.side === side) || w.state.structures.some((s) => s.kind === 'rig' && s.side === side), 'side ' + side + ' has units or rigs');
    }
    assert.notEqual(w.state.ore[0], START_ORE);
    assert.notEqual(w.state.ore[1], START_ORE);
  });

  it('matches a plain local game fed the same commands', () => {
    const m = match({ latency: 30, jitter: 20 }, 5);
    run(m, 1200);
    const w = createWorld(5);
    for (const [x, y] of m.a.ls.log.slice(0, 1200)) step(w, [decodeCommand(x)!, decodeCommand(y)!]);
    const live = m.a.ls.tick === 1200 ? m.a.ls.world : m.b.ls.world;
    assert.equal(live.state.tick, 1200);
    assert.equal(hashState(w.state), hashState(live.state));
  });

  it('waits for late inputs instead of guessing', () => {
    const m = match({ latency: 1000 });
    run(m, 200, 600);
    // A one-second delay each way: neither side can get far past the input delay.
    assert.ok(m.a.ls.tick <= 3 + 1 && m.b.ls.tick <= 3 + 1, `ticks ${m.a.ls.tick} ${m.b.ls.tick}`);
    assert.ok(m.a.ls.waitingMs > 300);
  });

  it('stops both sides with out-of-sync when the states differ', () => {
    const m = match({ latency: 40, jitter: 30 });
    let tampered = false;
    run(m, 600, 600 * TICK_MS * 4, () => {
      if (!tampered && m.b.ls.tick >= 100) {
        m.b.ls.world.state.ore[1] += 1;
        tampered = true;
      }
    });
    run(m, 600);
    assert.equal(m.a.ls.status, 'desync');
    assert.equal(m.b.ls.status, 'desync');
    assert.ok(m.a.ls.desyncTick > 100 && m.a.ls.desyncTick <= 140, 'caught at ' + m.a.ls.desyncTick);
    const log = m.a.ls.exportLog();
    assert.equal(log.desyncTick, m.a.ls.desyncTick);
    assert.equal(log.inputs.length, m.a.ls.tick);
    assert.notEqual(log.myHashes[log.desyncTick], log.theirHashes[log.desyncTick]);
  });

  it('stops on bad data and on goodbye', () => {
    const m = match({});
    m.a.ls.receive('{"t":"i","a":0,"s":4,"c":[99999]}');
    assert.equal(m.a.ls.status, 'error');
    m.b.ls.receive('{"t":"bye"}');
    assert.equal(m.b.ls.status, 'left');
  });
});

describe('handshake', () => {
  function shake(hostVersion: string, guestVersion: string): { host: MatchStart | HandshakeError | null; guest: MatchStart | HandshakeError | null } {
    const net = new FakeNet({ latency: 20 });
    const [th, tg] = net.pair();
    const out: { host: MatchStart | HandshakeError | null; guest: MatchStart | HandshakeError | null } = { host: null, guest: null };
    const host = new Handshake(th, 'host', { onStart: (s) => (out.host = s), onError: (k) => (out.host = k) }, { seed: 1234, version: hostVersion });
    const guest = new Handshake(tg, 'guest', { onStart: (s) => (out.guest = s), onError: (k) => (out.guest = k) }, { version: guestVersion });
    host.begin();
    guest.begin();
    for (let i = 0; i < 20; i++) net.advance(10);
    return out;
  }

  it('gives the host blue and the guest red with the same seed', () => {
    const r = shake('v1', 'v1');
    assert.deepEqual(r.host, { seed: 1234, side: 0, delay: 3 });
    assert.deepEqual(r.guest, { seed: 1234, side: 1, delay: 3 });
  });

  it('refuses to play across different builds', () => {
    const r = shake('v1', 'v2');
    assert.equal(r.host, 'version');
    assert.equal(r.guest, 'version');
  });

  it('tells a third player the room is full', () => {
    const net = new FakeNet({});
    const [th, tg] = net.pair();
    let got: HandshakeError | null = null;
    new Handshake(tg, 'guest', { onStart: () => {}, onError: (k) => (got = k) }).begin();
    th.send('{"t":"full"}');
    net.advance(1);
    assert.equal(got, 'full');
  });
});

describe('vs computer', () => {
  // Recorded on origin/main before online play was added: the local game loop must
  // still produce exactly these states.
  const GOLDEN: Record<string, string> = { cpu42: 'e2a958a4', mixed7: '1a7f3024' };

  it('plays CPU vs CPU exactly as before', () => {
    const world = createWorld(42);
    const loop = new FixedLoop(world, [new CpuController(0, 'normal'), new CpuController(1, 'normal')], () => {});
    for (let i = 0; i < 4000; i++) loop.tickOnce();
    assert.equal(hashState(world.state), GOLDEN.cpu42);
  });

  it('plays a scripted player vs the computer exactly as before', () => {
    const world = createWorld(7);
    let t = 0;
    const human = {
      next: (): Command => {
        t++;
        const c: Command = { ...EMPTY_COMMAND, mx: t % 300 < 150 ? 1 : -1, my: t % 200 < 90 ? -1 : 1 };
        if (t % 9 === 0) {
          c.fire = true;
          c.aimX = 1500 - (t % 3000);
          c.aimY = (t % 700) - 350;
        }
        if (t % 400 === 1) c.buy = 'drone';
        if (t % 400 === 150) c.pickupDrop = true;
        if (t % 400 === 151) c.order = 'claim';
        if (t % 400 === 200) c.pickupDrop = true;
        return c;
      },
    };
    const loop = new FixedLoop(world, [human, new CpuController(1, 'easy')], () => {});
    loop.advance(TICK_MS * 10);
    for (let i = 0; i < 3000; i++) loop.tickOnce();
    assert.equal(hashState(world.state), GOLDEN.mixed7);
  });
});
