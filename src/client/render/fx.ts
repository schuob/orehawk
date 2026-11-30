import * as THREE from 'three';

/**
 * Brightness multiplier shared by the additive effects (glow sprites, beams, sparks).
 * With bloom on it is raised so they cross the bloom threshold and glow; the moon
 * surface stays below it and stays crisp.
 */
export const FX_BOOST = { value: 1 };

function canvasTex(size: number, draw: (g: CanvasRenderingContext2D, s: number) => void): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  if (g) draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function glowTexture(): THREE.Texture {
  return canvasTex(64, (g, s) => {
    const gr = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    gr.addColorStop(0, 'rgba(255,255,255,1)');
    gr.addColorStop(0.2, 'rgba(255,255,255,0.8)');
    gr.addColorStop(0.45, 'rgba(255,255,255,0.25)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, s, s);
  });
}

export function puffTexture(): THREE.Texture {
  return canvasTex(64, (g, s) => {
    const c = s / 2;
    g.filter = 'blur(2px)';
    g.fillStyle = 'rgba(255,255,255,0.9)';
    g.beginPath();
    const n = 7;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = c * (0.62 + 0.18 * Math.sin(i * 2.7 + 1));
      g.lineTo(c + Math.cos(a) * r, c + Math.sin(a) * r);
    }
    g.closePath();
    g.fill();
    g.filter = 'none';
    g.globalCompositeOperation = 'destination-out';
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.beginPath();
    g.moveTo(c, c);
    g.lineTo(c + c * 0.7, c + c * 0.2);
    g.lineTo(c + c * 0.2, c + c * 0.7);
    g.closePath();
    g.fill();
  });
}

const PARTICLE_VS = `
attribute vec3 offset;
attribute float size;
attribute float rot;
attribute vec4 tint;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vUv = uv;
  vTint = tint;
  vec4 mv = modelViewMatrix * vec4(offset, 1.0);
  float c = cos(rot);
  float s = sin(rot);
  vec2 p = vec2(c * position.x - s * position.y, s * position.x + c * position.y);
  mv.xy += p * size;
  gl_Position = projectionMatrix * mv;
}`;

const ADD_FS = `
uniform sampler2D map;
uniform float uBoost;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(t.rgb * vTint.rgb * vTint.a * t.a * uBoost, 1.0);
  #include <colorspace_fragment>
}`;

const ALPHA_FS = `
uniform sampler2D map;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vec4 t = texture2D(map, vUv);
  float a = t.a * vTint.a;
  if (a < 0.01) discard;
  gl_FragColor = vec4(vTint.rgb * mix(0.8, 1.0, t.r), a);
  #include <colorspace_fragment>
}`;

export interface EmitOpts {
  vx?: number;
  vy?: number;
  vz?: number;
  life: number;
  s0: number;
  s1: number;
  color: number;
  alpha?: number;
  grav?: number;
  drag?: number;
  delay?: number;
  spin?: number;
}

export class Particles {
  readonly mesh: THREE.Mesh;
  private cap: number;
  private geo: THREE.InstancedBufferGeometry;
  private aOff: THREE.InstancedBufferAttribute;
  private aSize: THREE.InstancedBufferAttribute;
  private aRot: THREE.InstancedBufferAttribute;
  private aTint: THREE.InstancedBufferAttribute;
  private px: Float32Array;
  private vel: Float32Array;
  private age: Float32Array;
  private life: Float32Array;
  private sz: Float32Array;
  private col: Float32Array;
  private phys: Float32Array;
  private live = 0;
  /** Live particle limit, at most the capacity; lowered in low-effects mode. */
  limit: number;
  private attrs: THREE.InstancedBufferAttribute[];
  private imm = 0;
  private immCap: number;
  private immData: Float32Array;
  private tmpC = new THREE.Color();

