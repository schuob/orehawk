import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LAYER } from './pixel-pass';

/*
 * Buildings: smooth, bevelled models at full resolution (world layer, real shadows),
 * so they read as polished set pieces next to the blocky pixel-art units and jet.
 * Each building is a handful of merged meshes, one per material:
 *   body   off-white panels, dark steel, hazard yellow (vertex colours)
 *   team   painted team-colour trims
 *   glow   emissive team strips and pad lights (blooms a little)
 *   light  lit windows and tower glass
 *   blink  mast and derrick warning lights (blink in update())
 */

const TEAM_HEX = [0x3d8bff, 0xff3b30] as const;
const NEUTRAL_HEX = 0xc8c4cf;
const ORE_HEX = 0xffcf5a;

const C = {
  white: 0xe4e6eb,
  panel: 0xc9ccd4,
  steel: 0x7d828e,
  dark: 0x3e424c,
  deck: 0x8a8e99,
  asphalt: 0x2f323a,
  haz: 0xf2b630,
} as const;

type Bucket = 'body' | 'team' | 'glow' | 'light' | 'blink';
const BUCKETS: Bucket[] = ['body', 'team', 'glow', 'light', 'blink'];

const tmpColor = new THREE.Color();

/** Collects transformed parts per material bucket, then merges each bucket into one geometry. */
class Kit {
  private parts: Record<Bucket, THREE.BufferGeometry[]> = { body: [], team: [], glow: [], light: [], blink: [] };

  add(b: Bucket, g0: THREE.BufferGeometry, color: number = 0xffffff, x = 0, y = 0, z = 0, ry = 0): this {
    const g = g0.index ? g0.toNonIndexed() : g0;
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    if (ry) g.rotateY(ry);
    g.translate(x, y, z);
    tmpColor.setHex(color);
    const n = g.getAttribute('position').count;
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      col[i * 3] = tmpColor.r;
      col[i * 3 + 1] = tmpColor.g;
      col[i * 3 + 2] = tmpColor.b;
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.parts[b].push(g);
    return this;
  }

  build(): Partial<Record<Bucket, THREE.BufferGeometry>> {
    const out: Partial<Record<Bucket, THREE.BufferGeometry>> = {};
    for (const b of BUCKETS) {
      const list = this.parts[b];
      if (!list.length) continue;
      const m = mergeGeometries(list, false);
      if (m) {
        m.computeBoundingSphere();
        out[b] = m;
      }
    }
    return out;
  }
}

// ------------------------------------------------------------------ shapes

/** Octagonal prism with bevelled edges: flat sides on the axes, apothem r, base at y=0, top at y=h. */
function octPrism(r: number, h: number, bevel = 0.02): THREE.BufferGeometry {
  const R = (r - bevel) / Math.cos(Math.PI / 8);
  const s = new THREE.Shape();
  for (let k = 0; k < 8; k++) {
    const a = Math.PI / 8 + (k * Math.PI) / 4;
    if (k === 0) s.moveTo(Math.cos(a) * R, Math.sin(a) * R);
    else s.lineTo(Math.cos(a) * R, Math.sin(a) * R);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.001, h - 2 * bevel), bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 1 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bevel, 0);
  return g;
}

/** Rounded (bevelled) box centred on its origin. */
function rbox(w: number, h: number, d: number, r = 0.03): THREE.BufferGeometry {
  return new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
}

function box(w: number, h: number, d: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(w, h, d);
}

/** Vertical cylinder with its base at y=0. */
function cyl(r: number, h: number, seg = 16, rTop = r): THREE.BufferGeometry {
  return new THREE.CylinderGeometry(rTop, r, h, seg).translate(0, h / 2, 0);
}

/** A rod between two points. */
function rod(a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 6): THREE.BufferGeometry {
  const d = new THREE.Vector3().subVectors(b, a);
  const g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
  const m = a.clone().add(b).multiplyScalar(0.5);
  g.translate(m.x, m.y, m.z);
  return g;
}

