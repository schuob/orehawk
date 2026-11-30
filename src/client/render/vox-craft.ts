import * as THREE from 'three';
import { UNIT_TYPES, type UnitType } from '../../sim/config';
import { LAYER, pixelMesh } from './pixel-pass';
import { type SideIx, V, Vox, voxBuild, voxTeamMaterial } from './vox';

/** World size of one voxel (units are V in model space, scaled by the game's US = 1.45). */
export const VW = V * 1.45;

/**
 * Orehawk craft, jet mode: swept-wing VTOL. 31 voxels long (2.9 world), 32 wide (3.0 world):
 * about 1.6x the crawler's footprint, the biggest thing that moves.
 * Off-white fuselage, team-colour wings and fins (more team colour than units: it is the player's avatar).
 * Origin: centre of mass, so the existing bank/yaw/bob code works unchanged.
 */
export function jetVox(): Vox {
  const v = new Vox();
  // fuselage (z -2..1)
  v.boxM(-11, 0, 0, 11, 2, 1, 'hull');
  v.boxM(-11, 0, 0, 11, 0, 1, 'hullD');
  v.boxM(12, 0, 0, 14, 2, 0, 'hull');
  v.boxM(12, 0, 1, 13, 1, 1, 'hull');
  v.boxM(15, 0, 0, 15, 1, 0, 'hull');
  v.boxM(16, 1, 0, 17, 1, 0, 'steel'); // nose probe
  v.boxM(-8, 3, 0, 5, 3, 0, 'hull'); // spine
  v.boxM(-8, 3, 0, -1, 3, 0, 'T1'); // spine stripe behind the canopy
  // canopy
  v.boxM(6, 3, 0, 11, 3, 0, 'glass');
  v.boxM(7, 4, 0, 10, 4, 0, 'glass');
  v.boxM(11, 3, 0, 11, 3, 0, 'T2');
  // intakes
  v.boxM(1, 0, 2, 8, 2, 2, 'steelD');
  v.boxM(8, 1, 2, 8, 1, 2, 'rubber');
  // canards
  v.boxM(9, 1, 3, 11, 1, 5, 'hull');
  v.boxM(9, 1, 5, 9, 1, 5, 'T2');
  // swept wings: rows x -10..4 span z 3..zmax (thickness 1 at y=1)
  const span = (x: number): number => Math.min(15, 3 + Math.floor((5 - x) * 0.85));
  for (let x = -10; x <= 4; x++) {
    const zmax = span(x);
    for (let z = 3; z <= zmax; z++) {
      let c = 'T1';
      if (x === -10) c = 'T0'; // trailing edge
      if (z > span(x + 1) || x === 4) c = 'T2'; // leading edge
      if (z === 8 || z === 9) c = x === -10 ? 'hullD' : 'hull'; // off-white band
      v.setM(x, 1, z, c);
    }
  }
  v.boxM(-10, 1, 15, -7, 2, 15, 'hull'); // wingtip pods
  v.setM(-7, 2, 15, 'tip'); // nav light
  // engines + nozzles (the flame is a beam effect starting at x = -13, z = +-1.5 voxels)
  v.boxM(-12, 0, 0, -6, 2, 2, 'steelD');
  v.boxM(-13, 0, 1, -13, 2, 2, 'rubber');
  // twin canted tail fins
  for (let y = 3; y <= 7; y++) {
    const x1 = -7 - (y - 3);
    v.boxM(-11, y, 2, x1, y, 2, y === 7 ? 'T2' : 'T1');
  }
  // belly winch
  v.boxM(-1, -1, 0, 1, -1, 0, 'steelD');
  v.boxM(0, -2, 0, 0, -2, 0, 'haz');
  return v;
}

/**
 * Walker body: the same airframe set down on four legs. Wings fold straight up into two tall team-colour
 * fins along the sides (a tall "‖" from above), nose and canopy at the front, engines at the back.
 */
