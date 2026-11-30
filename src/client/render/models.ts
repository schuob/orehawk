import * as THREE from 'three';
import { ConvexGeometry } from 'three/examples/jsm/geometries/ConvexGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { UnitType } from '../../sim/config';

export const TEAM = [0x3d8bff, 0xff3b30] as const;
export const TEAM_HI = [0x9cc7ff, 0xffa49c] as const;
export const NEUTRAL = 0xc8c4cf;
export const ORE = 0xffcf5a;

export function sideHex(side: 0 | 1 | null): number {
  return side === null ? NEUTRAL : TEAM[side];
}

export function std(color: number, extra: THREE.MeshStandardMaterialParameters = {}): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color, flatShading: true, roughness: 0.6, metalness: 0.15, ...extra });
}

export function glowMat(color: number, intensity = 1.6): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: 0x000000, emissive: color, emissiveIntensity: intensity, flatShading: true, roughness: 1 });
}

function hull(points: number[]): THREE.BufferGeometry {
  const v: THREE.Vector3[] = [];
  for (let i = 0; i < points.length; i += 3) v.push(new THREE.Vector3(points[i], points[i + 1], points[i + 2]));
  return new ConvexGeometry(v);
}

function tinted(g: THREE.BufferGeometry, color: THREE.Color): THREE.BufferGeometry {
  const ng = g.index ? g.toNonIndexed() : g;
  ng.deleteAttribute('uv');
  if (!ng.getAttribute('normal')) ng.computeVertexNormals();
  const n = ng.getAttribute('position').count;
  const c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set([color.r, color.g, color.b], i * 3);
  ng.setAttribute('color', new THREE.BufferAttribute(c, 3));
  return ng;
}

function at(g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0): THREE.BufferGeometry {
  g.rotateX(rx);
  g.rotateY(ry);
  g.rotateZ(rz);
  g.translate(x, y, z);
  return g;
}

const WHITE = new THREE.Color(1, 1, 1);
const LIGHT = new THREE.Color(0.75, 0.75, 0.78);
const DARK = new THREE.Color(0.035, 0.035, 0.045);
const MID = new THREE.Color(0.12, 0.12, 0.14);
const GLASS = new THREE.Color(0.55, 0.75, 1.0);

function merge(parts: [THREE.BufferGeometry, THREE.Color][]): THREE.BufferGeometry {
  const g = mergeGeometries(parts.map(([geo, c]) => tinted(geo, c)));
  if (!g) throw new Error('merge failed');
  return g;
}

export interface UnitGeos {
  body: Record<UnitType, THREE.BufferGeometry>;
  top: { crawler: THREE.BufferGeometry; flak: THREE.BufferGeometry };
}

