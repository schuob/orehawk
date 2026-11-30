import * as THREE from 'three';
import type { UnitType } from '../../sim/config';
import { pixelMesh } from './pixel-pass';
import { V, Vox, voxBuild } from './vox';

export interface UnitDesign {
  body: Vox;
  top?: Vox;
  /** turret pivot in model space (voxel units) */
  topAt?: [number, number, number];
  hover: number;
}

/** Round-ish wheel: 3x3 disc (corners cut) of rubber, hub on the outer face. */
function wheel(v: Vox, cx: number, z0: number, z1: number, outer: number): void {
  v.box(cx - 1, 0, z0, cx + 1, 2, z1, 'rubber');
  v.del(cx - 1, 0, z0).del(cx + 1, 0, z0).del(cx - 1, 2, z0).del(cx + 1, 2, z0);
  v.del(cx - 1, 0, z1).del(cx + 1, 0, z1).del(cx - 1, 2, z1).del(cx + 1, 2, z1);
  v.set(cx, 1, outer, 'steel');
}
function wheelM(v: Vox, cx: number, z0: number, z1: number): void {
  wheel(v, cx, z0, z1, z1);
  wheel(v, cx, -1 - z0, -1 - z1, -1 - z1);
}

/** Drone crew: tiny quad-rotor mining drone, drill underneath, backpack beacon. */
function drone(): UnitDesign {
  const b = new Vox();
  // core pod
  b.box(-2, 0, -1, 1, 1, 0, 'steel');
  b.box(-1, 0, -2, 0, 1, 1, 'steel');
  b.box(-2, 2, -1, 1, 2, 0, 'T1');
  b.box(-1, 2, -2, 0, 2, 1, 'T1');
  b.box(0, 2, -1, 0, 2, 0, 'T2');
  b.box(2, 1, -1, 2, 1, 0, 'glass'); // sensor eye
  b.box(2, 0, -1, 2, 0, 0, 'steelD');
  // backpack + beacon
  b.box(-3, 0, -1, -3, 2, 0, 'hullD');
  b.set(-3, 3, -1, 'lamp');
  // rotor rings on diagonal arms
  for (const [rx, rz] of [
    [2, 2],
    [-3, 2],
  ] as const) {
    b.boxM(rx - 1, 2, rz - 1, rx + 1, 2, rz + 1, 'steelD');
    b.delM(rx, 2, rz);
    b.setM(rx, 1, rz, 'hull'); // hub
  }
  b.boxM(1, 1, 1, 1, 1, 1, 'steelD');
  b.boxM(-2, 1, 1, -2, 1, 1, 'steelD');
  // forward mining drill (reads from the top-down camera) + belly clamp
  b.box(3, -1, -1, 3, 0, 0, 'haz');
  b.box(4, -1, -1, 4, -1, 0, 'haz');
  b.set(4, 0, -1, 'haz');
  b.set(5, -1, -1, 'steel');
  b.box(-1, -1, -1, 0, -1, 0, 'steelD');
  return { body: b, hover: 0.42 };
}

/** Scout rover: low dune buggy, big exposed wheels, roll cage, twin MG, whip antenna. */
function scout(): UnitDesign {
  const b = new Vox();
  wheelM(b, 3, 3, 4);
  wheelM(b, -3, 3, 4);
  b.boxM(-5, 1, 0, 5, 1, 2, 'steelD'); // chassis
  // hood / nose
  b.boxM(2, 2, 0, 5, 2, 2, 'T1');
  b.boxM(3, 3, 0, 4, 3, 1, 'T1');
  b.boxM(5, 3, 0, 5, 3, 0, 'T2');
  b.boxM(6, 1, 0, 6, 1, 2, 'steel'); // bumper
  b.setM(6, 2, 2, 'lamp');
  // front fenders
  b.boxM(2, 3, 2, 4, 3, 3, 'T0');
  // cockpit floor + driver
  b.boxM(-2, 2, 0, 1, 2, 2, 'steelD');
  b.box(-1, 3, -1, -1, 3, 0, 'T0');
  b.box(-1, 4, -1, -1, 4, 0, 'hull');
  b.box(0, 4, -1, 0, 4, 0, 'glass');
  // roll cage
  for (const x of [1, -2]) b.boxM(x, 3, 2, x, 4, 2, 'steel');
  b.boxM(-2, 5, 2, 1, 5, 2, 'hull');
  b.boxM(1, 5, 0, 1, 5, 2, 'hull');
  b.boxM(-2, 5, 0, -2, 5, 2, 'hull');
  // twin MG on the cage
  b.boxM(2, 5, 0, 3, 5, 0, 'steelD');
  // engine + exhausts
  b.boxM(-5, 2, 0, -3, 3, 1, 'steelD');
  b.boxM(-4, 4, 0, -3, 4, 0, 'steel');
  b.boxM(-6, 3, 1, -6, 3, 1, 'rubber');
  b.boxM(-5, 2, 2, -3, 2, 2, 'T0');
  // whip antenna with team-colour tip light
  b.box(-4, 3, -3, -4, 9, -3, 'steel');
  b.set(-4, 10, -3, 'tip');
  return { body: b, hover: 0 };
}