  constructor(cap: number, tex: THREE.Texture, additive: boolean, immCap = 256) {
    this.cap = cap;
    this.limit = cap;
    this.immCap = immCap;
    const total = cap + immCap;
    const base = new THREE.PlaneGeometry(1, 1);
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.index = base.index;
    this.geo.setAttribute('position', base.getAttribute('position'));
    this.geo.setAttribute('uv', base.getAttribute('uv'));
    this.aOff = new THREE.InstancedBufferAttribute(new Float32Array(total * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aSize = new THREE.InstancedBufferAttribute(new Float32Array(total), 1).setUsage(THREE.DynamicDrawUsage);
    this.aRot = new THREE.InstancedBufferAttribute(new Float32Array(total), 1).setUsage(THREE.DynamicDrawUsage);
    this.aTint = new THREE.InstancedBufferAttribute(new Float32Array(total * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('offset', this.aOff);
    this.geo.setAttribute('size', this.aSize);
    this.geo.setAttribute('rot', this.aRot);
    this.geo.setAttribute('tint', this.aTint);
    this.attrs = [this.aOff, this.aSize, this.aRot, this.aTint];
    this.geo.instanceCount = 0;
    const mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: tex }, uBoost: FX_BOOST },
      vertexShader: PARTICLE_VS,
      fragmentShader: additive ? ADD_FS : ALPHA_FS,
      transparent: true,
      depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = additive ? 5 : 4;
    this.px = new Float32Array(cap * 3);
    this.vel = new Float32Array(cap * 3);
    this.age = new Float32Array(cap);
    this.life = new Float32Array(cap);
    this.sz = new Float32Array(cap * 3);
    this.col = new Float32Array(cap * 4);
    this.phys = new Float32Array(cap * 2);
    this.immData = new Float32Array(immCap * 8);
  }

  emit(x: number, y: number, z: number, o: EmitOpts): void {
    if (this.live >= this.limit) return;
    const i = this.live++;
    this.px[i * 3] = x;
    this.px[i * 3 + 1] = y;
    this.px[i * 3 + 2] = z;
    this.vel[i * 3] = o.vx ?? 0;
    this.vel[i * 3 + 1] = o.vy ?? 0;
    this.vel[i * 3 + 2] = o.vz ?? 0;
    this.age[i] = -(o.delay ?? 0);
    this.life[i] = o.life;
    this.sz[i * 3] = o.s0;
    this.sz[i * 3 + 1] = o.s1;
    this.sz[i * 3 + 2] = o.spin ?? 0;
    this.tmpC.setHex(o.color);
    this.col[i * 4] = this.tmpC.r;
    this.col[i * 4 + 1] = this.tmpC.g;
    this.col[i * 4 + 2] = this.tmpC.b;
    this.col[i * 4 + 3] = o.alpha ?? 1;
    this.phys[i * 2] = o.grav ?? 0;
    this.phys[i * 2 + 1] = o.drag ?? 0;
  }

  draw(x: number, y: number, z: number, size: number, color: number, alpha: number): void {
    if (this.imm >= this.immCap) return;
    const d = this.immData;
    const k = this.imm++ * 8;
    this.tmpC.setHex(color);
    d[k] = x;
    d[k + 1] = y;
    d[k + 2] = z;
    d[k + 3] = size;
    d[k + 4] = this.tmpC.r;
    d[k + 5] = this.tmpC.g;
    d[k + 6] = this.tmpC.b;
    d[k + 7] = alpha;
  }

  clear(): void {
    this.live = 0;
    this.imm = 0;
  }

  get alive(): number {
    return this.live;
  }

  update(dt: number): void {
    let w = 0;
    const off = this.aOff.array as Float32Array;
    const size = this.aSize.array as Float32Array;
    const rot = this.aRot.array as Float32Array;
    const tint = this.aTint.array as Float32Array;
    let out = 0;
    for (let i = 0; i < this.live; i++) {
      const age = (this.age[i] ?? 0) + dt;
      const life = this.life[i] ?? 1;
      if (age >= life) continue;
      if (w !== i) {
        this.px.copyWithin(w * 3, i * 3, i * 3 + 3);
        this.vel.copyWithin(w * 3, i * 3, i * 3 + 3);
        this.sz.copyWithin(w * 3, i * 3, i * 3 + 3);
        this.col.copyWithin(w * 4, i * 4, i * 4 + 4);
        this.phys.copyWithin(w * 2, i * 2, i * 2 + 2);
        this.life[w] = life;
      }
      this.age[w] = age;
      if (age >= 0) {
        const drag = this.phys[w * 2 + 1] ?? 0;
        const k = drag > 0 ? Math.max(0, 1 - drag * dt) : 1;
        let vx = (this.vel[w * 3] ?? 0) * k;
        let vy = (this.vel[w * 3 + 1] ?? 0) * k - (this.phys[w * 2] ?? 0) * dt;
        let vz = (this.vel[w * 3 + 2] ?? 0) * k;
        const x = (this.px[w * 3] ?? 0) + vx * dt;
        let y = (this.px[w * 3 + 1] ?? 0) + vy * dt;
        const z = (this.px[w * 3 + 2] ?? 0) + vz * dt;
        if (y < 0.02) {
          y = 0.02;
          vx *= 0.5;
          vz *= 0.5;
          vy = 0;
        }
        this.vel[w * 3] = vx;
        this.vel[w * 3 + 1] = vy;
        this.vel[w * 3 + 2] = vz;
        this.px[w * 3] = x;
        this.px[w * 3 + 1] = y;
        this.px[w * 3 + 2] = z;
        const t = age / life;
        const e = 1 - (1 - t) * (1 - t);
        const a = t < 0.12 ? 0.35 + (t / 0.12) * 0.65 : 1 - (t - 0.12) / 0.88;
        off[out * 3] = x;
        off[out * 3 + 1] = y;
        off[out * 3 + 2] = z;
        size[out] = (this.sz[w * 3] ?? 1) + ((this.sz[w * 3 + 1] ?? 1) - (this.sz[w * 3] ?? 1)) * e;
        rot[out] = (this.sz[w * 3 + 2] ?? 0) * age + w;
        tint[out * 4] = this.col[w * 4] ?? 1;
        tint[out * 4 + 1] = this.col[w * 4 + 1] ?? 1;
        tint[out * 4 + 2] = this.col[w * 4 + 2] ?? 1;
        tint[out * 4 + 3] = (this.col[w * 4 + 3] ?? 1) * a;
        out++;
      }
      w++;
    }
    this.live = w;
    const d = this.immData;
    for (let j = 0; j < this.imm; j++) {
      const k = j * 8;
      off[out * 3] = d[k] ?? 0;
      off[out * 3 + 1] = d[k + 1] ?? 0;
      off[out * 3 + 2] = d[k + 2] ?? 0;
      size[out] = d[k + 3] ?? 1;
      rot[out] = 0;
      tint[out * 4] = d[k + 4] ?? 1;
      tint[out * 4 + 1] = d[k + 5] ?? 1;
      tint[out * 4 + 2] = d[k + 6] ?? 1;
      tint[out * 4 + 3] = d[k + 7] ?? 1;
      out++;
    }
    this.imm = 0;
    this.geo.instanceCount = out;
    for (const a of this.attrs) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, out * a.itemSize);
      a.needsUpdate = true;
    }
  }
}