/** A pipe along a smooth path. */
function pipe(points: [number, number, number][], r: number): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.2);
  return new THREE.TubeGeometry(curve, 16, r, 8, false);
}

/** Vertical tank with a domed top, base at y=0. */
function tank(r: number, h: number): THREE.BufferGeometry {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(r * 0.92, 0), new THREE.Vector2(r, 0.04)];
  pts.push(new THREE.Vector2(r, h - r * 0.6));
  for (let i = 1; i <= 6; i++) {
    const a = (i / 6) * (Math.PI / 2);
    pts.push(new THREE.Vector2(Math.cos(a) * r, h - r * 0.6 + Math.sin(a) * r * 0.6));
  }
  return new THREE.LatheGeometry(pts, 20);
}

// ------------------------------------------------------------------ materials

interface SideMats {
  team: THREE.MeshStandardMaterial;
  glow: THREE.MeshStandardMaterial;
}

let bodyMat: THREE.MeshStandardMaterial | null = null;
let lightMat: THREE.MeshStandardMaterial | null = null;
const sideMats = new Map<number, SideMats>();

/** Sky reflections: building materials and how strongly each reflects the sky (set once at boot). */
let skyEnv: THREE.Texture | null = null;
const reflective: [THREE.MeshStandardMaterial, number][] = [];

function reflect(m: THREE.MeshStandardMaterial, k: number): THREE.MeshStandardMaterial {
  reflective.push([m, k]);
  if (skyEnv) {
    m.envMap = skyEnv;
    m.envMapIntensity = k;
  }
  return m;
}

/**
 * Gives the buildings' panels, team paint and glass a reflection of the sky. Only buildings
 * get it (they are the smooth, full-res models); terrain and the voxel units stay matte.
 */
export function setBuildingSky(env: THREE.Texture): void {
  skyEnv = env;
  for (const [m, k] of reflective) {
    m.envMap = env;
    m.envMapIntensity = k;
    m.needsUpdate = true;
  }
}

function body(): THREE.MeshStandardMaterial {
  bodyMat ??= reflect(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.3 }), 0.55);
  return bodyMat;
}

function windows(): THREE.MeshStandardMaterial {
  // Glass: dark and glossy, so it shows a sharp sky reflection over the lit interior.
  lightMat ??= reflect(new THREE.MeshStandardMaterial({ color: 0x101820, emissive: 0x9fdcff, emissiveIntensity: 1.15, roughness: 0.08, metalness: 0.6 }), 1.3);
  return lightMat;
}

/** Team-colour materials: 0 blue, 1 red, 2 neutral grey. */
function sideMat(side: 0 | 1 | 2): SideMats {
  let m = sideMats.get(side);
  if (!m) {
    const hex = side === 2 ? 0x8d919c : TEAM_HEX[side];
    const glowHex = side === 2 ? NEUTRAL_HEX : TEAM_HEX[side];
    m = {
      team: reflect(new THREE.MeshStandardMaterial({ color: hex, roughness: 0.3, metalness: 0.4 }), 0.8),
      glow: new THREE.MeshStandardMaterial({ color: 0x000000, emissive: glowHex, emissiveIntensity: side === 2 ? 0.55 : 1.5, roughness: 0.4 }),
    };
    sideMats.set(side, m);
  }
  return m;
}

function blinkMat(hex: number): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({ color: 0x000000, emissive: hex, emissiveIntensity: 3, roughness: 0.4 });
}

function meshOf(g: THREE.BufferGeometry | undefined, mat: THREE.Material, shadow = true): THREE.Mesh | null {
  if (!g) return null;
  const m = new THREE.Mesh(g, mat);
  m.castShadow = shadow;
  m.receiveShadow = true;
  m.layers.set(LAYER.WORLD);
  return m;
}