/** Crawler: wide tracked tank, armoured hull, big turret, long barrel with muzzle brake. */
function crawler(): UnitDesign {
  const b = new Vox();
  // treads z 4..6 (+mirror), x -8..7
  for (let x = -8; x <= 7; x++)
    for (let y = 0; y <= 3; y++)
      for (let z = 4; z <= 6; z++) {
        if ((x === -8 || x === 7) && (y === 0 || y === 3)) continue;
        b.setM(x, y, z, (x + y) % 2 ? 'treadA' : 'treadB');
      }
  for (const x of [-6, -3, 0, 3, 6]) b.setM(x, 1, 6, 'steel'); // road wheels
  // lower hull between treads
  b.boxM(-7, 1, 0, 6, 3, 3, 'steelD');
  // upper deck / fenders
  b.boxM(-8, 4, 0, 4, 4, 6, 'hull');
  b.boxM(5, 3, 0, 6, 3, 3, 'hull'); // glacis step
  b.boxM(7, 2, 0, 7, 2, 2, 'hullD');
  b.boxM(5, 4, 4, 6, 4, 6, 'hullD'); // front mudguards
  // team stripes along both fender edges + chevrons
  b.boxM(-8, 4, 6, 4, 4, 6, 'T1');
  b.boxM(-8, 4, 5, -7, 4, 5, 'T1');
  b.setM(5, 3, 2, 'haz').setM(6, 3, 1, 'haz');
  b.setM(6, 3, 3, 'lamp');
  // engine deck with grille + exhausts
  b.boxM(-8, 5, 0, -5, 5, 3, 'steel');
  for (let x = -8; x <= -5; x += 2) b.boxM(x, 5, 0, x, 5, 2, 'steelD');
  b.boxM(-7, 5, 5, -6, 6, 5, 'steelD');
  // stowage crates on fenders
  b.boxM(-3, 5, 4, -1, 5, 5, 'hullD');
  b.boxM(1, 5, 5, 3, 5, 5, 'steelD');

  const t = new Vox();
  // turret body (pivot at deck centre)
  t.boxM(-4, 0, 0, 2, 2, 3, 'hull');
  t.delM(-4, 2, 3).delM(2, 2, 3);
  t.boxM(3, 0, 0, 3, 1, 2, 'hullD'); // mantlet
  t.boxM(-3, 3, 0, 1, 3, 2, 'T1');
  t.boxM(-3, 3, 0, -2, 3, 0, 'T2');
  t.box(-1, 3, -3, 0, 4, -3, 'steelD'); // commander hatch
  t.set(0, 4, -3, 'glass');
  // long barrel + muzzle brake
  t.boxM(4, 1, 0, 11, 1, 0, 'steelD');
  t.boxM(4, 2, 0, 6, 2, 0, 'steel'); // sleeve
  t.boxM(12, 0, 0, 13, 2, 1, 'rubber');
  t.boxM(12, 1, 0, 13, 1, 0, 'steelD');
  // antenna
  t.box(-4, 3, 2, -4, 7, 2, 'steel');
  t.set(-4, 8, 2, 'tip');
  return { body: b, top: t, topAt: [-1, 5, 0], hover: 0 };
}

