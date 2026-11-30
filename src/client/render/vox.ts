import * as THREE from 'three';

/*
 * Voxel models for Orehawk: a tiny voxel set, a face-culling mesher and the
 * shared team material. Units, the craft and buildings are built from cubes on
 * one grid with a small palette, shaded in three hard bands, and drawn through
 * the half-resolution pixel layer (pixel-pass.ts).
 */

/** Edge length of one voxel in model space (before the game's US=1.45 unit scale). */
export const V = 0.065;

/** Shared palette: 8 neutrals/accents + a 3-shade team ramp. */
export const PAL: Record<string, number> = {
  hull: 0xd8d2c4, // warm off-white armour
  hullD: 0xa59f93, // shaded / worn armour
  steel: 0x7c7f8e, // bare metal
  steelD: 0x4a4c59, // dark metal
  rubber: 0x24242c, // tyres, treads
  haz: 0xe8a33a, // hazard amber (drill, jacks)
  glass: 0x6fd6ff, // canopies, sensors (glows)
  lamp: 0xfff1c2, // lights (glows)
};

export const TEAM_RAMP: [number, number, number][] = [
  [0x1e4aa0, 0x3d8bff, 0x9cc7ff],
  [0x9a1c15, 0xff3b30, 0xffa49c],
];
/** Unowned structures (mining rigs) use a grey ramp in the team slots. Side index 2. */
export const NEUTRAL_RAMP: [number, number, number] = [0x55525e, 0x8f8b9a, 0xc8c4cf];
export const RAMPS: [number, number, number][] = [TEAM_RAMP[0]!, TEAM_RAMP[1]!, NEUTRAL_RAMP];
/** Side index for the team material: 0 blue, 1 red, 2 neutral. */
export type SideIx = 0 | 1 | 2;

/**
 * Emissive strengths, tuned for the game's bloom (threshold 1.0 in linear HDR): glass sits just under the
 * threshold (reads as lit, no halo); lamps and tips cross it a little (pin-point glow).
 */
const EMIT: Record<string, number> = { glass: 0.2, lamp: 0.9, tip: 1.4 };

export class Vox {
  readonly m = new Map<string, string>();
  set(x: number, y: number, z: number, c: string): this {
    this.m.set(`${x},${y},${z}`, c);
    return this;
  }
  del(x: number, y: number, z: number): this {
    this.m.delete(`${x},${y},${z}`);
    return this;
  }
  get(x: number, y: number, z: number): string | undefined {
    return this.m.get(`${x},${y},${z}`);
  }
  box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: string): this {
    for (let x = Math.min(x0, x1); x <= Math.max(x0, x1); x++)
      for (let y = Math.min(y0, y1); y <= Math.max(y0, y1); y++)
        for (let z = Math.min(z0, z1); z <= Math.max(z0, z1); z++) this.set(x, y, z, c);
    return this;
  }
  /** box plus its mirror across the z=0 plane (voxel z -> -1-z). */
  boxM(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, c: string): this {
    this.box(x0, y0, z0, x1, y1, z1, c);
    return this.box(x0, y0, -1 - z0, x1, y1, -1 - z1, c);
  }
  setM(x: number, y: number, z: number, c: string): this {
    this.set(x, y, z, c);
    return this.set(x, y, -1 - z, c);
  }
  delM(x: number, y: number, z: number): this {
    this.del(x, y, z);
    return this.del(x, y, -1 - z);
  }
  get count(): number {
    return this.m.size;
  }
}