const BEAM_VS = `
attribute vec3 aStart;
attribute vec3 aEnd;
attribute float aWidth;
attribute vec4 aTint;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  vTint = aTint;
  vec4 va = modelViewMatrix * vec4(aStart, 1.0);
  vec4 vb = modelViewMatrix * vec4(aEnd, 1.0);
  vec3 dir = (vb.xyz - va.xyz) + vec3(1e-5, 0.0, 0.0);
  dir /= max(length(dir), 1e-5);
  vec4 p = mix(va, vb, position.x);
  // Widen the beam across the screen: perpendicular to the beam and to the view ray.
  vec3 view = -p.xyz / max(length(p.xyz), 1e-5);
  vec3 side = cross(dir, view) + vec3(0.0, 1e-5, 0.0);
  side /= max(length(side), 1e-5);
  p.xyz += side * position.y * aWidth;
  vUv = vec2(position.x, position.y * 0.5 + 0.5);
  gl_Position = projectionMatrix * p;
}`;

const BEAM_FS = `
uniform float uBoost;
varying vec2 vUv;
varying vec4 vTint;
void main() {
  // With multisampling, varyings are extrapolated at samples just outside the quad,
  // so d can exceed 1. pow() of a negative base is NaN, and bloom would smear one
  // NaN pixel into a black block, so clamp first.
  float e = clamp(1.0 - abs(vUv.y - 0.5) * 2.0, 0.0, 1.0);
  float glow = pow(e, 2.2);
  float core = pow(e, 10.0);
  float u = clamp(vUv.x, 0.0, 1.0);
  float ends = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.94, u);
  vec3 c = vTint.rgb * glow + vec3(1.0, 0.97, 0.88) * core * 1.2;
  gl_FragColor = vec4(c * vTint.a * ends * uBoost, 1.0);
  #include <colorspace_fragment>
}`;