// ------------------------------------------------------------------ team ring + halo (ground)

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

/** Full-res team ring + soft halo on the ground around a pad. */
function teamRing(g: THREE.Group, r0: number, r1: number, halo: number): { ring: THREE.MeshBasicMaterial; halo: THREE.MeshBasicMaterial } {
  const ring = new THREE.MeshBasicMaterial({ color: NEUTRAL_HEX, side: THREE.DoubleSide });
  const ringMesh = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 64), ring);
  ringMesh.rotation.x = -Math.PI / 2;
  ringMesh.position.y = 0.06;
  g.add(ringMesh);
  const hm = new THREE.MeshBasicMaterial({ map: haloTexture(), color: NEUTRAL_HEX, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9 });
  const haloMesh = new THREE.Mesh(new THREE.PlaneGeometry(halo, halo), hm);
  haloMesh.rotation.x = -Math.PI / 2;
  haloMesh.position.y = 0.08;
  haloMesh.renderOrder = 2;
  g.add(haloMesh);
  return { ring, halo: hm };
}

// ------------------------------------------------------------------ landing pad decal

function padTexture(side: 0 | 1): THREE.Texture {
  const S = 512;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  if (g) {
    const m = S / 2;
    const team = side === 0 ? '#5aa2ff' : '#ff5a4e';
    g.lineCap = 'butt';
    // outer white edge line
    g.strokeStyle = 'rgba(235,238,245,0.95)';
    g.lineWidth = 9;
    g.beginPath();
    g.arc(m, m, 236, 0, Math.PI * 2);
    g.stroke();
    // dashed hazard ring
    g.strokeStyle = '#f2b630';
    g.lineWidth = 14;
    g.setLineDash([26, 18]);
    g.beginPath();
    g.arc(m, m, 212, 0, Math.PI * 2);
    g.stroke();
    g.setLineDash([]);
    // team circle
    g.strokeStyle = team;
    g.lineWidth = 12;
    g.beginPath();
    g.arc(m, m, 150, 0, Math.PI * 2);
    g.stroke();
    // touchdown markers on the diagonals
    g.fillStyle = 'rgba(235,238,245,0.95)';
    for (let k = 0; k < 4; k++) {
      g.save();
      g.translate(m, m);
      g.rotate(Math.PI / 4 + (k * Math.PI) / 2);
      g.fillRect(166, -22, 14, 44);
      g.fillRect(166, -5, 32, 10);
      g.restore();
    }
    // centre cross
    g.fillStyle = 'rgba(235,238,245,0.7)';
    g.fillRect(m - 40, m - 4, 80, 8);
    g.fillRect(m - 4, m - 40, 8, 80);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// ------------------------------------------------------------------ HQ

/**
 * Command base on a bevelled octagonal plinth. The open landing pad in the middle is where
 * new units wait (the sim lays them out within 0.6 of the centre), so the buildings stand
 * around the back and sides and never hide a unit from the camera (which looks along -z).
 */
function hqKit(): Kit {
  const k = new Kit();
  // plinth, deck and an emissive team band around the edge
  k.add('body', octPrism(2.3, 0.14, 0.035), C.dark);
  k.add('body', octPrism(2.16, 0.025, 0.008), C.deck, 0, 0.135, 0);
  k.add('glow', octPrism(2.33, 0.03, 0.006), 0xffffff, 0, 0.085, 0);
  // deck plate seams
  for (const s of [-1.5, 1.5]) {
    k.add('body', box(0.012, 0.006, 3.6), C.steel, s, 0.162, 0);
    k.add('body', box(3.6, 0.006, 0.012), C.steel, 0, 0.162, s);
  }
  // corner floodlight posts
  for (const [x, z] of [
    [-1.55, 1.25],
    [1.55, 1.25],
  ] as [number, number][]) {
    k.add('body', cyl(0.025, 0.42, 6), C.steel, x, 0.16, z);
    k.add('body', rbox(0.12, 0.05, 0.08, 0.015), C.dark, x, 0.6, z);
    k.add('glow', box(0.1, 0.012, 0.06), 0xffffff, x, 0.57, z);
  }
  // landing pad
  k.add('body', cyl(1.08, 0.04, 40), C.asphalt, 0, 0.15, 0);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    k.add('glow', cyl(0.03, 0.025, 8), 0xffffff, Math.cos(a) * 1.15, 0.155, Math.sin(a) * 1.15);
  }
  // main command block (back)
  const bx = -0.15;
  const bz = -1.6;
  k.add('body', rbox(3.0, 0.82, 0.86, 0.06), C.white, bx, 0.16 + 0.41, bz);
  k.add('team', rbox(3.04, 0.07, 0.9, 0.025), 0xffffff, bx, 0.98, bz);
  k.add('glow', box(3.0, 0.025, 0.012), 0xffffff, bx, 0.2, bz + 0.437);
  k.add('body', rbox(2.1, 0.32, 0.62, 0.05), C.panel, bx - 0.35, 1.17, bz - 0.06);
  k.add('team', box(2.12, 0.035, 0.012), 0xffffff, bx - 0.35, 1.26, bz + 0.255);
  // panel lines on the front face
  for (const px of [-1.05, -0.35, 0.35]) k.add('body', box(0.012, 0.7, 0.01), C.steel, bx + px, 0.58, bz + 0.433);
  // windows: a long upper band and four lower panes
  k.add('light', box(2.6, 0.1, 0.02), 0xffffff, bx - 0.05, 0.8, bz + 0.432);
  for (const px of [-1.2, -0.85, -0.5, -0.15]) k.add('light', box(0.24, 0.13, 0.02), 0xffffff, bx + px, 0.47, bz + 0.432);
  k.add('light', box(1.7, 0.07, 0.02), 0xffffff, bx - 0.35, 1.17, bz + 0.25);
  // hangar door with hazard frame
  k.add('body', box(0.86, 0.56, 0.02), C.haz, bx + 0.85, 0.44, bz + 0.432);
  k.add('body', box(0.74, 0.5, 0.03), C.dark, bx + 0.85, 0.42, bz + 0.437);
  for (let i = 0; i < 4; i++) k.add('body', box(0.72, 0.012, 0.035), C.steel, bx + 0.85, 0.24 + i * 0.12, bz + 0.44);
  // roof vents and a radar dish
  for (let i = 0; i < 3; i++) {
    k.add('body', rbox(0.2, 0.07, 0.24, 0.02), C.steel, bx + 0.75 + i * 0.27, 1.05, bz - 0.2);
    for (let s = 0; s < 4; s++) k.add('body', box(0.16, 0.012, 0.02), C.dark, bx + 0.75 + i * 0.27, 1.095, bz - 0.29 + s * 0.06);
  }
  const dish = new THREE.SphereGeometry(0.2, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2.6);
  dish.rotateX(Math.PI * 0.85);
  k.add('body', dish, C.white, bx + 0.95, 1.33, bz + 0.12);
  k.add('body', cyl(0.025, 0.2, 8), C.steel, bx + 0.95, 1.05, bz + 0.12);
  // antennas
  k.add('body', cyl(0.012, 0.6, 6), C.steel, bx - 1.25, 1.0, bz - 0.25);
  k.add('body', cyl(0.012, 0.42, 6), C.steel, bx - 1.12, 1.0, bz - 0.3);
  // control tower (back left) with glass band, team cap and comms mast
  const tx = -1.78;
  const tz = -0.95;
  k.add('body', octPrism(0.34, 1.5, 0.025), C.white, tx, 0.15, tz);
  k.add('team', octPrism(0.355, 0.06, 0.01), 0xffffff, tx, 0.62, tz);
  k.add('light', octPrism(0.36, 0.2, 0.012), 0xffffff, tx, 1.42, tz);
  k.add('body', octPrism(0.4, 0.08, 0.02), C.panel, tx, 1.62, tz);
  k.add('team', octPrism(0.41, 0.03, 0.008), 0xffffff, tx, 1.66, tz);
  k.add('body', cyl(0.04, 0.12, 8), C.dark, tx, 1.7, tz);
  k.add('body', cyl(0.022, 0.75, 6, 0.012), C.steel, tx, 1.82, tz);
  for (const h of [2.0, 2.2, 2.38]) k.add('body', box(0.16 - (h - 2) * 0.2, 0.012, 0.012), C.steel, tx, h, tz);
  k.add('blink', new THREE.SphereGeometry(0.05, 10, 8), 0xffffff, tx, 2.6, tz);
  // fuel tanks (right) with team bands, linked by a pipe to the main block
  for (const [x, z] of [
    [1.78, -0.62],
    [1.78, 0.1],
  ] as [number, number][]) {
    k.add('body', tank(0.24, 0.62), C.white, x, 0.15, z);
    k.add('team', cyl(0.247, 0.06, 20), 0xffffff, x, 0.5, z);
    k.add('body', cyl(0.27, 0.05, 20), C.dark, x, 0.15, z);
  }
  k.add('body', pipe([[1.78, 0.3, -0.62], [1.6, 0.3, -1.0], [1.36, 0.36, -1.25]], 0.035), C.steel);
  k.add('body', pipe([[1.78, 0.25, 0.1], [1.55, 0.22, -0.25], [1.55, 0.25, -0.8], [1.36, 0.3, -1.25]], 0.03), C.steel);
  // generator housing (left front) with a grille
  k.add('body', rbox(0.5, 0.36, 0.56, 0.04), C.panel, -1.7, 0.15 + 0.18, 0.45);
  k.add('team', box(0.52, 0.04, 0.58), 0xffffff, -1.7, 0.42, 0.45);
  for (let s = 0; s < 5; s++) k.add('body', box(0.012, 0.22, 0.02), C.dark, -1.84 + s * 0.07, 0.31, 0.735);
  // bollards with lights at the pad entrance (front)
  for (const x of [-0.5, 0.5]) {
    k.add('body', cyl(0.045, 0.16, 10), C.haz, x, 0.15, 1.55);
    k.add('glow', cyl(0.046, 0.03, 10), 0xffffff, x, 0.31, 1.55);
  }
  return k;
}

export interface HQModel {
  group: THREE.Group;
  beacon: THREE.Vector3;
  update(t: number): void;
}

/** Beacon glow position (world units, relative to the HQ origin): the comms mast light. */
export const HQ_BEACON = new THREE.Vector3(-1.78, 2.62, -0.95);

let hqGeos: Partial<Record<Bucket, THREE.BufferGeometry>> | null = null;
const padTex: THREE.Texture[] = [];

export function hqModel(side: 0 | 1): HQModel {
  hqGeos ??= hqKit().build();
  const sm = sideMat(side);
  const g = new THREE.Group();
  const blink = blinkMat(side === 0 ? 0x9cc7ff : 0xffa49c);
  for (const [b, mat] of [
    ['body', body()],
    ['team', sm.team],
    ['glow', sm.glow],
    ['light', windows()],
    ['blink', blink],
  ] as [Bucket, THREE.Material][]) {
    const m = meshOf(hqGeos[b], mat, b === 'body' || b === 'team');
    if (m) g.add(m);
  }
  padTex[side] ??= padTexture(side);
  const decal = new THREE.Mesh(
    new THREE.CircleGeometry(1.08, 48).rotateX(-Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: padTex[side], transparent: true, roughness: 0.7, metalness: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }),
  );
  decal.position.y = 0.192;
  decal.receiveShadow = true;
  decal.renderOrder = 1;
  g.add(decal);
  const r = teamRing(g, 2.62, 2.78, 6.0);
  r.ring.color.setHex(TEAM_HEX[side]);
  r.halo.color.setHex(TEAM_HEX[side]);
  return {
    group: g,
    beacon: HQ_BEACON.clone(),
    update(t) {
      blink.emissiveIntensity = (t * 0.9) % 1 < 0.14 ? 5 : 0.35;
    },
  };
}