export function unitGeometries(): UnitGeos {
  const drone = merge([
    [new THREE.IcosahedronGeometry(0.2, 0), WHITE],
    [at(new THREE.CylinderGeometry(0.27, 0.27, 0.05, 8), 0, -0.02, 0), MID],
    [at(new THREE.OctahedronGeometry(0.07, 0), 0.14, 0.05, 0), GLASS],
  ]);
  const scout = merge([
    [hull([0.52, 0.2, 0, -0.38, 0.17, -0.3, -0.38, 0.17, 0.3, -0.22, 0.38, 0, 0.45, 0.1, 0, -0.4, 0.08, -0.3, -0.4, 0.08, 0.3]), WHITE],
    [hull([0.12, 0.26, 0, -0.12, 0.38, -0.1, -0.12, 0.38, 0.1, -0.2, 0.3, 0]), GLASS],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), 0.26, 0.1, 0.27, Math.PI / 2), DARK],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), 0.26, 0.1, -0.27, Math.PI / 2), DARK],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), -0.28, 0.1, 0.3, Math.PI / 2), DARK],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), -0.28, 0.1, -0.3, Math.PI / 2), DARK],
  ]);
  const crawler = merge([
    [at(new THREE.BoxGeometry(1.0, 0.24, 0.22), 0, 0.12, 0.34), DARK],
    [at(new THREE.BoxGeometry(1.0, 0.24, 0.22), 0, 0.12, -0.34), DARK],
    [hull([0.5, 0.2, 0.26, 0.5, 0.2, -0.26, -0.48, 0.2, 0.28, -0.48, 0.2, -0.28, 0.38, 0.44, 0.2, 0.38, 0.44, -0.2, -0.42, 0.46, 0.22, -0.42, 0.46, -0.22]), WHITE],
    [at(new THREE.BoxGeometry(0.06, 0.08, 0.5), -0.45, 0.42, 0), MID],
  ]);
  const crawlerTop = merge([
    [new THREE.CylinderGeometry(0.2, 0.25, 0.16, 6), LIGHT],
    [at(new THREE.BoxGeometry(0.6, 0.07, 0.07), 0.38, 0.02, 0), MID],
    [at(new THREE.BoxGeometry(0.1, 0.1, 0.1), 0.66, 0.02, 0), DARK],
  ]);
  const flak = merge([
    [hull([0.42, 0.14, 0.24, 0.42, 0.14, -0.24, -0.4, 0.14, 0.26, -0.4, 0.14, -0.26, 0.32, 0.36, 0.2, 0.32, 0.36, -0.2, -0.36, 0.38, 0.22, -0.36, 0.38, -0.22]), WHITE],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), 0.24, 0.1, 0.28, Math.PI / 2), DARK],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), 0.24, 0.1, -0.28, Math.PI / 2), DARK],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), -0.24, 0.1, 0.28, Math.PI / 2), DARK],
    [at(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 6), -0.24, 0.1, -0.28, Math.PI / 2), DARK],
  ]);
  const flakTop = merge([
    [at(new THREE.BoxGeometry(0.22, 0.14, 0.34), 0, 0.02, 0), MID],
    [at(new THREE.BoxGeometry(0.46, 0.11, 0.11), 0.1, 0.16, 0.11, 0, 0, 0.6), LIGHT],
    [at(new THREE.BoxGeometry(0.46, 0.11, 0.11), 0.1, 0.16, -0.11, 0, 0, 0.6), LIGHT],
    [at(new THREE.BoxGeometry(0.06, 0.09, 0.09), 0.31, 0.31, 0.11, 0, 0, 0.6), WHITE],
    [at(new THREE.BoxGeometry(0.06, 0.09, 0.09), 0.31, 0.31, -0.11, 0, 0, 0.6), WHITE],
  ]);
  return { body: { drone, scout, crawler, flak }, top: { crawler: crawlerTop, flak: flakTop } };
}

export const UNIT_TOP_Y: Record<UnitType, number> = { drone: 0, scout: 0, crawler: 0.54, flak: 0.42 };
export const UNIT_HOVER: Record<UnitType, number> = { drone: 0.42, scout: 0, crawler: 0, flak: 0 };

export function unitMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.55, metalness: 0.1 });
}

export function unitModel(geos: UnitGeos, type: UnitType, side: 0 | 1): THREE.Group {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.55, metalness: 0.1, color: TEAM[side] });
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geos.body[type], mat));
  if (type === 'crawler' || type === 'flak') {
    const t = new THREE.Mesh(geos.top[type], mat);
    t.position.y = UNIT_TOP_Y[type];
    t.name = 'top';
    g.add(t);
  }
  g.traverse((o) => {
    o.castShadow = true;
  });
  return g;
}

export interface HQModel {
  group: THREE.Group;
  beacon: THREE.Vector3;
}

export function hqModel(side: 0 | 1): HQModel {
  const g = new THREE.Group();
  const grey = std(0x8f8c99, { roughness: 0.7 });
  const greyDark = std(0x5d5a66, { roughness: 0.8 });
  const accent = glowMat(TEAM[side], 1.4);
  const win = glowMat(TEAM_HI[side], 1.2);
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  add(new THREE.CylinderGeometry(2.35, 2.55, 0.18, 8), greyDark, 0, 0.09, 0).rotation.y = Math.PI / 8;
  add(hull([-1.3, 0, -1.0, 1.3, 0, -1.0, -1.3, 0, 1.0, 1.3, 0, 1.0, -1.15, 1.05, -0.85, 1.15, 1.05, -0.85, -1.15, 1.05, 0.85, 1.15, 1.05, 0.85]), grey, 0, 0.15, 0);
  add(new THREE.BoxGeometry(2.42, 0.14, 1.82), accent, 0, 1.08, 0);
  add(hull([-0.7, 0, -0.55, 0.7, 0, -0.55, -0.7, 0, 0.55, 0.7, 0, 0.55, -0.55, 0.5, -0.42, 0.55, 0.5, -0.42, -0.55, 0.5, 0.42, 0.55, 0.5, 0.42]), grey, 0, 1.15, 0);
  add(new THREE.CylinderGeometry(0.34, 0.42, 0.16, 8), greyDark, 0, 1.72, 0);
  for (let i = 0; i < 4; i++) add(new THREE.BoxGeometry(0.26, 0.2, 0.04), win, -0.75 + i * 0.5, 0.65, 0.97);
  for (let i = 0; i < 3; i++) add(new THREE.BoxGeometry(0.04, 0.2, 0.26), win, 1.27, 0.65, -0.5 + i * 0.5);
  add(new THREE.CylinderGeometry(0.035, 0.05, 1.0, 5), greyDark, 0, 2.25, 0);
  add(new THREE.IcosahedronGeometry(0.13, 0), glowMat(TEAM_HI[side], 3), 0, 2.8, 0);
  add(new THREE.BoxGeometry(0.5, 0.5, 0.5), greyDark, -1.45, 0.4, 0.55).rotation.y = 0.3;
  add(new THREE.BoxGeometry(0.42, 0.36, 0.42), greyDark, 1.45, 0.3, -0.6).rotation.y = -0.4;
  return { group: g, beacon: new THREE.Vector3(0, 2.8, 0) };
}

