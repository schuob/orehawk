import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CpuPlayer } from '../src/sim/ai';
import { CAPTURE_CREWS, CRAFT, INCOME_PERIOD, INCOME_PER_STRUCTURE, ORDERS, type OrderType, START_ORE, TILE, UNITS, type UnitType, ordersFor } from '../src/sim/config';
import { hashState } from '../src/sim/hash';
import { Terrain, buildMap, terrainAt } from '../src/sim/map';
// (Terrain and terrainAt are also used by the defend tests.)
import { createWorld, hqOf, pickupTarget, step, type World } from '../src/sim/sim';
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

describe('orders', () => {
  function carrying(type: UnitType): World {
    const world = createWorld(1);
    const craft = world.state.crafts[0];
    const id = world.state.nextId++;
    world.state.units.push({
      id, side: 0, type, x: craft.x, y: craft.y, hp: UNITS[type].hp, power: 3000,
      state: 'carried', order: null, homeX: craft.x, homeY: craft.y, wpX: craft.x, wpY: craft.y, cooldown: 0,
    });
    craft.carrying = id;
    return world;
  }
  const give = (world: World, order: OrderType): void => step(world, [{ ...EMPTY_COMMAND, order }, { ...EMPTY_COMMAND }]);

  it('offers Claim only to drone crews and Defend only to combat units', () => {
    assert.deepEqual(ordersFor('drone'), ['hold', 'patrol', 'claim', 'assault']);
    for (const t of ['scout', 'crawler', 'flak'] as const) assert.deepEqual(ordersFor(t), ['hold', 'patrol', 'defend', 'assault']);
  });

  it('refuses Claim for a combat unit and charges nothing', () => {
    const world = carrying('crawler');
    const ore = world.state.ore[0];
    give(world, 'claim');
    assert.equal(world.state.units.at(-1)?.order, null);
    assert.equal(world.state.ore[0], ore);
    give(world, 'defend');
    assert.equal(world.state.units.at(-1)?.order, 'defend');
    assert.equal(world.state.ore[0], ore - ORDERS.defend.cost);
  });

  it('refuses Defend for a drone crew', () => {
    const world = carrying('drone');
    give(world, 'defend');
    assert.equal(world.state.units.at(-1)?.order, null);
    give(world, 'claim');
    assert.equal(world.state.units.at(-1)?.order, 'claim');
  });

  it('never has the computer give a combat unit Claim', () => {
    const world = createWorld(5);
    const a = new CpuPlayer(0, 'normal');
    const b = new CpuPlayer(1, 'easy');
    for (let i = 0; i < 8000; i++) {
      step(world, [a.think(world), b.think(world)]);
      for (const u of world.state.units) if (u.order) assert.ok(ordersFor(u.type).includes(u.order), `${u.type} got ${u.order}`);
    }
  });
});

