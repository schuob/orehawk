import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CpuPlayer } from '../src/sim/ai';
import { CAPTURE_CREWS, CRAFT, INCOME_PERIOD, INCOME_PER_STRUCTURE, ORDERS, START_ORE, TILE, UNITS } from '../src/sim/config';
import { hashState } from '../src/sim/hash';
import { Terrain, buildMap, terrainAt } from '../src/sim/map';
import { createWorld, hqOf, step, type World } from '../src/sim/sim';
import { type Command, EMPTY_COMMAND } from '../src/sim/types';

const idle = (): [Command, Command] => [{ ...EMPTY_COMMAND }, { ...EMPTY_COMMAND }];

function run(world: World, ticks: number, blue: Partial<Command> = {}): void {
  for (let i = 0; i < ticks; i++) step(world, [{ ...EMPTY_COMMAND, ...blue }, { ...EMPTY_COMMAND }]);
}

describe('map', () => {
  it('is point-symmetric and has clear ground at bases', () => {
    const map = buildMap();
    for (let i = 0; i < map.tiles.length; i++) {
      assert.equal(map.tiles[i], map.tiles[map.tiles.length - 1 - i]);
    }
    for (const [x, y] of [...map.hq, ...map.rigs]) {
      assert.equal(terrainAt(map, x * TILE + 500, y * TILE + 500), Terrain.Ground);
    }
    assert.equal(map.rigs.length, 6);
  });
});

describe('economy', () => {
  it('pays each owned structure on the income tick', () => {
    const world = createWorld(1);
    run(world, INCOME_PERIOD);
    assert.equal(world.state.ore[0], START_ORE + INCOME_PER_STRUCTURE);
  });

  it('refuses purchases without enough ore', () => {
    const world = createWorld(1);
    world.state.ore[0] = 100;
    step(world, [{ ...EMPTY_COMMAND, buy: 'crawler' }, { ...EMPTY_COMMAND }]);
    assert.equal(world.state.jobs.length, 0);
    assert.equal(world.state.events.some((e) => e.kind === 'noFunds'), true);
  });
});

describe('buy, carry and drop', () => {
  it('builds a unit, lets the craft pick it up, set an order and drop it', () => {
    const world = createWorld(1);
    step(world, [{ ...EMPTY_COMMAND, buy: 'scout' }, { ...EMPTY_COMMAND }]);
    assert.equal(world.state.ore[0], START_ORE - UNITS.scout.cost);
    run(world, UNITS.scout.buildTicks);
    const unit = world.state.units.find((u) => u.side === 0);
    assert.equal(unit?.state, 'waiting');

    step(world, [{ ...EMPTY_COMMAND, pickupDrop: true }, { ...EMPTY_COMMAND }]);
    assert.equal(world.state.crafts[0].carrying, unit?.id);

    const before = world.state.ore[0];
    step(world, [{ ...EMPTY_COMMAND, order: 'patrol' }, { ...EMPTY_COMMAND }]);
    assert.equal(world.state.ore[0], before - ORDERS.patrol.cost);

    run(world, 8, { mx: 1 });
    step(world, [{ ...EMPTY_COMMAND, pickupDrop: true }, { ...EMPTY_COMMAND }]);
    assert.equal(world.state.crafts[0].carrying, null);
    const dropped = world.state.units.find((u) => u.id === unit?.id);
    assert.equal(dropped?.state, 'active');
    assert.equal(dropped?.order, 'patrol');
  });
});

describe('rig capture', () => {
  it('needs four drone crews to take a rig', () => {
    const world = createWorld(1);
    const rig = world.state.structures.find((s) => s.kind === 'rig');
    if (!rig) throw new Error('no rig');
    for (let i = 0; i < CAPTURE_CREWS; i++) {
      world.state.units.push({
        id: world.state.nextId++, side: 0, type: 'drone', x: rig.x + 2000, y: rig.y, hp: UNITS.drone.hp, power: 3000,
        state: 'active', order: 'claim', homeX: rig.x, homeY: rig.y, wpX: rig.x, wpY: rig.y, cooldown: 0,
      });
    }
    let captured = false;
    for (let t = 0; t < 400 && !captured; t++) {
      step(world, idle());
      captured = rig.side === 0;
    }
    assert.equal(captured, true);
    assert.equal(world.state.units.filter((u) => u.type === 'drone').length, 0);
  });
});