function hash3(x: number, y: number, z: number): number {
  let h = Math.imul(x + 101, 374761393) ^ Math.imul(y + 211, 668265263) ^ Math.imul(z + 307, 2147483647);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

const FACES: { d: [number, number, number]; c: [number, number, number][] }[] = [
  { d: [1, 0, 0], c: [[1, 0, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1]] },
  { d: [-1, 0, 0], c: [[0, 0, 1], [0, 1, 1], [0, 1, 0], [0, 0, 0]] },
  { d: [0, 1, 0], c: [[0, 1, 1], [1, 1, 1], [1, 1, 0], [0, 1, 0]] },
  { d: [0, -1, 0], c: [[0, 0, 0], [1, 0, 0], [1, 0, 1], [0, 0, 1]] },
  { d: [0, 0, 1], c: [[1, 0, 1], [1, 1, 1], [0, 1, 1], [0, 0, 1]] },
  { d: [0, 0, -1], c: [[0, 0, 0], [0, 1, 0], [1, 1, 0], [1, 0, 0]] },
];

/**
 * Team-agnostic voxel geometry. Team voxels (T0/T1/T2/tip/Tg) store a ramp index in `shade`
 * and only a brightness multiplier in `color`; the material picks the ramp colour per side.
 * One geometry therefore serves blue, red and neutral (rigs), and instanced meshes can mix sides.
 * Attributes: position, normal, color, shade (-1 fixed | 0..2 ramp), emit (emissive strength).
 */
export interface BuildOpts {
  /** Voxel edge length in output units (default V, i.e. model space before the unit scale). */
  size?: number;
  /** Offset in voxels applied to every voxel (moves the pivot). */
  offset?: [number, number, number];
  /** Override every colour (silhouette renders). */
  flat?: number;
}

const TEAM_CODE: Record<string, [number, number]> = { T0: [0, 0], T1: [1, 0], T2: [2, 0], tip: [2, 1.4], Tg: [2, 0.55], Tb: [1, 0.9] };

export function voxBuild(v: Vox, o: BuildOpts = {}): THREE.BufferGeometry {
  const s = o.size ?? V;
  const [ox, oy, oz] = o.offset ?? [0, 0, 0];
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const shd: number[] = [];
  const emi: number[] = [];
  const c = new THREE.Color();
  for (const [k, key] of v.m) {
    const [x, y, z] = k.split(',').map(Number) as [number, number, number];
    const team = TEAM_CODE[key];
    let hex = 0xffffff;
    let shade = -1;
    let em = 0;
    if (o.flat !== undefined) hex = o.flat;
    else if (team) {
      shade = team[0];
      em = team[1];
    } else if (key === 'treadA') hex = 0x2c2c35;
    else if (key === 'treadB') hex = 0x3d3d48;
    else {
      hex = PAL[key] ?? 0xff00ff;
      em = EMIT[key] ?? 0;
    }
    for (const f of FACES) {
      const [dx, dy, dz] = f.d;
      if (v.get(x + dx, y + dy, z + dz) !== undefined) continue;
      c.setHex(hex);
      if (o.flat === undefined) {
        c.multiplyScalar(0.95 + hash3(x, y, z) * 0.08);
        if (dy === 1) {
          const rim = !v.get(x + 1, y, z) || !v.get(x - 1, y, z) || !v.get(x, y, z + 1) || !v.get(x, y, z - 1);
          if (rim) c.multiplyScalar(1.16);
        }
        if (dy === 0 && !v.get(x, y - 1, z)) c.multiplyScalar(0.85);
      }
      const quad = f.c.map(([a, b, d]) => [(x + a + ox) * s, (y + b + oy) * s, (z + d + oz) * s]);
      for (const i of [0, 1, 2, 0, 2, 3]) {
        const p = quad[i]!;
        pos.push(p[0]!, p[1]!, p[2]!);
        nor.push(dx, dy, dz);
        col.push(c.r, c.g, c.b);
        shd.push(shade);
        emi.push(em);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setAttribute('shade', new THREE.Float32BufferAttribute(shd, 1));
  g.setAttribute('emit', new THREE.Float32BufferAttribute(emi, 1));
  return g;
}

export interface TeamMaterial {
  material: THREE.MeshToonMaterial;
  setSide(side: SideIx): void;
}

/**
 * Stepped-shading voxel material that colours team voxels from the ramp of its side.
 * instanced: the side comes from a per-instance `iSide` float attribute instead of the uniform,
 * so one InstancedMesh draws both teams (keeps unit draw calls at 6), and a per-instance
 * `aFlash` (0..1) adds the damage flash (white fading to red). Non-instanced models flash
 * through the material's emissive colour instead.
 */
export function voxTeamMaterial(o: { side?: SideIx; instanced?: boolean } = {}): TeamMaterial {
  const uSide = { value: o.side ?? 0 };
  const uRamp = { value: RAMPS.flat().map((h) => new THREE.Color(h)) };
  const m = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: gradientMap() });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uSide = uSide;
    sh.uniforms.uRamp = uRamp;
    sh.vertexShader = sh.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
attribute float shade;
attribute float emit;
#ifdef USE_INSTANCING
attribute float iSide;
attribute float aFlash;
#else
uniform float uSide;
#endif
varying float vShade;
varying float vEmit;
varying float vSide;
varying float vFlash;`,
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
vShade = shade;
vEmit = emit;
#ifdef USE_INSTANCING
vSide = iSide;
vFlash = aFlash;
#else
vSide = uSide;
vFlash = 0.0;
#endif`,
      );
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRamp[9];\nvarying float vShade;\nvarying float vEmit;\nvarying float vSide;\nvarying float vFlash;')
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
if (vShade > -0.5) diffuseColor.rgb = uRamp[int(vSide + 0.5) * 3 + int(vShade + 0.5)] * vColor.rgb;`,
      )
      .replace(
        '#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vEmit + mix(vec3(1.0, 0.18, 0.1), vec3(1.0, 0.95, 0.9), vFlash) * vFlash * 1.6;',
      );
  };
  m.customProgramCacheKey = () => (o.instanced ? 'voxteam-i' : 'voxteam');
  return {
    material: m,
    setSide(side: SideIx) {
      uSide.value = side;
    },
  };
}

let grad: THREE.DataTexture | null = null;
function gradientMap(): THREE.DataTexture {
  if (grad) return grad;
  // 3 hard light bands -> stepped, pixel-art style shading.
  const d = new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]);
  grad = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  grad.minFilter = grad.magFilter = THREE.NearestFilter;
  grad.needsUpdate = true;
  return grad;
}
