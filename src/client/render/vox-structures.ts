import * as THREE from 'three';
import { VW } from './vox-craft';
import { LAYER, pixelMesh } from './pixel-pass';
import { type SideIx, Vox, voxBuild, voxTeamMaterial } from './vox';

const TEAM_HEX = [0x3d8bff, 0xff3b30] as const;
const NEUTRAL_HEX = 0xc8c4cf;
const ORE_HEX = 0xffcf5a;

/** Fill an axis-aligned regular octagon (apothem r voxels) centred between voxels -1 and 0. */
function octagon(v: Vox, r: number, y: number, c: string | ((x: number, z: number, edge: number) => string | null)): void {
  for (let x = -r; x < r; x++)
    for (let z = -r; z < r; z++) {
      const cx = Math.abs(x + 0.5);
      const cz = Math.abs(z + 0.5);
      if (cx > r || cz > r || cx + cz > r * 1.414) continue;
      // distance (in voxels) to the octagon edge, for rims and stripes
      const edge = Math.min(r - cx, r - cz, (r * 1.414 - cx - cz) / 1.414);
      const col = typeof c === 'string' ? c : c(x, z, edge);
      if (col) v.set(x, y, z, col);
    }
}

/** Set a voxel and its mirrors across both the x and z centre planes. */
function set4(v: Vox, x: number, y: number, z: number, c: string): void {
  v.set(x, y, z, c).set(-1 - x, y, z, c).set(x, y, -1 - z, c).set(-1 - x, y, -1 - z, c);
}

function pad(v: Vox, r: number, stripe: number): void {
  octagon(v, r, 0, 'steelD');
  octagon(v, r, 1, (_x, _z, e) => (e < 1 ? 'steel' : e >= stripe && e < stripe + 1 ? 'T0' : 'hullD'));
}

// ------------------------------------------------------------------ HQ
/** Command post + hangar: hall with team roof and lit windows, command tower with mast, a roof landing pad for the craft. */
export function hqVox(): Vox {
  const v = new Vox();
  pad(v, 24, 2);
  // entrance ramp with hazard stripes, facing the camera (+z)
  for (let z = 10; z <= 22; z++) for (let x = -4; x <= 3; x++) v.set(x, 1, z, x === -4 || x === 3 ? ((z >> 1) % 2 ? 'haz' : 'rubber') : 'steel');
  // main hall
  v.box(-13, 2, -10, 12, 10, 9, 'hull');
  v.box(-13, 2, -10, 12, 2, 9, 'hullD');
  v.box(-13, 11, -10, 12, 11, 9, 'T1');
  for (let x = -13; x <= 12; x++) {
    v.set(x, 11, 9, 'T2');
    v.set(x, 11, -10, 'T0');
  }
  for (let z = -10; z <= 9; z++) v.set(12, 11, z, 'T2');
  // lit windows (team light, emissive) on the camera-facing and right faces
  for (const [x0, x1] of [
    [-12, -9],
    [-7, -5],
    [5, 7],
    [9, 11],
  ] as [number, number][])
    v.box(x0, 6, 9, x1, 7, 9, 'Tg');
  for (const [z0, z1] of [
    [-8, -6],
    [-3, -1],
    [3, 6],
  ] as [number, number][])
    v.box(12, 6, z0, 12, 7, z1, 'Tg');
  // hangar door
  v.box(-3, 2, 10, 2, 8, 10, 'haz');
  v.box(-2, 2, 10, 1, 7, 10, 'steelD');
  for (const y of [3, 5, 7]) v.box(-2, y, 10, 1, y, 10, 'steel');
  // command tower (back-left)
  v.box(-12, 12, -9, -2, 18, 0, 'hull');
  v.box(-12, 16, 0, -2, 16, 0, 'glass');
  v.box(-2, 16, -9, -2, 16, -1, 'glass');
  v.box(-12, 19, -9, -2, 19, 0, 'T1');
  v.box(-12, 19, 0, -2, 19, 0, 'T2');
  // mast + beacon (the beacon glow itself is a crisp FX sprite at hqBeacon)
  v.box(-8, 20, -5, -7, 21, -4, 'steelD');
  v.box(-8, 22, -5, -8, 28, -5, 'steel');
  v.set(-8, 29, -5, 'tip');
  // radar dish on the tower
  v.box(-12, 20, -8, -11, 20, -7, 'steel');
  v.box(-13, 21, -9, -10, 21, -6, 'hull');
  v.set(-11, 22, -8, 'lamp');
  // roof landing pad for the craft, with an H
  v.box(0, 12, -8, 11, 12, 7, 'steelD');
  for (let x = 0; x <= 11; x++)
    for (let z = -8; z <= 7; z++) {
      const border = x === 0 || x === 11 || z === -8 || z === 7;
      if (border && (x + z) % 2 === 0) v.set(x, 12, z, 'haz');
    }
  v.box(3, 12, -4, 4, 12, 3, 'hull');
  v.box(7, 12, -4, 8, 12, 3, 'hull');
  v.box(5, 12, -1, 6, 12, 0, 'hull');
  for (const [x, z] of [
    [0, -8],
    [11, -8],
    [0, 7],
    [11, 7],
  ] as [number, number][])
    v.set(x, 13, z, 'Tg');
  // fuel tanks (right) and generator (left)
  for (const z0 of [-8, -3]) {
    v.box(14, 2, z0, 17, 6, z0 + 3, 'hullD');
    v.box(14, 4, z0, 17, 4, z0 + 3, 'steel');
    v.box(15, 7, z0 + 1, 16, 7, z0 + 2, 'steel');
  }
  v.box(14, 5, -8, 14, 5, 0, 'T1');
  v.box(-19, 2, 2, -15, 5, 7, 'steel');
  v.box(-19, 5, 2, -15, 5, 7, 'steelD');
  v.box(-19, 3, 8, -15, 3, 8, 'T0');
  v.set(-17, 6, 4, 'lamp');
  // solar array (left back)
  v.box(-20, 2, -9, -15, 2, -3, 'steelD');
  for (let z = -9; z <= -3; z += 2) v.box(-20, 3, z, -15, 3, z, 'glass');
  // crates by the door
  v.box(5, 2, 11, 6, 3, 12, 'hullD');
  v.box(8, 2, 12, 8, 2, 12, 'haz');
  return v;
}