/** Flak rover: 6-wheel truck, team cab, stabiliser jacks, tall twin-barrel AA mount, radar dish. */
function flak(): UnitDesign {
  const b = new Vox();
  for (const x of [4, -2, -5]) wheelM(b, x, 3, 4);
  b.boxM(-7, 1, 0, 7, 1, 2, 'steelD'); // frame
  // cab
  b.boxM(3, 2, 0, 7, 4, 2, 'T1');
  b.boxM(3, 4, 2, 7, 4, 2, 'T0');
  b.boxM(4, 5, 0, 6, 5, 2, 'hull');
  b.boxM(7, 4, 0, 7, 4, 1, 'glass');
  b.boxM(6, 5, 0, 6, 5, 1, 'T2');
  b.boxM(8, 1, 0, 8, 1, 2, 'steel');
  b.setM(8, 2, 2, 'lamp');
  b.boxM(3, 2, 3, 6, 3, 3, 'T0'); // fenders/doors
  // flatbed
  b.boxM(-7, 2, 0, 2, 2, 3, 'steel');
  b.boxM(-7, 3, 3, 2, 3, 3, 'hullD');
  b.boxM(-7, 3, 3, -6, 3, 3, 'T1');
  // stabiliser jacks (deployed)
  for (const x of [1, -7]) {
    b.boxM(x, 2, 4, x, 2, 5, 'haz');
    b.boxM(x, 0, 5, x, 1, 5, 'steelD');
  }
  // radar dish on a mast, facing up/back
  b.box(-6, 3, -2, -6, 6, -2, 'steel');
  b.box(-7, 7, -3, -5, 7, -1, 'hull');
  b.box(-8, 8, -3, -8, 8, -1, 'hull');
  b.box(-6, 8, -4, -6, 8, -4, 'hull');
  b.box(-6, 8, 0, -6, 8, 0, 'hull');
  b.set(-6, 8, -2, 'lamp');

  const t = new Vox();
  t.boxM(-2, 0, 0, 1, 0, 2, 'steelD'); // ring
  t.boxM(-2, 1, 0, 1, 2, 1, 'T1'); // housing
  t.boxM(-1, 3, 0, 0, 3, 0, 'T2');
  t.boxM(-2, 1, 2, 0, 3, 2, 'T1'); // side cheeks / cradles
  t.boxM(-2, 3, 2, 0, 3, 2, 'T2');
  t.boxM(-1, 1, 3, 0, 2, 3, 'T0'); // ammo drums
  // twin barrels climbing at 45°
  for (let i = 0; i <= 6; i++) {
    t.setM(1 + i, 3 + i, 2, 'steel');
    t.setM(i, 3 + i, 2, i < 3 ? 'hull' : 'steel');
  }
  t.setM(7, 10, 2, 'steelD');
  t.setM(8, 10, 2, 'steelD');
  t.setM(8, 11, 2, 'rubber');
  return { body: b, top: t, topAt: [-2, 3, 0], hover: 0 };
}

export function designs(): Record<UnitType, UnitDesign> {
  return { drone: drone(), scout: scout(), crawler: crawler(), flak: flak() };
}

/**
 * Game-ready unit geometries (model space, before US). Bodies are shifted so the turret pivot sits on the
 * instance origin, so game-view can keep rotating `top` instances about (x, z) with no extra offset.
 * Drop-in for models.ts unitGeometries(): same { body, top } shape.
 */
export interface VoxUnitGeos {
  body: Record<UnitType, THREE.BufferGeometry>;
  top: { crawler: THREE.BufferGeometry; flak: THREE.BufferGeometry };
  /** Turret pivot height, model space (multiply by the unit scale). */
  topY: Record<UnitType, number>;
  hover: Record<UnitType, number>;
}

export function voxUnitGeometries(): VoxUnitGeos {
  const d = designs();
  const body = {} as Record<UnitType, THREE.BufferGeometry>;
  const topY = { drone: 0, scout: 0, crawler: 0, flak: 0 } as Record<UnitType, number>;
  const hover = { drone: 0, scout: 0, crawler: 0, flak: 0 } as Record<UnitType, number>;
  const top = {} as { crawler: THREE.BufferGeometry; flak: THREE.BufferGeometry };
  for (const k of ['drone', 'scout', 'crawler', 'flak'] as UnitType[]) {
    const u = d[k];
    const off: [number, number, number] = u.topAt ? [-u.topAt[0], 0, -u.topAt[2]] : [0, 0, 0];
    body[k] = voxBuild(u.body, { offset: off });
    hover[k] = u.hover;
    if (u.top && u.topAt && (k === 'crawler' || k === 'flak')) {
      top[k] = voxBuild(u.top);
      topY[k] = u.topAt[1] * V;
    }
  }
  return { body, top, topY, hover };
}

/** A single (non-instanced) unit, e.g. for the craft's carry slot or the buy icons. Scale by US yourself. */
export function voxUnitModel(geos: VoxUnitGeos, type: UnitType, mat: THREE.Material): THREE.Group {
  const g = new THREE.Group();
  g.add(pixelMesh(geos.body[type], mat));
  if (type === 'crawler' || type === 'flak') {
    const t = pixelMesh(geos.top[type], mat);
    t.position.y = geos.topY[type];
    t.name = 'top';
    g.add(t);
  }
  return g;
}