// ------------------------------------------------------------------ mining rig

/** Ore derrick: bevelled pump house, tapered lattice tower with drill string, side tank and pipes. */
function rigKit(): Kit {
  const k = new Kit();
  k.add('body', octPrism(1.25, 0.12, 0.03), C.dark);
  k.add('body', octPrism(1.13, 0.022, 0.007), C.deck, 0, 0.115, 0);
  k.add('glow', octPrism(1.275, 0.026, 0.006), 0xffffff, 0, 0.07, 0);
  // pump house
  k.add('body', rbox(0.95, 0.4, 0.78, 0.06), C.white, 0, 0.135 + 0.2, 0);
  k.add('team', rbox(0.97, 0.06, 0.8, 0.025), 0xffffff, 0, 0.55, 0);
  k.add('glow', box(0.7, 0.035, 0.012), 0xffffff, 0, 0.42, 0.392);
  k.add('body', box(0.3, 0.24, 0.02), C.dark, -0.22, 0.27, 0.393);
  k.add('body', box(0.012, 0.36, 0.01), C.steel, 0.12, 0.33, 0.393);
  // derrick: four tapered legs, girders and diagonal braces
  const base = 0.58;
  const top = 2.6;
  const w0 = 0.36;
  const w1 = 0.11;
  const corner = (sx: number, sz: number, y: number): THREE.Vector3 => {
    const f = (y - base) / (top - base);
    const w = w0 + (w1 - w0) * f;
    return new THREE.Vector3(sx * w, y, sz * w);
  };
  const cs: [number, number][] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
  ];
  for (const [sx, sz] of cs) k.add('body', rod(corner(sx, sz, base), corner(sx, sz, top), 0.03, 6), C.steel);
  const levels = [0.95, 1.4, 1.85, 2.3];
  for (const y of levels) {
    for (let i = 0; i < 4; i++) {
      const [ax, az] = cs[i]!;
      const [bx, bz] = cs[(i + 1) % 4]!;
      k.add('body', rod(corner(ax, az, y), corner(bx, bz, y), 0.016, 4), C.steel);
    }
  }
  const ys = [base, ...levels];
  for (let j = 0; j + 1 < ys.length; j++) {
    const y0 = ys[j]!;
    const y1 = ys[j + 1]!;
    for (let i = 0; i < 4; i++) {
      const [ax, az] = cs[i]!;
      const [bx, bz] = cs[(i + 1) % 4]!;
      k.add('body', rod(corner(ax, az, y0), corner(bx, bz, y1), 0.011, 4), C.steel);
    }
  }
  // team banner panels on the derrick
  k.add('team', box(0.34, 0.26, 0.012), 0xffffff, 0, 1.17, corner(1, 1, 1.17).z + 0.01);
  k.add('team', box(0.012, 0.26, 0.34), 0xffffff, corner(1, 1, 1.17).x + 0.01, 1.17, 0);
  // drill string with hazard collars
  k.add('body', cyl(0.045, 2.05, 10), C.panel, 0, 0.58, 0);
  for (const y of [0.85, 1.6, 2.2]) k.add('body', cyl(0.06, 0.05, 10), C.haz, 0, y, 0);
  // crown block and warning lights
  k.add('body', rbox(0.34, 0.12, 0.34, 0.03), C.dark, 0, 2.66, 0);
  k.add('team', rbox(0.36, 0.04, 0.36, 0.012), 0xffffff, 0, 2.74, 0);
  for (const [sx, sz] of cs) k.add('blink', new THREE.SphereGeometry(0.03, 8, 6), 0xffffff, sx * 0.16, 2.79, sz * 0.16);
  // side boom with a hook
  k.add('body', rod(new THREE.Vector3(-0.15, 2.2, 0), new THREE.Vector3(-0.85, 2.05, 0), 0.025, 6), C.haz);
  k.add('body', rod(new THREE.Vector3(-0.85, 2.05, 0), new THREE.Vector3(-0.85, 1.6, 0), 0.006, 4), C.dark);
  k.add('body', rbox(0.08, 0.1, 0.08, 0.02), C.dark, -0.85, 1.56, 0);
  // horizontal tank (right) with a team band, on saddles, piped into the pump house
  const tg = new THREE.CapsuleGeometry(0.17, 0.5, 6, 16).rotateX(Math.PI / 2);
  k.add('body', tg, C.white, 0.82, 0.33, 0.05);
  k.add('team', new THREE.CylinderGeometry(0.175, 0.175, 0.06, 16).rotateX(Math.PI / 2), 0xffffff, 0.82, 0.33, 0.05);
  for (const z of [-0.18, 0.28]) k.add('body', box(0.26, 0.16, 0.05), C.dark, 0.82, 0.2, z);
  k.add('body', pipe([[0.82, 0.48, -0.25], [0.7, 0.62, -0.32], [0.48, 0.5, -0.3]], 0.03), C.steel);
  k.add('body', pipe([[0.65, 0.25, 0.3], [0.55, 0.22, 0.42], [0.3, 0.2, 0.42]], 0.025), C.steel);
  // ore hopper (left)
  k.add('body', cyl(0.22, 0.3, 8, 0.28), C.dark, -0.78, 0.13, -0.25);
  k.add('body', cyl(0.285, 0.04, 8), C.haz, -0.78, 0.43, -0.25);
  return k;
}