describe('defend nearest rig', () => {
  function unit(world: World, side: 0 | 1, type: UnitType, x: number, y: number, order: OrderType | null): number {
    const id = world.state.nextId++;
    world.state.units.push({
      id, side, type, x, y, hp: UNITS[type].hp, power: 3000,
      state: 'active', order, homeX: x, homeY: y, wpX: x, wpY: y, cooldown: 0,
    });
    return id;
  }
  const rigs = (world: World) => world.state.structures.filter((s) => s.kind === 'rig');
  const quiet = (world: World): void => {
    world.state.crafts[0].respawn = 1e9;
    world.state.crafts[1].respawn = 1e9;
  };
  const get = (world: World, id: number) => world.state.units.find((u) => u.id === id);

  it('goes to the owned rig nearest its drop point and stays by it', () => {
    const world = createWorld(1);
    quiet(world);
    const hq = hqOf(world.state, 0);
    // Own two rigs: the nearer one to the drop point must be picked.
    const sorted = [...rigs(world)].sort((a, b) => Math.hypot(a.x - hq.x, a.y - hq.y) - Math.hypot(b.x - hq.x, b.y - hq.y));
    const near = sorted[0]!;
    const far = sorted[2]!;
    near.side = 0;
    far.side = 0;
    const id = unit(world, 0, 'crawler', hq.x, hq.y, 'defend');
    run(world, 20 * 60);
    const u = get(world, id)!;
    assert.equal(u.guard, near.id);
    assert.ok(Math.hypot(u.x - near.x, u.y - near.y) <= 1200 + UNITS.crawler.speed, 'by the rig: ' + Math.hypot(u.x - near.x, u.y - near.y));
    run(world, 20 * 20);
    assert.ok(Math.hypot(get(world, id)!.x - near.x, get(world, id)!.y - near.y) <= 1300, 'still by the rig');
  });

  it('chases off an enemy that comes near the rig, then returns', () => {
    const world = createWorld(1);
    quiet(world);
    const rig = rigs(world)[0]!;
    rig.side = 0;
    const id = unit(world, 0, 'scout', rig.x, rig.y, 'defend');
    // An enemy drone crew parked 4.5 tiles from the rig: outside the scout's 4-tile range, inside the guard radius.
    let ex = rig.x + 4500;
    let ey = rig.y;
    for (const [dx, dy] of [[4500, 0], [-4500, 0], [0, 4500], [0, -4500]] as const) {
      if (terrainAt(world.map, rig.x + dx, rig.y + dy) === Terrain.Ground) {
        ex = rig.x + dx;
        ey = rig.y + dy;
        break;
      }
    }
    const enemy = unit(world, 1, 'drone', ex, ey, 'hold');
    let fired = false;
    for (let t = 0; t < 20 * 60 && get(world, enemy); t++) {
      step(world, [{ ...EMPTY_COMMAND }, { ...EMPTY_COMMAND }]);
      if (world.state.shots.some((s) => s.side === 0)) fired = true;
      const e = get(world, enemy);
      if (e && e.hp <= 0) break;
    }
    assert.ok(fired, 'the guard opened fire');
    assert.ok(!get(world, enemy) || get(world, enemy)!.hp <= 0, 'the intruder is destroyed');
    run(world, 20 * 30);
    const u = get(world, id)!;
    assert.ok(Math.hypot(u.x - rig.x, u.y - rig.y) <= 1300, 'back by the rig');
  });

  it('guards the HQ when its side owns no rig, and re-picks when its rig is lost', () => {
    const world = createWorld(1);
    quiet(world);
    const hq = hqOf(world.state, 0);
    const id = unit(world, 0, 'flak', hq.x + 3000, hq.y - 3000, 'defend');
    run(world, 20 * 40);
    let u = get(world, id)!;
    assert.equal(u.guard, hq.id);
    assert.ok(Math.hypot(u.x - hq.x, u.y - hq.y) <= 1300, 'by the HQ');

    const rig = [...rigs(world)].sort((a, b) => Math.hypot(a.x - hq.x, a.y - hq.y) - Math.hypot(b.x - hq.x, b.y - hq.y))[0]!;
    rig.side = 0;
    u.guard = rig.id;
    run(world, 20 * 5);
    rig.side = 1;
    run(world, 2);
    u = get(world, id)!;
    assert.equal(u.guard, hq.id, 'rig lost: back to the HQ');
  });
});