/** Beacon glow position (world units, relative to the HQ origin). */
export const HQ_BEACON = new THREE.Vector3(-7.5 * VW, 29.5 * VW, -4.5 * VW);

let haloTex: THREE.Texture | null = null;
function haloTexture(): THREE.Texture {
  if (haloTex) return haloTex;
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  if (g) {
    const gr = g.createRadialGradient(64, 64, 30, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,0)');
    gr.addColorStop(0.62, 'rgba(255,255,255,0.08)');
    gr.addColorStop(0.78, 'rgba(255,255,255,0.75)');
    gr.addColorStop(0.86, 'rgba(255,255,255,0.3)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
  }
  haloTex = new THREE.CanvasTexture(c);
  haloTex.colorSpace = THREE.SRGBColorSpace;
  return haloTex;
}

/** Full-res team ring + soft halo on the ground around a pad (world layer, crisp at any pixel factor). */
function teamRing(g: THREE.Group, r0: number, r1: number, halo: number): { ring: THREE.MeshBasicMaterial; halo: THREE.MeshBasicMaterial } {
  const ring = new THREE.MeshBasicMaterial({ color: NEUTRAL_HEX, side: THREE.DoubleSide });
  const ringMesh = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 64), ring);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.06;
  ringMesh.layers.set(LAYER.WORLD);
  g.add(ringMesh);
  const hm = new THREE.MeshBasicMaterial({ map: haloTexture(), color: NEUTRAL_HEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
  const haloMesh = new THREE.Mesh(new THREE.PlaneGeometry(halo, halo), hm);
  haloMesh.rotation.x = -Math.PI / 2;
  haloMesh.position.y = 0.08;
  haloMesh.renderOrder = 2;
  haloMesh.layers.set(LAYER.WORLD);
  g.add(haloMesh);
  return { ring, halo: hm };
}

export interface VoxHQModel {
  group: THREE.Group;
  beacon: THREE.Vector3;
  material: THREE.MeshToonMaterial;
}

let hqGeo: THREE.BufferGeometry | null = null;
export function voxHQModel(side: 0 | 1): VoxHQModel {
  hqGeo ??= voxBuild(hqVox(), { size: VW });
  const tm = voxTeamMaterial({ side: side as SideIx });
  const g = new THREE.Group();
  g.add(pixelMesh(hqGeo, tm.material));
  const r = teamRing(g, 2.62, 2.78, 6.0);
  r.ring.color.setHex(TEAM_HEX[side]);
  r.halo.color.setHex(TEAM_HEX[side]);
  return { group: g, beacon: HQ_BEACON.clone(), material: tm.material };
}

// ------------------------------------------------------------------ mining rig
/** Ore derrick: armoured base, lattice tower with drill string, crown block; the ore crystal above stays a crisp emissive mesh. */
export function rigVox(): Vox {
  const v = new Vox();
  pad(v, 13, 1);
  // base housing
  v.box(-7, 2, -6, 6, 4, 5, 'hull');
  v.box(-7, 2, -6, 6, 2, 5, 'hullD');
  v.box(-7, 5, -6, 6, 5, 5, 'T1');
  for (const [x, z] of [
    [-7, 5],
    [6, 5],
  ] as [number, number][])
    v.set(x, 6, z, 'Tg');
  v.box(-2, 2, 6, 1, 4, 6, 'steelD'); // hatch
  v.box(-2, 4, 6, 1, 4, 6, 'haz');
  // derrick: chunky 2-voxel corner posts narrowing upwards, girders every few rows
  for (let y = 6; y <= 26; y++) {
    const w = 5 - Math.floor((y - 6) / 6); // half-width 5,4,3,2
    for (const [a, b] of [
      [w - 1, w - 1],
      [w - 2, w - 1],
      [w - 1, w - 2],
    ])
      set4(v, a!, y, b!, 'hull');
    if (y % 5 === 1) {
      for (let i = -w; i < w; i++) {
        v.set(i, y, w - 1, 'steel').set(i, y, -w, 'steel').set(w - 1, y, i, 'steel').set(-w, y, i, 'steel');
      }
    }
  }
  // diagonal braces on the two camera-facing sides
  for (let k = 0; k < 5; k++) {
    v.set(-4 + k * 2, 7 + k, 4, 'steelD').set(-3 + k * 2, 7 + k, 4, 'steelD');
    v.set(4, 7 + k, 3 - k * 2, 'steelD').set(4, 7 + k, 2 - k * 2, 'steelD');
  }
  // team banner panels on the front and right faces (big enough to read at 1x)
  v.box(-2, 13, 3, 1, 16, 3, 'T1');
  v.box(-2, 16, 3, 1, 16, 3, 'T2');
  v.box(3, 13, -2, 3, 16, 1, 'T1');
  v.box(3, 16, -2, 3, 16, 1, 'T2');
  // drill string + collars
  v.box(-1, 6, -1, 0, 25, 0, 'hullD');
  for (const y of [8, 12, 20]) v.box(-1, y, -1, 0, y, 0, 'haz');
  // crown block with sheave and corner lights
  v.box(-3, 27, -3, 2, 28, 2, 'steelD');
  v.box(-2, 29, -2, 1, 29, 1, 'hull');
  set4(v, 2, 29, 2, 'T2');
  // side boom with a hanging hook (breaks the symmetric silhouette)
  v.box(-10, 22, -1, -3, 22, 0, 'haz');
  v.box(-10, 19, -1, -10, 21, -1, 'steelD');
  v.box(-11, 18, -1, -10, 18, 0, 'steel');
  // ore hopper (right) and pump tank (left)
  v.box(8, 2, -4, 11, 6, 1, 'hullD');
  v.box(9, 6, -3, 10, 6, 0, 'rubber');
  v.box(8, 6, -4, 11, 6, -4, 'haz');
  v.box(7, 5, -2, 7, 5, -1, 'steelD');
  v.box(-11, 2, 0, -9, 5, 4, 'steel');
  v.box(-11, 4, 0, -9, 4, 4, 'T0');
  v.box(-8, 2, 2, -8, 2, 2, 'steelD');
  return v;
}

export interface VoxRigModel {
  group: THREE.Group;
  crystal: THREE.Mesh;
  ring: THREE.MeshBasicMaterial;
  halo: THREE.MeshBasicMaterial;
  pips: THREE.Mesh[][];
  material: THREE.MeshToonMaterial;
  /** null = neutral grey ramp. Replaces setRigSide()'s accent.emissive swap. */
  setSide(side: 0 | 1 | null): void;
}

export const RIG_CRYSTAL_Y = 2.95;

let rigGeo: THREE.BufferGeometry | null = null;
export function voxRigModel(): VoxRigModel {
  rigGeo ??= voxBuild(rigVox(), { size: VW });
  const tm = voxTeamMaterial({ side: 2 });
  const g = new THREE.Group();
  g.add(pixelMesh(rigGeo, tm.material));
  // The ore crystal stays a smooth, emissive full-res mesh (blooms; reads as "light", not as a voxel prop).
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0x000000, emissive: ORE_HEX, emissiveIntensity: 2.2, flatShading: true, roughness: 1 }),
  );
  crystal.position.y = RIG_CRYSTAL_Y;
  crystal.scale.set(1, 1.5, 1);
  crystal.layers.set(LAYER.WORLD);
  g.add(crystal);
  const r = teamRing(g, 1.55, 1.68, 4.3);
  const pips: THREE.Mesh[][] = [[], []];
  const pipGeo = new THREE.IcosahedronGeometry(0.1, 0);
  for (const side of [0, 1] as const) {
    const m = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: TEAM_HEX[side], emissiveIntensity: 2, flatShading: true });
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 2 + (side === 0 ? 1 : -1) * (0.35 + i * 0.22);
      const pip = new THREE.Mesh(pipGeo, m);
      pip.position.set(Math.cos(a) * 1.95, 0.22, Math.sin(a) * 1.95);
      pip.visible = false;
      pip.layers.set(LAYER.WORLD);
      g.add(pip);
      pips[side]?.push(pip);
    }
  }
  const model: VoxRigModel = {
    group: g,
    crystal,
    ring: r.ring,
    halo: r.halo,
    pips,
    material: tm.material,
    setSide(side) {
      tm.setSide(side === null ? 2 : side);
      const c = side === null ? NEUTRAL_HEX : TEAM_HEX[side];
      r.ring.color.setHex(c);
      r.halo.color.setHex(c);
    },
  };
  return model;
}