export function walkerBodyVox(): Vox {
  const v = new Vox();
  v.boxM(-8, 7, 0, 8, 11, 4, 'hull');
  v.boxM(-8, 7, 0, 8, 7, 4, 'steelD'); // belly
  v.boxM(-8, 9, 5, 7, 9, 5, 'T1'); // side armour stripe
  v.boxM(-8, 8, 5, 7, 8, 5, 'hullD');
  v.boxM(-8, 10, 5, 7, 10, 5, 'hullD');
  v.boxM(9, 7, 0, 11, 10, 2, 'hull'); // nose
  v.boxM(12, 8, 0, 12, 9, 1, 'hull');
  v.boxM(13, 8, 0, 14, 8, 0, 'steel');
  v.boxM(9, 10, 0, 11, 11, 1, 'glass'); // cockpit
  v.boxM(7, 11, 0, 8, 12, 1, 'glass');
  v.boxM(-7, 12, 0, 5, 12, 3, 'steel'); // deck
  v.boxM(-7, 12, 0, -3, 12, 0, 'T1');
  // folded wings: vertical team fins on both deck edges, tapering towards the front
  for (let y = 12; y <= 19; y++) {
    const x1 = 4 - Math.floor((y - 12) * 1.1);
    for (let x = -8; x <= x1; x++) {
      let c = 'T1';
      if (y === 12) c = 'T0';
      if (x === x1 || y === 19) c = 'T2';
      if (y === 15) c = 'hull';
      v.setM(x, y, 5, c);
    }
  }
  v.setM(-8, 20, 5, 'tip');
  // engine pods at the rear
  v.boxM(-11, 8, 1, -9, 10, 3, 'steelD');
  v.boxM(-12, 8, 1, -12, 10, 3, 'rubber');
  // leg sockets
  for (const x of [-7, 3]) v.boxM(x, 7, 5, x + 3, 9, 5, 'steelD');
  return v;
}

/**
 * One splayed, insect-style leg; pivot at the hip, foot sole 8 voxels below and 7 out, so the feet
 * stick out past the body and the stance reads from the top-down camera. sign = +1 right side (+z), -1 left.
 */
export function legVox(sign: 1 | -1): Vox {
  const v = new Vox();
  const Z = (z: number): number => (sign > 0 ? z : -1 - z);
  const b = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: string): void => {
    v.box(x0, y0, Z(z0), x1, y1, Z(z1), c);
  };
  b(-1, -1, 0, 0, 0, 1, 'steelD'); // hip joint
  b(-1, 1, 2, 0, 2, 4, 'steel'); // femur rising outward
  b(-1, 0, 2, 0, 0, 2, 'steel');
  b(-1, 2, 5, 0, 3, 6, 'T1'); // knee armour (team)
  b(-1, 3, 5, 0, 3, 5, 'T2');
  b(-1, -6, 6, 0, 1, 7, 'steel'); // tibia down
  b(-1, -3, 7, 0, -3, 7, 'steelD');
  b(-2, -8, 5, 2, -7, 8, 'rubber'); // foot pad
  b(1, -7, 6, 2, -7, 7, 'haz'); // toe cap
  return v;
}

/** Walker gun: turret + twin barrels reaching past the nose, pivot at the turret base. */
export function gunVox(): Vox {
  const v = new Vox();
  v.boxM(-3, 0, 0, 2, 1, 2, 'steelD');
  v.boxM(-2, 2, 0, 1, 2, 1, 'T1');
  v.boxM(-2, 2, 0, -1, 2, 0, 'T2');
  v.boxM(3, 1, 1, 12, 1, 1, 'steel');
  v.boxM(13, 1, 1, 13, 1, 1, 'rubber');
  return v;
}