export class Beams {
  readonly mesh: THREE.Mesh;
  private geo: THREE.InstancedBufferGeometry;
  private aS: THREE.InstancedBufferAttribute;
  private aE: THREE.InstancedBufferAttribute;
  private aW: THREE.InstancedBufferAttribute;
  private aT: THREE.InstancedBufferAttribute;
  private attrs: THREE.InstancedBufferAttribute[];
  private n = 0;
  private c = new THREE.Color();

  constructor(private cap: number) {
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, -1, 0, 1, -1, 0, 1, 1, 0, 0, 1, 0]), 3));
    this.geo.setIndex([0, 1, 2, 0, 2, 3]);
    this.aS = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aE = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aW = new THREE.InstancedBufferAttribute(new Float32Array(cap), 1).setUsage(THREE.DynamicDrawUsage);
    this.aT = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('aStart', this.aS);
    this.geo.setAttribute('aEnd', this.aE);
    this.geo.setAttribute('aWidth', this.aW);
    this.geo.setAttribute('aTint', this.aT);
    this.attrs = [this.aS, this.aE, this.aW, this.aT];
    this.geo.instanceCount = 0;
    // DoubleSide: the quad's winding flips with the beam's screen direction.
    const mat = new THREE.ShaderMaterial({ uniforms: { uBoost: FX_BOOST }, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 6;
  }

  add(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, width: number, color: number, alpha: number): void {
    this.c.setHex(color);
    this.addRGB(x1, y1, z1, x2, y2, z2, width, this.c.r, this.c.g, this.c.b, alpha);
  }

  addRGB(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number, width: number, r: number, g: number, b: number, alpha: number): void {
    if (this.n >= this.cap) return;
    const i = this.n++;
    const s = this.aS.array as Float32Array;
    const e = this.aE.array as Float32Array;
    s[i * 3] = x1;
    s[i * 3 + 1] = y1;
    s[i * 3 + 2] = z1;
    e[i * 3] = x2;
    e[i * 3 + 1] = y2;
    e[i * 3 + 2] = z2;
    (this.aW.array as Float32Array)[i] = width;
    const t = this.aT.array as Float32Array;
    t[i * 4] = r;
    t[i * 4 + 1] = g;
    t[i * 4 + 2] = b;
    t[i * 4 + 3] = alpha;
  }

  flush(): void {
    this.geo.instanceCount = this.n;
    for (const a of this.attrs) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, Math.max(1, this.n) * a.itemSize);
      a.needsUpdate = true;
    }
    this.n = 0;
  }
}

const BAR_VS = `
attribute vec3 aPos;
attribute vec4 aRect;
attribute vec4 aTint;
varying vec4 vTint;
void main() {
  vTint = aTint;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  mv.xy += aRect.xy + position.xy * aRect.zw;
  gl_Position = projectionMatrix * mv;
}`;

