import * as THREE from 'three';
import { type GameMap, Terrain as T } from '../../sim/map';
import { FX_BOOST } from './fx';

export const MARGIN = 16;
const STEP = 0.5;
export const LAVA_Y = -0.2;

type Pt = [number, number];

interface Crater {
  x: number;
  z: number;
  r: number;
}
interface Ridge {
  ax: number;
  az: number;
  bx: number;
  bz: number;
}
export interface Lava {
  x0: number;
  x1: number;
  a: number;
  b: number;
  half: number;
}
interface Pad {
  x: number;
  z: number;
  r: number;
}

function hash(ix: number, iz: number): number {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

export function vnoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const sx = fx * fx * (3 - 2 * fx);
  const sz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz);
  const b = hash(ix + 1, iz);
  const c = hash(ix, iz + 1);
  const d = hash(ix + 1, iz + 1);
  return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz;
}

export function rng(seed: number): () => number {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function smooth(e0: number, e1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function components(map: GameMap, kind: T): Pt[][] {
  const seen = new Uint8Array(map.w * map.h);
  const out: Pt[][] = [];
  for (let i = 0; i < map.tiles.length; i++) {
    if (seen[i] || map.tiles[i] !== kind) continue;
    const comp: Pt[] = [];
    const stack = [i];
    seen[i] = 1;
    while (stack.length) {
      const j = stack.pop() ?? 0;
      const x = j % map.w;
      const y = (j - x) / map.w;
      comp.push([x, y]);
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ] as const) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= map.w || ny >= map.h) continue;
        const k = ny * map.w + nx;
        if (!seen[k] && map.tiles[k] === kind) {
          seen[k] = 1;
          stack.push(k);
        }
      }
    }
    out.push(comp);
  }
  return out;
}

function findLava(map: GameMap): Lava[] {
  const segs: { x: number; top: number; bot: number }[][] = [];
  let cur: { x: number; top: number; bot: number }[] = [];
  for (let x = 0; x < map.w; x++) {
    let top = -1;
    let bot = -1;
    for (let y = 0; y < map.h; y++) {
      if (map.tiles[y * map.w + x] === T.Lava) {
        if (top < 0) top = y;
        bot = y;
      }
    }
    if (top < 0) {
      if (cur.length) segs.push(cur);
      cur = [];
    } else cur.push({ x, top, bot });
  }
  if (cur.length) segs.push(cur);
  return segs.map((seg) => {
    const n = seg.length;
    let sx = 0;
    let sy = 0;
    let sxx = 0;
    let sxy = 0;
    let sh = 0;
    for (const c of seg) {
      const x = c.x + 0.5;
      const y = (c.top + c.bot + 1) / 2;
      sx += x;
      sy += y;
      sxx += x * x;
      sxy += x * y;
      sh += c.bot + 1 - c.top;
    }
    const den = n * sxx - sx * sx;
    const b = n > 1 && den !== 0 ? (n * sxy - sx * sy) / den : 0;
    const a = (sy - b * sx) / n;
    const f = seg[0];
    const l = seg[n - 1];
    const x0 = (f?.x ?? 0) === 0 ? -MARGIN - 2 : (f?.x ?? 0) + 0.15;
    const x1 = (l?.x ?? 0) === map.w - 1 ? map.w + MARGIN + 2 : (l?.x ?? 0) + 0.85;
    return { x0, x1, a, b, half: (sh / n / 2) * 0.82 };
  });
}

export class TerrainField {
  readonly craters: Crater[] = [];
  readonly ridges: Ridge[] = [];
  readonly lava: Lava[];
  readonly pads: Pad[] = [];
  readonly W: number;
  readonly H: number;
  private grid: Float32Array;
  private gw: number;
  private gh: number;

  constructor(readonly map: GameMap) {
    this.W = map.w;
    this.H = map.h;
    for (const comp of components(map, T.Crater)) {
      let sx = 0;
      let sz = 0;
      for (const [x, y] of comp) {
        sx += x + 0.5;
        sz += y + 0.5;
      }
      this.craters.push({ x: sx / comp.length, z: sz / comp.length, r: Math.sqrt(comp.length / Math.PI) + 0.25 });
    }
    for (const comp of components(map, T.Ridge)) {
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (const [x, y] of comp) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
      const horiz = maxX - minX >= maxY - minY;
      const cz = (minY + maxY) / 2 + 0.5;
      const cx = (minX + maxX) / 2 + 0.5;
      this.ridges.push(horiz ? { ax: minX + 0.3, az: cz, bx: maxX + 0.7, bz: cz } : { ax: cx, az: minY + 0.3, bx: cx, bz: maxY + 0.7 });
    }
    this.lava = findLava(map);
    map.hq.forEach(([x, y]) => this.pads.push({ x: x + 0.5, z: y + 0.5, r: 2.4 }));
    for (const [x, y] of map.rigs) this.pads.push({ x: x + 0.5, z: y + 0.5, r: 1.6 });
    this.gw = Math.round((this.W + 2 * MARGIN) * 4) + 1;
    this.gh = Math.round((this.H + 2 * MARGIN) * 4) + 1;
    this.grid = new Float32Array(this.gw * this.gh);
    for (let j = 0; j < this.gh; j++) for (let i = 0; i < this.gw; i++) this.grid[j * this.gw + i] = this.raw(i / 4 - MARGIN, j / 4 - MARGIN);
  }