export interface RigModel {
  group: THREE.Group;
  crystal: THREE.Mesh;
  ring: THREE.MeshBasicMaterial;
  halo: THREE.MeshBasicMaterial;
  pips: THREE.Mesh[][];
  /** null = neutral grey trims. */
  setSide(side: 0 | 1 | null): void;
  update(t: number): void;
}

export const RIG_CRYSTAL_Y = 2.95;

let rigGeos: Partial<Record<Bucket, THREE.BufferGeometry>> | null = null;
let rigBlink: THREE.MeshStandardMaterial | null = null;

export function rigModel(): RigModel {
  rigGeos ??= rigKit().build();
  rigBlink ??= blinkMat(0xff4a3a);
  const blink = rigBlink;
  const g = new THREE.Group();
  const add = (b: Bucket, mat: THREE.Material): THREE.Mesh | null => {
    const m = meshOf(rigGeos?.[b], mat, b === 'body' || b === 'team');
    if (m) g.add(m);
    return m;
  };
  add('body', body());
  const team = add('team', sideMat(2).team);
  const glow = add('glow', sideMat(2).glow);
  add('blink', blink);
  const crystal = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0x000000, emissive: ORE_HEX, emissiveIntensity: 2.2, flatShading: true, roughness: 1 }),
  );
  crystal.position.y = RIG_CRYSTAL_Y;
  crystal.scale.set(1, 1.5, 1);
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
      g.add(pip);
      pips[side]?.push(pip);
    }
  }
  return {
    group: g,
    crystal,
    ring: r.ring,
    halo: r.halo,
    pips,
    setSide(side) {
      const sm = sideMat(side === null ? 2 : side);
      if (team) team.material = sm.team;
      if (glow) glow.material = sm.glow;
      const c = side === null ? NEUTRAL_HEX : TEAM_HEX[side];
      r.ring.color.setHex(c);
      r.halo.color.setHex(c);
    },
    update(t) {
      blink.emissiveIntensity = (t * 0.7) % 1 < 0.5 ? 2.6 : 0.25;
    },
  };
}