const BAR_FS = `
varying vec4 vTint;
void main() {
  gl_FragColor = vTint;
  #include <colorspace_fragment>
}`;

export class Bars {
  readonly mesh: THREE.Mesh;
  private geo: THREE.InstancedBufferGeometry;
  private aP: THREE.InstancedBufferAttribute;
  private aR: THREE.InstancedBufferAttribute;
  private aT: THREE.InstancedBufferAttribute;
  private attrs: THREE.InstancedBufferAttribute[];
  private n = 0;
  private c = new THREE.Color();

  constructor(private cap: number) {
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3));
    this.geo.setIndex([0, 1, 2, 0, 2, 3]);
    this.aP = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aR = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.aT = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('aPos', this.aP);
    this.geo.setAttribute('aRect', this.aR);
    this.geo.setAttribute('aTint', this.aT);
    this.attrs = [this.aP, this.aR, this.aT];
    const mat = new THREE.ShaderMaterial({ vertexShader: BAR_VS, fragmentShader: BAR_FS, transparent: true, depthTest: false, depthWrite: false });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 10;
  }

  add(x: number, y: number, z: number, ox: number, oy: number, w: number, h: number, color: number, alpha = 1): void {
    if (this.n >= this.cap) return;
    const i = this.n++;
    const p = this.aP.array as Float32Array;
    const r = this.aR.array as Float32Array;
    p[i * 3] = x;
    p[i * 3 + 1] = y;
    p[i * 3 + 2] = z;
    r[i * 4] = ox;
    r[i * 4 + 1] = oy;
    r[i * 4 + 2] = w;
    r[i * 4 + 3] = h;
    this.c.setHex(color);
    const t = this.aT.array as Float32Array;
    t[i * 4] = this.c.r;
    t[i * 4 + 1] = this.c.g;
    t[i * 4 + 2] = this.c.b;
    t[i * 4 + 3] = alpha;
  }

  bar(x: number, y: number, z: number, w: number, pct: number, color: number): void {
    const h = 0.09;
    this.add(x, y, z, -w / 2 - 0.03, -0.03, w + 0.06, h + 0.06, 0x0b0b12, 0.85);
    this.add(x, y, z, -w / 2, 0, w * Math.max(0, Math.min(1, pct)), h, color, 1);
  }

  flush(): void {
    this.geo.instanceCount = this.n;
    for (const a of this.attrs) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, Math.max(1, this.n) * a.itemSize);
      a.needsUpdate = true;
    }
    this.n = 0;
  }
}

/**
 * Hot sparks drawn as short streaks along their velocity, through the shared
 * beam renderer, so they stay sharp at any resolution. Fixed pool, no
 * per-frame allocation.
 */
export class Sparks {
  private p: Float32Array;
  private v: Float32Array;
  private a: Float32Array;
  private c: Float32Array;
  private n = 0;
  limit: number;
  private tmp = new THREE.Color();

  constructor(private cap: number) {
    this.limit = cap;
    this.p = new Float32Array(cap * 3);
    this.v = new Float32Array(cap * 3);
    // age, life, floor, width
    this.a = new Float32Array(cap * 4);
    this.c = new Float32Array(cap * 3);
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, life: number, color: number, floor: number, width = 0.07): void {
    if (this.n >= this.limit) return;
    const i = this.n++;
    this.p[i * 3] = x;
    this.p[i * 3 + 1] = y;
    this.p[i * 3 + 2] = z;
    this.v[i * 3] = vx;
    this.v[i * 3 + 1] = vy;
    this.v[i * 3 + 2] = vz;
    this.a[i * 4] = 0;
    this.a[i * 4 + 1] = life;
    this.a[i * 4 + 2] = floor;
    this.a[i * 4 + 3] = width;
    this.tmp.setHex(color);
    this.c[i * 3] = this.tmp.r;
    this.c[i * 3 + 1] = this.tmp.g;
    this.c[i * 3 + 2] = this.tmp.b;
  }