export interface RigModel {
  group: THREE.Group;
  crystal: THREE.Mesh;
  accent: THREE.MeshStandardMaterial;
  ring: THREE.MeshBasicMaterial;
  halo: THREE.MeshBasicMaterial;
  pips: THREE.Mesh[][];
}

let ringTex: THREE.Texture | null = null;
function haloTexture(): THREE.Texture {
  if (ringTex) return ringTex;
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
  ringTex = new THREE.CanvasTexture(c);
  ringTex.colorSpace = THREE.SRGBColorSpace;
  return ringTex;
}

export function rigModel(): RigModel {
  const g = new THREE.Group();
  const grey = std(0x8a8693, { roughness: 0.7 });
  const light = std(0xb4b0bd, { roughness: 0.6 });
  const dark = std(0x55525e, { roughness: 0.8 });
  const accent = glowMat(NEUTRAL, 1.2);
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
    return m;
  };
  add(new THREE.CylinderGeometry(1.25, 1.4, 0.14, 8), dark, 0, 0.07, 0).rotation.y = Math.PI / 8;
  add(hull([-0.65, 0, -0.55, 0.65, 0, -0.55, -0.65, 0, 0.55, 0.65, 0, 0.55, -0.55, 0.36, -0.45, 0.55, 0.36, -0.45, -0.55, 0.36, 0.45, 0.55, 0.36, 0.45]), grey, 0, 0.12, 0);
  add(new THREE.BoxGeometry(1.14, 0.08, 0.94), accent, 0, 0.47, 0);
  const spire = add(new THREE.ConeGeometry(0.4, 2.0, 4), light, 0, 1.5, 0);
  spire.rotation.y = Math.PI / 4;
  for (let i = 0; i < 3; i++) {
    const bar = add(new THREE.BoxGeometry(0.62 - i * 0.16, 0.05, 0.05), dark, 0, 0.95 + i * 0.45, 0.26 - i * 0.07);
    bar.rotation.y = 0;
  }
  const crystal = add(new THREE.OctahedronGeometry(0.22, 0), glowMat(ORE, 2.2), 0, 2.95, 0);
  crystal.scale.set(1, 1.5, 1);
  crystal.castShadow = false;
  const ring = new THREE.MeshBasicMaterial({ color: NEUTRAL, side: THREE.DoubleSide });
  const ringMesh = new THREE.Mesh(new THREE.RingGeometry(1.55, 1.68, 48), ring);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.06;
  g.add(ringMesh);
  const halo = new THREE.MeshBasicMaterial({ map: haloTexture(), color: NEUTRAL, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
  const haloMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.3, 4.3), halo);
  haloMesh.rotation.x = -Math.PI / 2;
  haloMesh.position.y = 0.08;
  haloMesh.renderOrder = 2;
  g.add(haloMesh);
  const pips: THREE.Mesh[][] = [[], []];
  const pipGeo = new THREE.IcosahedronGeometry(0.1, 0);
  for (const side of [0, 1] as const) {
    const m = glowMat(TEAM[side], 2);
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 2 + (side === 0 ? 1 : -1) * (0.35 + i * 0.22);
      const pip = new THREE.Mesh(pipGeo, m);
      pip.position.set(Math.cos(a) * 1.95, 0.22, Math.sin(a) * 1.95);
      pip.visible = false;
      g.add(pip);
      pips[side]?.push(pip);
    }
  }
  return { group: g, crystal, accent, ring, halo, pips };
}

export interface CraftModel {
  group: THREE.Group;
  dart: THREE.Group;
  walker: THREE.Group;
  legs: THREE.Group[];
  gun: THREE.Group;
  cable: THREE.Mesh;
  carry: THREE.Group;
}