/** Cable hook / clamp that grips the carried unit. Pivot at the top. */
export function hookVox(): Vox {
  const v = new Vox();
  v.boxM(-1, -1, 0, 0, -1, 0, 'steelD');
  v.boxM(-2, -2, 1, -2, -3, 1, 'haz');
  v.boxM(1, -2, 1, 1, -3, 1, 'haz');
  v.boxM(-2, -2, 0, 1, -2, 0, 'steelD');
  return v;
}

export interface CraftGeos {
  dart: THREE.BufferGeometry;
  walker: THREE.BufferGeometry;
  leg: THREE.BufferGeometry;
  legL: THREE.BufferGeometry;
  gun: THREE.BufferGeometry;
  hook: THREE.BufferGeometry;
}

/** Built once and shared by both crafts (team colour comes from the material). */
export function craftGeometries(): CraftGeos {
  return {
    dart: voxBuild(jetVox(), { size: VW, offset: [0, -1.5, 0] }),
    walker: voxBuild(walkerBodyVox(), { size: VW }),
    leg: voxBuild(legVox(1), { size: VW }),
    legL: voxBuild(legVox(-1), { size: VW }),
    gun: voxBuild(gunVox(), { size: VW }),
    hook: voxBuild(hookVox(), { size: VW }),
  };
}

/** Same shape as models.ts CraftModel, plus the team material (hit flash uses its emissive). */
export interface VoxCraftModel {
  group: THREE.Group;
  dart: THREE.Group;
  walker: THREE.Group;
  legs: THREE.Group[];
  gun: THREE.Group;
  cable: THREE.Mesh;
  carry: THREE.Group;
  hook: THREE.Object3D;
  material: THREE.MeshToonMaterial;
  /** Engine nozzle offsets in dart space, for the flame beams (x back, +-z). */
  nozzles: [number, number, number][];
}

export const LEG_HIPS: [number, number][] = [
  [5 * VW, 6 * VW],
  [-5 * VW, 6 * VW],
  [5 * VW, -6 * VW],
  [-5 * VW, -6 * VW],
];

/** unitModel builds a carried unit with the craft's own team material (one material per side). */
export function voxCraftModel(side: 0 | 1, geos: CraftGeos, unitModel: (type: UnitType, mat: THREE.Material) => THREE.Object3D): VoxCraftModel {
  const tm = voxTeamMaterial({ side: side as SideIx });
  const mat = tm.material;
  const group = new THREE.Group();
  const dart = new THREE.Group();
  dart.add(pixelMesh(geos.dart, mat));
  group.add(dart);

  const walker = new THREE.Group();
  walker.add(pixelMesh(geos.walker, mat));
  const legs: THREE.Group[] = [];
  for (const [lx, lz] of LEG_HIPS) {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 8 * VW, lz);
    pivot.add(pixelMesh(lz > 0 ? geos.leg : geos.legL, mat));
    walker.add(pivot);
    legs.push(pivot);
  }
  const gun = new THREE.Group();
  gun.position.set(0, 13 * VW, 0);
  gun.add(pixelMesh(geos.gun, mat));
  walker.add(gun);
  walker.visible = false;
  group.add(walker);

  // The cable stays a crisp full-res line (it is ~1 px wide; at half res it would break up).
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1, 4), new THREE.MeshBasicMaterial({ color: 0x1a1a20 }));
  cable.layers.set(LAYER.WORLD);
  cable.visible = false;
  group.add(cable);
  const carry = new THREE.Group();
  carry.visible = false;
  const hook = pixelMesh(geos.hook, mat, false);
  hook.name = 'hook';
  carry.add(hook);
  for (const t of UNIT_TYPES) {
    const m = unitModel(t, mat);
    m.name = t;
    m.visible = false;
    carry.add(m);
  }
  group.add(carry);
  const nozzles: [number, number, number][] = [
    [-13 * VW, 0, 1.5 * VW],
    [-13 * VW, 0, -1.5 * VW],
  ];
  return { group, dart, walker, legs, gun, cable, carry, hook, material: mat, nozzles };
}