  /** A radial burst of n sparks. */
  burst(x: number, y: number, z: number, n: number, speed: number, up: number, color: number, floor: number, life = 0.4): void {
    for (let k = 0; k < n; k++) {
      const ang = Math.random() * Math.PI * 2;
      const sp = speed * (0.45 + Math.random() * 0.75);
      this.emit(x, y, z, Math.cos(ang) * sp, up * (0.3 + Math.random()), Math.sin(ang) * sp, life * (0.6 + Math.random() * 0.6), color, floor);
    }
  }

  clear(): void {
    this.n = 0;
  }

  get alive(): number {
    return this.n;
  }

  update(dt: number, beams: Beams): void {
    let w = 0;
    const { p, v, a, c } = this;
    for (let i = 0; i < this.n; i++) {
      const age = (a[i * 4] ?? 0) + dt;
      const life = a[i * 4 + 1] ?? 1;
      if (age >= life) continue;
      if (w !== i) {
        p.copyWithin(w * 3, i * 3, i * 3 + 3);
        v.copyWithin(w * 3, i * 3, i * 3 + 3);
        a.copyWithin(w * 4, i * 4, i * 4 + 4);
        c.copyWithin(w * 3, i * 3, i * 3 + 3);
      }
      a[w * 4] = age;
      const k = Math.max(0, 1 - 1.6 * dt);
      let vx = (v[w * 3] ?? 0) * k;
      let vy = (v[w * 3 + 1] ?? 0) * k - 11 * dt;
      let vz = (v[w * 3 + 2] ?? 0) * k;
      let x = (p[w * 3] ?? 0) + vx * dt;
      let y = (p[w * 3 + 1] ?? 0) + vy * dt;
      let z = (p[w * 3 + 2] ?? 0) + vz * dt;
      const floor = a[w * 4 + 2] ?? 0;
      if (y < floor) {
        y = floor;
        vy = Math.abs(vy) * 0.3;
        vx *= 0.55;
        vz *= 0.55;
      }
      v[w * 3] = vx;
      v[w * 3 + 1] = vy;
      v[w * 3 + 2] = vz;
      p[w * 3] = x;
      p[w * 3 + 1] = y;
      p[w * 3 + 2] = z;
      const t = age / life;
      const fade = 1 - t * t;
      // Streak length follows speed, with a minimum so slow sparks still read.
      const st = 0.028;
      let tx = vx * st;
      let ty = vy * st;
      let tz = vz * st;
      const len = Math.hypot(tx, ty, tz);
      if (len < 0.05) {
        const s = len > 1e-4 ? 0.05 / len : 0;
        tx *= s;
        ty *= s;
        tz = len > 1e-4 ? tz * s : 0.05;
      }
      // Cools from white-hot to its colour.
      const hot = Math.max(0, 1 - t * 2.2);
      const cr = (c[w * 3] ?? 1) + (1 - (c[w * 3] ?? 1)) * hot;
      const cg = (c[w * 3 + 1] ?? 1) + (1 - (c[w * 3 + 1] ?? 1)) * hot;
      const cb = (c[w * 3 + 2] ?? 1) + (1 - (c[w * 3 + 2] ?? 1)) * hot;
      x -= tx * 0.5;
      y -= ty * 0.5;
      z -= tz * 0.5;
      beams.addRGB(x - tx, y - ty, z - tz, x + tx, y + ty, z + tz, (a[w * 4 + 3] ?? 0.07) * (0.6 + 0.4 * fade), cr, cg, cb, fade);
      w++;
    }
    this.n = w;
  }
}

/**
 * Explosion debris: solid low-poly chunks that tumble, arc, bounce and settle,
 * trailing embers and smoke while hot. One instanced draw call.
 */