describe('pick up', () => {
  /** A fresh world with the blue craft over its HQ and waiting blue scouts at the given offsets. */
  function setup(offsets: [number, number][]): { world: World; ids: number[] } {
    const world = createWorld(1);
    const hq = hqOf(world.state, 0);
    const craft = world.state.crafts[0];
    craft.x = hq.x;
    craft.y = hq.y;
    const ids = offsets.map(([dx, dy]) => {
      const id = world.state.nextId++;
      const x = hq.x + dx;
      const y = hq.y + dy;
      world.state.units.push({
        id, side: 0, type: 'scout', x, y, hp: UNITS.scout.hp, power: 3000,
        state: 'waiting', order: null, homeX: x, homeY: y, wpX: x, wpY: y, cooldown: 0,
      });
      return id;
    });
    return { world, ids };
  }
  const press = (world: World): void => step(world, [{ ...EMPTY_COMMAND, pickupDrop: true }, { ...EMPTY_COMMAND }]);

  it('grabs a ready unit offset beyond the old 1200 radius', () => {
    const { world, ids } = setup([[1500, 1300]]);
    assert.ok(CRAFT.pickupRadius > 2000);
    assert.equal(pickupTarget(world.state, world.state.crafts[0])?.id, ids[0]);
    press(world);
    assert.equal(world.state.crafts[0].carrying, ids[0]);
    assert.equal(world.state.units.find((u) => u.id === ids[0])?.state, 'carried');
  });

  it('grabs the nearest of two, then the lower id on a tie', () => {
    const near = setup([[2400, 0], [0, 1600]]);
    press(near.world);
    assert.equal(near.world.state.crafts[0].carrying, near.ids[1]);

    const tie = setup([[0, 1800], [1800, 0], [-1800, 0]]);
    assert.equal(pickupTarget(tie.world.state, tie.world.state.crafts[0])?.id, tie.ids[0]);
    press(tie.world);
    assert.equal(tie.world.state.crafts[0].carrying, tie.ids[0]);
  });

  it('does nothing when no unit is in range', () => {
    const { world } = setup([[CRAFT.pickupRadius + 400, 0]]);
    assert.equal(pickupTarget(world.state, world.state.crafts[0]), null);
    press(world);
    assert.equal(world.state.crafts[0].carrying, null);
    assert.equal(world.state.units.every((u) => u.state === 'waiting'), true);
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

describe('repair under fire', () => {
  /** Red craft parked over its own HQ, damaged. */
  function parked(): World {
    const world = createWorld(1);
    const red = world.state.crafts[1];
    const hq = hqOf(world.state, 1);
    red.x = hq.x;
    red.y = hq.y;
    red.hp = 200;
    red.lastHp = 200;
    return world;
  }

  function addFlak(world: World, x: number, y: number): void {
    world.state.units.push({
      id: world.state.nextId++, side: 0, type: 'flak', x, y, hp: UNITS.flak.hp, power: 3000,
      state: 'active', order: 'hold', homeX: x, homeY: y, wpX: x, wpY: y, cooldown: 0,
    });
  }

  it('does not repair a craft over its own HQ while it keeps getting hit', () => {
    const world = parked();
    const red = world.state.crafts[1];
    let low = red.hp;
    for (let t = 1; t <= 200; t++) {
      if (t % 10 === 1) red.hp -= 1;
      step(world, idle());
      assert.ok(red.hp <= low, 'hp must not rise while hits keep landing (tick ' + t + ')');
      low = Math.min(low, red.hp);
    }
    assert.equal(red.hp, 200 - 20);
  });

  it('repairs again after the delay without damage', () => {
    const world = parked();
    const red = world.state.crafts[1];
    red.hp -= 10;
    step(world, idle());
    const hit = red.hp;
    run(world, CRAFT.repairDelay - 2);
    assert.equal(red.hp, hit, 'still paused just before the delay ends');
    run(world, 3);
    assert.ok(red.hp > hit, 'repairing once the delay has passed');
    run(world, 40);
    assert.ok(red.hp >= Math.min(CRAFT.hp, hit + 40 * CRAFT.repair));
  });

  it('lets flak down a craft parked over its own HQ', () => {
    const timeToDown = (flak: number): number => {
      const world = parked();
      const red = world.state.crafts[1];
      red.hp = CRAFT.hp;
      red.lastHp = CRAFT.hp;
      for (let k = 0; k < flak; k++) addFlak(world, red.x - 3 * TILE, red.y + (k * 2 - 1) * TILE);
      for (let t = 1; t <= 1200; t++) {
        red.power = CRAFT.maxPower;
        step(world, idle());
        if (world.state.events.some((e) => e.kind === 'craftDown' && e.side === 1)) return t;
      }
      return -1;
    };
    const one = timeToDown(1);
    const two = timeToDown(2);
    assert.ok(one > 0 && one <= 300, 'one flak downs it within 15 s, took ' + one);
    assert.ok(two > 0 && two <= 160, 'two flak down it within 8 s, took ' + two);
  });
});

describe('bullets and a craft over its HQ', () => {
  /** Red jet parked over its own HQ, blue jet four tiles west, aiming at it. */
  function standoff(): World {
    const world = createWorld(1);
    const [blue, red] = world.state.crafts;
    const hq = hqOf(world.state, 1);
    red.x = hq.x;
    red.y = hq.y;
    blue.x = red.x - 4 * TILE;
    blue.y = red.y;
    return world;
  }

  function fire(world: World): void {
    const [blue, red] = world.state.crafts;
    blue.power = CRAFT.maxPower;
    red.power = CRAFT.maxPower;
    step(world, [{ ...EMPTY_COMMAND, fire: true, aimX: red.x - blue.x, aimY: red.y - blue.y }, { ...EMPTY_COMMAND }]);
  }

  it('hits the parked jet instead of the HQ under it', () => {
    const world = standoff();
    const red = world.state.crafts[1];
    const hq = hqOf(world.state, 1);
    for (let t = 0; t < 30; t++) fire(world);
    assert.ok(red.hp < CRAFT.hp, 'the jet takes the hits');
    assert.equal(hq.hp, hqOf(createWorld(1).state, 1).hp, 'the HQ under it is untouched');
  });

  it('lets sustained player fire down a jet parked over its HQ', () => {
    const world = standoff();
    let downAt = -1;
    for (let t = 1; t <= 600 && downAt < 0; t++) {
      fire(world);
      if (world.state.events.some((e) => e.kind === 'craftDown' && e.side === 1)) downAt = t;
    }
    assert.ok(downAt > 0 && downAt <= 400, 'downed within 20 s, took ' + downAt);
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