describe('craft power', () => {
  it('drains, destroys the craft at zero and respawns it at HQ', () => {
    const world = createWorld(1);
    const craft = world.state.crafts[0];
    craft.x += 10 * TILE;
    craft.power = 5;
    run(world, 3);
    assert.ok(craft.respawn > 0);
    run(world, CRAFT.respawnTicks);
    const hq = hqOf(world.state, 0);
    assert.equal(craft.respawn, 0);
    assert.deepEqual([craft.x, craft.y], [hq.x, hq.y]);
    assert.ok(craft.power < CRAFT.maxPower);
  });

  it('recharges while hovering over an owned base', () => {
    const world = createWorld(1);
    world.state.crafts[0].power = 1000;
    run(world, 10);
    assert.ok(world.state.crafts[0].power > 1000);
  });
});

describe('anti-air', () => {
  function openSkyWorld(): World {
    const world = createWorld(1);
    const [blue, red] = world.state.crafts;
    blue.x = 30 * TILE + 500;
    blue.y = 24 * TILE + 500;
    red.x = blue.x + 4 * TILE;
    red.y = blue.y + 1500;
    return world;
  }

  it('lets a flak rover down a hovering enemy craft within 15 seconds', () => {
    const world = openSkyWorld();
    const red = world.state.crafts[1];
    world.state.units.push({
      id: world.state.nextId++, side: 0, type: 'flak', x: red.x - 3 * TILE, y: red.y, hp: UNITS.flak.hp, power: 3000,
      state: 'active', order: 'hold', homeX: red.x - 3 * TILE, homeY: red.y, wpX: red.x - 3 * TILE, wpY: red.y, cooldown: 0,
    });
    let downAt = -1;
    let shots = 0;
    for (let t = 1; t <= 300 && downAt < 0; t++) {
      step(world, idle());
      shots += world.state.shots.length;
      if (world.state.events.some((e) => e.kind === 'craftDown' && e.side === 1)) downAt = t;
    }
    assert.ok(downAt > 0, 'flak should down the craft within 300 ticks');
    assert.ok(shots >= Math.ceil(CRAFT.hp / UNITS.flak.damage));
  });

  it('fires along an aim vector and hits a craft off the eight facing directions', () => {
    const aimed = openSkyWorld();
    const [blue, red] = aimed.state.crafts;
    for (let t = 0; t < 20; t++) {
      step(aimed, [{ ...EMPTY_COMMAND, fire: true, aimX: red.x - blue.x, aimY: red.y - blue.y }, { ...EMPTY_COMMAND }]);
    }
    assert.ok(red.hp < CRAFT.hp, 'aimed bullets should hit');

    const facing = openSkyWorld();
    run(facing, 20, { fire: true });
    assert.equal(facing.state.crafts[1].hp, CRAFT.hp, 'shots along facing miss the offset craft');
  });
});

describe('determinism', () => {
  function simulate(seed: number): string {
    const world = createWorld(seed);
    const a = new CpuPlayer(0, 'normal');
    const b = new CpuPlayer(1, 'normal');
    for (let i = 0; i < 4000; i++) step(world, [a.think(world), b.think(world)]);
    return hashState(world.state);
  }

  it('produces identical state from the same seed and commands', () => {
    assert.equal(simulate(42), simulate(42));
  });

  it('lets two computer players make progress', () => {
    const world = createWorld(7);
    const a = new CpuPlayer(0, 'normal');
    const b = new CpuPlayer(1, 'normal');
    for (let i = 0; i < 6000; i++) step(world, [a.think(world), b.think(world)]);
    const owned = world.state.structures.filter((s) => s.kind === 'rig' && s.side !== null).length;
    assert.ok(owned > 0);
  });
});