  outside(x: number, z: number): number {
    const ox = Math.max(-x, x - this.W, 0);
    const oz = Math.max(-z, z - this.H, 0);
    return Math.hypot(ox, oz);
  }

  lavaDist(x: number, z: number): number {
    let best = Infinity;
    for (const l of this.lava) {
      const cx = Math.max(l.x0, Math.min(l.x1, x));
      const k = 1 / Math.sqrt(1 + l.b * l.b);
      const perp = Math.abs(z - (l.a + l.b * x)) * k;
      const along = Math.abs(x - cx) / k;
      const d = Math.hypot(perp, along) - l.half;
      if (d < best) best = d;
    }
    return best;
  }

  ridgeAmount(x: number, z: number): number {
    let best = 0;
    for (const r of this.ridges) {
      const dx = r.bx - r.ax;
      const dz = r.bz - r.az;
      const len2 = dx * dx + dz * dz;
      const t = Math.max(0, Math.min(1, ((x - r.ax) * dx + (z - r.az) * dz) / len2));
      const d = Math.hypot(x - (r.ax + dx * t), z - (r.az + dz * t));
      const w = 0.95;
      if (d < w) {
        const along = t * Math.sqrt(len2);
        const crest = 1.25 + 0.45 * vnoise(along * 0.9 + r.ax, r.az);
        best = Math.max(best, crest * (1 - d / w));
      }
    }
    return best;
  }

  craterAt(x: number, z: number): number {
    let v = 0;
    for (const c of this.craters) {
      const d = Math.hypot(x - c.x, z - c.z);
      if (d < c.r) v = Math.max(v, 1 - d / c.r);
    }
    return v;
  }

  raw(x: number, z: number): number {
    let h = 0.28 * vnoise(x * 0.3 + 11, z * 0.3 + 7) + 0.12 * vnoise(x * 1.2, z * 1.2) - 0.18;
    const od = this.outside(x, z);
    if (od > 0) h += od * 0.2 + od * 0.16 * vnoise(x * 0.22 + 3, z * 0.22) + Math.max(0, od - 6) * 0.25;
    for (const c of this.craters) {
      const d = Math.hypot(x - c.x, z - c.z);
      if (d > c.r * 2 + 1) continue;
      const depth = 0.9 + 0.35 * c.r;
      if (d < c.r) h -= depth * (1 - (d / c.r) * (d / c.r));
      const k = (d - c.r) / (0.28 * c.r + 0.35);
      h += (0.4 + 0.12 * c.r) * Math.exp(-k * k);
    }
    h += this.ridgeAmount(x, z);
    for (const p of this.pads) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < p.r + 0.8) {
        const t = smooth(p.r + 0.8, p.r, d);
        h = h * (1 - t);
      }
    }
    const ld = this.lavaDist(x, z);
    if (ld < 0.7) {
      const t = smooth(0.7, -0.1, ld);
      h = h * (1 - t) - 0.45 * t;
    }
    return h;
  }

  height(x: number, z: number): number {
    const gx = Math.max(0, Math.min(this.gw - 1.001, (x + MARGIN) * 4));
    const gz = Math.max(0, Math.min(this.gh - 1.001, (z + MARGIN) * 4));
    const i = Math.floor(gx);
    const j = Math.floor(gz);
    const fx = gx - i;
    const fz = gz - j;
    const g = this.grid;
    const a = g[j * this.gw + i] ?? 0;
    const b = g[j * this.gw + i + 1] ?? 0;
    const c = g[(j + 1) * this.gw + i] ?? 0;
    const d = g[(j + 1) * this.gw + i + 1] ?? 0;
    return a + (b - a) * fx + (c - a) * fz + (a - b - c + d) * fx * fz;
  }

  ground(x: number, z: number): number {
    return Math.max(this.height(x, z), LAVA_Y);
  }
}

function lavaMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uTime: { value: 0 } }]),
    fog: true,
    vertexShader: `
      varying vec2 vUv;
      #include <fog_pars_vertex>
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,
    fragmentShader: `
      uniform float uTime;
      uniform float uBoost;
      varying vec2 vUv;
      #include <fog_pars_fragment>
      void main() {
        float u = vUv.x;
        float v = vUv.y;
        float fu = u - uTime * 0.35;
        float w = sin(fu * 0.9 + sin(v * 5.0 + fu * 0.4) * 1.6) + sin(fu * 2.3 + v * 3.0 + sin(fu * 1.1) * 1.2) * 0.6;
        float n = w * 0.3 + 0.5;
        float vein = (1.0 - smoothstep(0.0, 0.09, abs(w - 0.55))) + (1.0 - smoothstep(0.0, 0.07, abs(w + 0.75))) * 0.6;
        float center = 1.0 - abs(v - 0.5) * 2.0;
        vec3 col = mix(vec3(0.7, 0.09, 0.01), vec3(1.0, 0.38, 0.05), clamp(n, 0.0, 1.0) * smoothstep(0.0, 0.55, center));
        float hot = vein * smoothstep(0.15, 0.7, center);
        col += vec3(1.0, 0.7, 0.3) * hot * 0.55;
        // Bright veins cross the bloom threshold and glow; the crust stays crisp.
        col *= 1.0 + (uBoost - 1.0) * (hot * 1.1 + smoothstep(0.6, 1.0, n) * center * 0.35);
        float edge = smoothstep(0.0, 0.2, v) * smoothstep(1.0, 0.8, v);
        col = mix(vec3(0.16, 0.025, 0.01), col, edge);
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`,
  });
}

export interface TerrainBuild {
  group: THREE.Group;
  field: TerrainField;
  update(time: number): void;
}

export function buildTerrain(map: GameMap): TerrainBuild {
  const field = new TerrainField(map);
  const R = rng(4711);
  const x0 = -MARGIN;
  const z0 = -MARGIN;
  const cols = Math.round((field.W + 2 * MARGIN) / STEP);
  const rows = Math.round((field.H + 2 * MARGIN) / STEP);
  const vx = new Float32Array((cols + 1) * (rows + 1));
  const vz = new Float32Array((cols + 1) * (rows + 1));
  const vy = new Float32Array((cols + 1) * (rows + 1));
  for (let j = 0; j <= rows; j++) {
    for (let i = 0; i <= cols; i++) {
      const k = j * (cols + 1) + i;
      let x = x0 + i * STEP;
      let z = z0 + j * STEP;
      const edge = i === 0 || j === 0 || i === cols || j === rows;
      if (!edge) {
        const out = field.outside(x, z);
        const jit = out > 0 ? 0.2 : 0.11;
        x += (R() - 0.5) * jit;
        z += (R() - 0.5) * jit;
      }
      vx[k] = x;
      vz[k] = z;
      vy[k] = field.raw(x, z);
    }
  }
  const triCount = cols * rows * 2;
  const pos = new Float32Array(triCount * 9);
  const col = new Float32Array(triCount * 9);
  const glow = new Float32Array(triCount * 3);
  let p = 0;
  let gi = 0;
  // Warm rust and sand ground, with broad violet patches; ridges read as sandstone, craters as violet shade.
  const base = new THREE.Color(0x8a6656);
  const rock = new THREE.Color(0xc29f86);
  const crater = new THREE.Color(0x4a3440);
  const scorch = new THREE.Color(0x6e2c1e);
  const patch = new THREE.Color(0x6a6488);
  const tmp = new THREE.Color();
  const pushTri = (a: number, b: number, c: number): void => {
    const ax = vx[a] ?? 0;
    const az = vz[a] ?? 0;
    const bx = vx[b] ?? 0;
    const bz = vz[b] ?? 0;
    const cx = vx[c] ?? 0;
    const cz = vz[c] ?? 0;
    const mx = (ax + bx + cx) / 3;
    const mz = (az + bz + cz) / 3;
    const v = 0.9 + R() * 0.16;
    tmp.copy(base);
    const n = Math.sin(mx * 0.11 + Math.sin(mz * 0.07) * 2.0) * Math.sin(mz * 0.13 + mx * 0.03);
    tmp.lerp(patch, Math.max(0, n) * 0.75);
    const ridge = field.ridgeAmount(mx, mz);
    if (ridge > 0.15) tmp.lerp(rock, Math.min(1, ridge));
    const cr = field.craterAt(mx, mz);
    if (cr > 0) tmp.lerp(crater, Math.min(1, cr * 1.6));
    const ld = field.lavaDist(mx, mz);
    if (ld < 1.8) tmp.lerp(scorch, Math.max(0, 1 - ld / 1.8) * 0.8);
    const od = field.outside(mx, mz);
    const dark = od > 0 ? 1 - 0.45 * Math.min(1, od / 8) : 1;
    tmp.multiplyScalar(v * dark);
    for (const k of [a, b, c]) {
      pos[p] = vx[k] ?? 0;
      pos[p + 1] = vy[k] ?? 0;
      pos[p + 2] = vz[k] ?? 0;
      col[p] = tmp.r;
      col[p + 1] = tmp.g;
      col[p + 2] = tmp.b;
      p += 3;
      const d = field.lavaDist(vx[k] ?? 0, vz[k] ?? 0);
      glow[gi++] = d < 0 ? 0.6 : Math.pow(Math.max(0, 1 - d / 1.3), 2) * 0.45;
    }
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = j * (cols + 1) + i;
      const b = a + 1;
      const c = a + cols + 1;
      const d = c + 1;
      if ((i + j) % 2) {
        pushTri(a, c, b);
        pushTri(b, c, d);
      } else {
        pushTri(a, c, d);
        pushTri(a, d, b);
      }
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('glow', new THREE.BufferAttribute(glow, 1));
  geo.computeVertexNormals();
  const glowUniform = { value: 1 };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 0.95, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uGlow = glowUniform;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float glow;\nvarying float vGlow;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvGlow = glow;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying float vGlow;\nuniform float uGlow;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.28, 0.05) * vGlow * uGlow;');
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  const group = new THREE.Group();
  group.add(mesh);

  const lavaMat = lavaMaterial();
  lavaMat.uniforms.uBoost = FX_BOOST;
  for (const l of field.lava) {
    const n = Math.max(2, Math.round((l.x1 - l.x0) / 0.5));
    const k = 1 / Math.sqrt(1 + l.b * l.b);
    const nx = -l.b * k;
    const nz = k;
    const w = l.half + 0.42;
    const lp = new Float32Array((n + 1) * 2 * 3);
    const uv = new Float32Array((n + 1) * 2 * 2);
    const idx: number[] = [];
    for (let i = 0; i <= n; i++) {
      const x = l.x0 + ((l.x1 - l.x0) * i) / n;
      const z = l.a + l.b * x;
      const u = (x - l.x0) / k;
      lp.set([x - nx * w, LAVA_Y, z - nz * w, x + nx * w, LAVA_Y, z + nz * w], i * 6);
      uv.set([u, 0, u, 1], i * 4);
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
    lg.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    lg.setIndex(idx);
    group.add(new THREE.Mesh(lg, lavaMat));
  }

  const rockGeo = new THREE.IcosahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0xa08474, flatShading: true, roughness: 0.9 });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 520);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const s = new THREE.Vector3();
  const v = new THREE.Vector3();
  let n = 0;
  const busy = (x: number, z: number): boolean => field.pads.some((pd) => Math.hypot(pd.x - x, pd.z - z) < pd.r + 0.8);
  for (let tries = 0; tries < 4000 && n < 520; tries++) {
    const x = -MARGIN + R() * (field.W + 2 * MARGIN);
    const z = -MARGIN + R() * (field.H + 2 * MARGIN);
    const od = field.outside(x, z);
    if (od === 0) {
      const t = map.tiles[Math.floor(z) * map.w + Math.floor(x)];
      if (t !== T.Ground || busy(x, z) || field.lavaDist(x, z) < 0.8) continue;
      if (n > 380) continue;
    }
    const sc = od > 0 ? 0.15 + R() * 0.45 : R() < 0.85 ? 0.05 + R() * 0.1 : 0.14 + R() * 0.12;
    e.set(R() * 6, R() * 6, R() * 6);
    q.setFromEuler(e);
    s.set(sc * (0.8 + R() * 0.5), sc * (0.6 + R() * 0.4), sc * (0.8 + R() * 0.5));
    v.set(x, field.raw(x, z) + sc * 0.15, z);
    m.compose(v, q, s);
    rocks.setMatrixAt(n++, m);
  }
  rocks.count = n;
  rocks.castShadow = true;
  rocks.receiveShadow = true;
  group.add(rocks);

  return {
    group,
    field,
    update(time: number) {
      lavaMat.uniforms.uTime!.value = time;
      glowUniform.value = 0.85 + 0.15 * Math.sin(time * 1.7);
    },
  };
}