export class Debris {
  readonly mesh: THREE.InstancedMesh;
  private p: Float32Array;
  private v: Float32Array;
  private r: Float32Array;
  private s: Float32Array;
  private a: Float32Array;
  private n = 0;
  limit: number;
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private e = new THREE.Euler();
  private pos = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private col = new THREE.Color();
  private cols: Float32Array;

  /**
   * cubes: voxel-cube chunks of equal sides (for the pixel layer) instead of
   * irregular rock shards.
   */
  constructor(
    private cap: number,
    private glow: Particles,
    private smoke: Particles,
    private cubes = false,
  ) {
    this.limit = cap;
    let geo: THREE.BufferGeometry;
    if (cubes) geo = new THREE.BoxGeometry(1, 1, 1);
    else {
      geo = new THREE.IcosahedronGeometry(1, 0);
      // Squash it into an irregular shard.
      const pos = geo.getAttribute('position');
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        const k = 0.75 + 0.35 * Math.abs(Math.sin(x * 3.1 + y * 1.7 + z * 2.3));
        pos.setXYZ(i, x * k, y * k * 0.7, z * k);
      }
      geo.computeVertexNormals();
    }
    const mat = new THREE.MeshStandardMaterial({ flatShading: true, roughness: 0.75, metalness: 0.2 });
    this.mesh = new THREE.InstancedMesh(geo, mat, cap);
    this.mesh.setColorAt(0, this.col);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.p = new Float32Array(cap * 3);
    this.v = new Float32Array(cap * 3);
    // rotation x,y,z + spin x,y,z
    this.r = new Float32Array(cap * 6);
    // size x,y,z
    this.s = new Float32Array(cap * 3);
    // age, life, floor, hot (seconds of ember trail left), lastTrail
    this.a = new Float32Array(cap * 5);
    this.cols = new Float32Array(cap * 3);
  }

  emit(x: number, y: number, z: number, vx: number, vy: number, vz: number, size: number, color: number, floor: number, hot: number): void {
    if (this.n >= this.limit) return;
    const i = this.n++;
    this.p[i * 3] = x;
    this.p[i * 3 + 1] = y;
    this.p[i * 3 + 2] = z;
    this.v[i * 3] = vx;
    this.v[i * 3 + 1] = vy;
    this.v[i * 3 + 2] = vz;
    for (let k = 0; k < 3; k++) {
      this.r[i * 6 + k] = Math.random() * 6.28;
      this.r[i * 6 + 3 + k] = (Math.random() - 0.5) * 16;
    }
    if (this.cubes) {
      const k = size * (0.8 + Math.random() * 0.4);
      this.s[i * 3] = this.s[i * 3 + 1] = this.s[i * 3 + 2] = k;
    } else {
      this.s[i * 3] = size * (0.7 + Math.random() * 0.6);
      this.s[i * 3 + 1] = size * (0.6 + Math.random() * 0.5);
      this.s[i * 3 + 2] = size * (0.7 + Math.random() * 0.6);
    }
    this.a[i * 5] = 0;
    this.a[i * 5 + 1] = 1.6 + Math.random() * 1.1;
    this.a[i * 5 + 2] = floor;
    this.a[i * 5 + 3] = hot;
    this.a[i * 5 + 4] = 0;
    this.col.setHex(color);
    this.cols[i * 3] = this.col.r;
    this.cols[i * 3 + 1] = this.col.g;
    this.cols[i * 3 + 2] = this.col.b;
  }

  clear(): void {
    this.n = 0;
    this.mesh.count = 0;
  }

  get alive(): number {
    return this.n;
  }

  update(dt: number): void {
    const { p, v, r, s, a, cols } = this;
    let w = 0;
    for (let i = 0; i < this.n; i++) {
      const age = (a[i * 5] ?? 0) + dt;
      const life = a[i * 5 + 1] ?? 1;
      if (age >= life) continue;
      if (w !== i) {
        p.copyWithin(w * 3, i * 3, i * 3 + 3);
        v.copyWithin(w * 3, i * 3, i * 3 + 3);
        r.copyWithin(w * 6, i * 6, i * 6 + 6);
        s.copyWithin(w * 3, i * 3, i * 3 + 3);
        a.copyWithin(w * 5, i * 5, i * 5 + 5);
        cols.copyWithin(w * 3, i * 3, i * 3 + 3);
      }
      a[w * 5] = age;
      let vx = v[w * 3] ?? 0;
      let vy = (v[w * 3 + 1] ?? 0) - 15 * dt;
      let vz = v[w * 3 + 2] ?? 0;
      const x = (p[w * 3] ?? 0) + vx * dt;
      let y = (p[w * 3 + 1] ?? 0) + vy * dt;
      const z = (p[w * 3 + 2] ?? 0) + vz * dt;
      const sy = s[w * 3 + 1] ?? 0.1;
      const floor = (a[w * 5 + 2] ?? 0) + sy * 0.6;
      let spinK = 1;
      if (y < floor) {
        y = floor;
        if (vy < -1.6) {
          vy = -vy * 0.32;
          vx *= 0.55;
          vz *= 0.55;
          spinK = 0.5;
        } else {
          vy = 0;
          vx *= Math.max(0, 1 - 8 * dt);
          vz *= Math.max(0, 1 - 8 * dt);
          spinK = Math.max(0, 1 - 10 * dt);
        }
      }
      v[w * 3] = vx;
      v[w * 3 + 1] = vy;
      v[w * 3 + 2] = vz;
      p[w * 3] = x;
      p[w * 3 + 1] = y;
      p[w * 3 + 2] = z;
      for (let k = 0; k < 3; k++) {
        const sp = (r[w * 6 + 3 + k] ?? 0) * spinK;
        r[w * 6 + 3 + k] = sp;
        r[w * 6 + k] = (r[w * 6 + k] ?? 0) + sp * dt;
      }
      // Trail embers and smoke while hot and moving.
      const hot = (a[w * 5 + 3] ?? 0) - dt;
      a[w * 5 + 3] = hot;
      if (hot > 0 && age - (a[w * 5 + 4] ?? 0) > 0.045) {
        a[w * 5 + 4] = age;
        this.glow.emit(x, y, z, { life: 0.35, s0: 0.32, s1: 0.06, color: 0xff9a3a, alpha: 0.9 });
        if (age > 0.08) this.smoke.emit(x, y, z, { vy: 0.4, life: 0.7, s0: 0.18, s1: 0.55, color: 0x2c2a32, alpha: 0.55, spin: 1 });
      }
      const shrink = Math.min(1, (life - age) / 0.35);
      this.e.set(r[w * 6] ?? 0, r[w * 6 + 1] ?? 0, r[w * 6 + 2] ?? 0);
      this.q.setFromEuler(this.e);
      this.pos.set(x, y, z);
      this.sc.set((s[w * 3] ?? 0.1) * shrink, sy * shrink, (s[w * 3 + 2] ?? 0.1) * shrink);
      this.m4.compose(this.pos, this.q, this.sc);
      this.mesh.setMatrixAt(w, this.m4);
      // Glows ember-orange while hot, then cools to its own colour.
      const h = Math.max(0, Math.min(1, hot * 1.5));
      this.col.setRGB((cols[w * 3] ?? 0.2) + 1.6 * h, (cols[w * 3 + 1] ?? 0.2) + 0.45 * h, cols[w * 3 + 2] ?? 0.2);
      this.mesh.setColorAt(w, this.col);
      w++;
    }
    this.n = w;
    const m = this.mesh;
    m.count = w;
    m.instanceMatrix.clearUpdateRanges();
    m.instanceMatrix.addUpdateRange(0, Math.max(1, w) * 16);
    m.instanceMatrix.needsUpdate = true;
    if (m.instanceColor) {
      m.instanceColor.clearUpdateRanges();
      m.instanceColor.addUpdateRange(0, Math.max(1, w) * 3);
      m.instanceColor.needsUpdate = true;
    }
  }
}
