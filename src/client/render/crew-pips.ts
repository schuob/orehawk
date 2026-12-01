import * as THREE from 'three';
import { CAPTURE_CREWS } from '../../sim/config';

/*
 * Rig crew counter: a chunky pill of pips floating above a rig, one pip per crew slot.
 * Filled pips in the team colour are drone crews inside; outlined pips are free slots
 * (the rig changes hands when all of them fill). Drawn like the health bars: camera-facing
 * quads in view space on the full-res effects layer, depth test off, so the rig roof never
 * hides them. One draw call for every rig; the art is a small canvas atlas.
 */

/** Slots per row: the crews it takes to capture a rig. */
export const CREW_SLOTS = CAPTURE_CREWS;

const CELL_W = 64 + CREW_SLOTS * 48;
const CELL_H = 80;
/** Atlas cells: (side 0..1) * (CREW_SLOTS + 1) + filled count, then one neutral empty row. */
const CELLS = 2 * (CREW_SLOTS + 1) + 1;
export const NEUTRAL_EMPTY = CELLS - 1;

export function crewCell(side: 0 | 1, filled: number): number {
  const n = Number.isFinite(filled) ? Math.max(0, Math.min(CREW_SLOTS, Math.round(filled))) : 0;
  return side * (CREW_SLOTS + 1) + n;
}

/** Pill width over height, so callers can size the quad without stretching the art. */
export const CREW_ASPECT = CELL_W / CELL_H;

const FILL = ['#3d8bff', '#ff3b30'] as const;
const HI = ['#9cc7ff', '#ffa49c'] as const;
const INK = '#120f22';
const NEUTRAL = '#c8c4cf';

function drawRow(g: CanvasRenderingContext2D, y0: number, side: 0 | 1 | null, filled: number): void {
  // Pill: dark glass with the HUD's white rim and a darker ledge underneath.
  const px = 6;
  const py = y0 + 10;
  const pw = CELL_W - 12;
  const ph = CELL_H - 24;
  const r = ph / 2;
  g.fillStyle = 'rgba(10,8,24,0.55)';
  g.beginPath();
  g.roundRect(px, py + 5, pw, ph, r);
  g.fill();
  const gr = g.createLinearGradient(0, py, 0, py + ph);
  gr.addColorStop(0, 'rgba(58,52,96,0.95)');
  gr.addColorStop(1, 'rgba(24,20,44,0.96)');
  g.fillStyle = gr;
  g.beginPath();
  g.roundRect(px, py, pw, ph, r);
  g.fill();
  g.lineWidth = 5;
  g.strokeStyle = 'rgba(255,255,255,0.9)';
  g.stroke();
  const cy = py + ph / 2;
  for (let i = 0; i < CREW_SLOTS; i++) {
    const cx = 32 + 24 + i * 48;
    const rr = 15;
    if (side !== null && i < filled) {
      g.fillStyle = FILL[side];
      g.beginPath();
      g.arc(cx, cy, rr, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 5;
      g.strokeStyle = INK;
      g.stroke();
      // a light cap on top, like the HUD's chunky buttons
      g.fillStyle = HI[side];
      g.beginPath();
      g.ellipse(cx - 2, cy - 6, 7, 4, -0.3, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = 'rgba(8,6,18,0.7)';
      g.beginPath();
      g.arc(cx, cy, rr - 2, 0, Math.PI * 2);
      g.fill();
      g.lineWidth = 4;
      g.strokeStyle = side === null ? NEUTRAL : HI[side];
      g.globalAlpha = 0.8;
      g.stroke();
      g.globalAlpha = 1;
    }
  }
}

function atlas(): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = CELL_W;
  c.height = CELL_H * CELLS;
  const g = c.getContext('2d');
  if (g) {
    for (const side of [0, 1] as const) for (let n = 0; n <= CREW_SLOTS; n++) drawRow(g, crewCell(side, n) * CELL_H, side, n);
    drawRow(g, NEUTRAL_EMPTY * CELL_H, null, 0);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  // Cells carry transparent margins, so mip levels don't bleed between rows at normal zoom.
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

const VS = `
attribute vec3 aPos;
attribute vec4 aRect;
attribute vec2 aCell;
varying vec2 vUv;
varying float vAlpha;
void main() {
  vUv = vec2(position.x, 1.0 - (aCell.x + 1.0 - position.y) / ${CELLS.toFixed(1)});
  vAlpha = aCell.y;
  vec4 mv = modelViewMatrix * vec4(aPos, 1.0);
  mv.xy += aRect.xy + position.xy * aRect.zw;
  gl_Position = projectionMatrix * mv;
}`;

const FS = `
uniform sampler2D map;
varying vec2 vUv;
varying float vAlpha;
void main() {
  vec4 c = texture2D(map, vUv);
  gl_FragColor = vec4(c.rgb, c.a * vAlpha);
  #include <colorspace_fragment>
}`;

export class CrewPips {
  readonly mesh: THREE.Mesh;
  private geo: THREE.InstancedBufferGeometry;
  private aP: THREE.InstancedBufferAttribute;
  private aR: THREE.InstancedBufferAttribute;
  private aC: THREE.InstancedBufferAttribute;
  private n = 0;

  constructor(private cap: number) {
    this.geo = new THREE.InstancedBufferGeometry();
    this.geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3));
    this.geo.setIndex([0, 1, 2, 0, 2, 3]);
    this.aP = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3).setUsage(THREE.DynamicDrawUsage);
    this.aR = new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4).setUsage(THREE.DynamicDrawUsage);
    this.aC = new THREE.InstancedBufferAttribute(new Float32Array(cap * 2), 2).setUsage(THREE.DynamicDrawUsage);
    this.geo.setAttribute('aPos', this.aP);
    this.geo.setAttribute('aRect', this.aR);
    this.geo.setAttribute('aCell', this.aC);
    const mat = new THREE.ShaderMaterial({ uniforms: { map: { value: atlas() } }, vertexShader: VS, fragmentShader: FS, transparent: true, depthTest: false, depthWrite: false });
    this.mesh = new THREE.Mesh(this.geo, mat);
    this.mesh.frustumCulled = false;
    // Above the health bars (10), below the pick-up ring and key cap (50+).
    this.mesh.renderOrder = 12;
  }

  /** One pill centred at view-space offset (0, oy) from the anchor, h world units tall. */
  add(x: number, y: number, z: number, oy: number, h: number, cell: number, alpha = 1): void {
    if (this.n >= this.cap) return;
    if (!Number.isFinite(x + y + z + oy + h + alpha)) return;
    const i = this.n++;
    const w = h * CREW_ASPECT;
    const p = this.aP.array as Float32Array;
    p[i * 3] = x;
    p[i * 3 + 1] = y;
    p[i * 3 + 2] = z;
    const r = this.aR.array as Float32Array;
    r[i * 4] = -w / 2;
    r[i * 4 + 1] = oy - h / 2;
    r[i * 4 + 2] = w;
    r[i * 4 + 3] = h;
    const c = this.aC.array as Float32Array;
    c[i * 2] = Math.max(0, Math.min(CELLS - 1, Math.round(cell)));
    c[i * 2 + 1] = Math.max(0, Math.min(1, alpha));
  }

  flush(): void {
    this.geo.instanceCount = this.n;
    for (const a of [this.aP, this.aR, this.aC]) {
      a.clearUpdateRanges();
      a.addUpdateRange(0, Math.max(1, this.n) * a.itemSize);
      a.needsUpdate = true;
    }
    this.n = 0;
  }
}