export function craftModel(side: 0 | 1, geos: UnitGeos): CraftModel {
  const group = new THREE.Group();
  const dart = new THREE.Group();
  const top = std(TEAM[side], { roughness: 0.45, metalness: 0.25 });
  const under = std(new THREE.Color(TEAM[side]).multiplyScalar(0.45).getHex(), { roughness: 0.6 });
  const dark = std(0x2a2b36, { roughness: 0.7 });
  const glass = glowMat(0xd8f2ff, 0.9);
  const N = [1.25, 0, 0];
  const L = [-0.6, -0.04, -1.0];
  const Rr = [-0.6, -0.04, 1.0];
  const Tl = [-0.38, 0.02, -0.28];
  const Tr = [-0.38, 0.02, 0.28];
  const S = [0.02, 0.3, 0];
  const B = [0.05, -0.18, 0];
  const topMesh = new THREE.Mesh(hull([...N, ...L, ...Rr, ...S, ...Tl, ...Tr]), top);
  const botMesh = new THREE.Mesh(hull([...N, ...L, ...Rr, ...B, ...Tl, ...Tr]), under);
  const canopy = new THREE.Mesh(hull([0.75, 0.08, 0, 0.18, 0.08, -0.14, 0.18, 0.08, 0.14, 0.3, 0.26, 0]), glass);
  const fin = new THREE.Mesh(hull([-0.1, 0.25, 0, -0.5, 0.05, 0, -0.55, 0.55, 0.02, -0.55, 0.55, -0.02]), top);
  const nozzleL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 0.25, 6), dark);
  nozzleL.rotation.z = Math.PI / 2;
  nozzleL.position.set(-0.42, 0.02, -0.18);
  const nozzleR = nozzleL.clone();
  nozzleR.position.z = 0.18;
  for (const m of [topMesh, botMesh, canopy, fin, nozzleL, nozzleR]) {
    m.castShadow = true;
    dart.add(m);
  }
  dart.scale.setScalar(1.0);
  group.add(dart);

  const walker = new THREE.Group();
  const body = new THREE.Mesh(hull([-0.45, 0, -0.36, 0.45, 0, -0.36, -0.45, 0, 0.36, 0.45, 0, 0.36, -0.36, 0.46, -0.3, 0.42, 0.42, -0.26, -0.36, 0.46, 0.3, 0.42, 0.42, 0.26]), top);
  body.position.y = 0.62;
  const belly = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.14, 0.56), under);
  belly.position.y = 0.58;
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.12, 0.4), glass);
  win.position.set(0.45, 0.88, 0);
  for (const m of [body, belly, win]) {
    m.castShadow = true;
    walker.add(m);
  }
  const legs: THREE.Group[] = [];
  const legGeo = new THREE.BoxGeometry(0.1, 0.55, 0.1);
  const footGeo = new THREE.BoxGeometry(0.22, 0.06, 0.16);
  for (const [lx, lz] of [
    [0.28, 0.38],
    [-0.28, 0.38],
    [0.28, -0.38],
    [-0.28, -0.38],
  ] as const) {
    const pivot = new THREE.Group();
    pivot.position.set(lx, 0.62, lz);
    const leg = new THREE.Mesh(legGeo, dark);
    leg.position.y = -0.28;
    leg.rotation.x = lz > 0 ? -0.25 : 0.25;
    const foot = new THREE.Mesh(footGeo, dark);
    foot.position.set(0, -0.58, lz > 0 ? 0.08 : -0.08);
    leg.castShadow = foot.castShadow = true;
    pivot.add(leg, foot);
    walker.add(pivot);
    legs.push(pivot);
  }
  const gun = new THREE.Group();
  gun.position.set(0.2, 1.1, 0);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.14, 6), dark);
  const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.07, 0.07), dark);
  barrel.position.x = 0.3;
  turret.castShadow = barrel.castShadow = true;
  gun.add(turret, barrel);
  walker.add(gun);
  walker.visible = false;
  group.add(walker);

  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1, 4), std(0xdddddd));
  cable.visible = false;
  group.add(cable);
  const carry = new THREE.Group();
  carry.visible = false;
  for (const t of ['drone', 'scout', 'crawler', 'flak'] as const) {
    const m = unitModel(geos, t, side);
    m.name = t;
    m.visible = false;
    carry.add(m);
  }
  group.add(carry);
  return { group, dart, walker, legs, gun, cable, carry };
}

export function planetGeometry(): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, 1);
  const p = g.getAttribute('position');
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 1 + 0.04 * Math.sin(v.x * 7 + v.y * 3) + 0.03 * Math.cos(v.z * 9);
    p.setXYZ(i, v.x * k, v.y * k, v.z * k);
  }
  g.computeVertexNormals();
  return g;
}
