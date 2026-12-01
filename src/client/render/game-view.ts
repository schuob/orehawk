import * as THREE from 'three';
import { CRAFT, HQ_HP, UNITS, type UnitType } from '../../sim/config';
import { type World, pickupTarget } from '../../sim/sim';
import type { Bullet, Side } from '../../sim/types';
import type { Sfx } from '../audio/sfx';
import { type WeaponKind, falloff, panFor } from '../audio/weapons';
import { type Interp, type Vec2, craftKey, toW } from '../game/interp';
import { CREW_SLOTS, CrewPips, NEUTRAL_EMPTY, crewCell } from './crew-pips';
import { Bars, Beams, Debris, Particles, Sparks, glowTexture, puffTexture } from './fx';
import { type CraftModel, type HQModel, ORE, type RigModel, TEAM, TEAM_HI, US, type UnitGeos, craftModel, hqModel, rigModel, unitMaterial } from './models';
import { LAYER, lightAllLayers, pixelInstanced } from './pixel-pass';
import { GAME_HAZE, skyTexture } from './look';
import type { TerrainBuild } from './terrain';
import { VW } from './vox-craft';

const PITCH = (55 * Math.PI) / 180;
/** Height of the rig crew counter: above the derrick top and its ore crystal. */
const CREW_Y = 4.1;
const DIST = 33;
const FLY_ALT = 2.4;
/** Length of the cable the carried unit hangs from (world units). */
const HANG = 1.6;
/** Engine nozzles in the voxel jet: 13 voxels behind its centre, 1.5 either side. */
const NOZZLE_BACK = 13 * VW;
const NOZZLE_SIDE = 1.5 * VW;
const UNIT_KINDS: UnitType[] = ['drone', 'scout', 'crawler', 'flak'];

interface Known {
  x: number;
  z: number;
  type: UnitType;
  side: Side;
  carried: boolean;
  hp: number;
}

/** Seconds a damage flash lasts on units and crafts. */
const FLASH_TIME = 0.2;


interface Shot {
  x1: number;
  y1: number;
  z1: number;
  x2: number;
  z2: number;
  y2: number;
  side: Side;
  born: number;
  flak: boolean;
}

interface SeenBullet {
  x: number;
  z: number;
  ttl: number;
  y: number;
  /** Aimed at a flying craft: stays at flight height instead of dropping to the ground. */
  air: boolean;
}

/** Where the cursor points in the world, from GameView.aimPoint. */
export interface AimPoint {
  x: number;
  z: number;
  /** The cursor is over the flying enemy craft. */
  onCraft: boolean;
}

interface StructView {
  kind: 'hq' | 'rig';
  side: Side | null;
  hq?: HQModel;
  rig?: RigModel;
  group: THREE.Group;
}

export class GameView {
  readonly scene = new THREE.Scene();
  readonly camera: THREE.PerspectiveCamera;
  readonly target = new THREE.Vector3(32, 0, 24);
  audio: Sfx | null = null;
  private sun: THREE.DirectionalLight;
  private flash: THREE.PointLight;
  private flashLevel = 0;
  private body: Record<UnitType, THREE.InstancedMesh>;
  private tops: { crawler: THREE.InstancedMesh; flak: THREE.InstancedMesh };
  private marks: THREE.InstancedMesh;
  private pickRing: THREE.Mesh;
  private pickKey: THREE.Sprite;
  private structs = new Map<number, StructView>();
  private crafts: CraftModel[];
  /** Craft models by colour: [blue, red]. */
  private craftModels: CraftModel[];
  /** The side this screen's player controls. Your own side is always drawn blue. */
  me: Side = 0;
  /** View turned 180 degrees (red's view), so your base is at the bottom left too. */
  private flip = false;
  readonly glow: Particles;
  readonly smoke: Particles;
  readonly sparks: Sparks;
  readonly debris: Debris;
  private beams: Beams;
  /** 1 with full effects, lower in low-effects mode: scales particle counts. */
  private fxScale = 1;
  /** Screen-shake trauma, 0 to 1; the offset grows with its square. */
  private trauma = 0;
  /** Red vignette level when the player's craft is hit, 0 to 1. */
  hurt = 0;
  private hitAt = new Map<number, number>();
  private craftHp = [0, 0];
  private craftHit = [-9, -9];
  private camAt = new THREE.Vector3();
  private bars: Bars;
  private crew: CrewPips;
  /** Last seen crew count per rig and side (key id*2+side), and when it last went up. */
  private crewSeen = new Map<number, number>();
  private crewPop = new Map<number, number>();
  private known = new Map<number, Known>();
  private face = new Map<number, number>();
  private aim = new Map<number, number>();
  private lastDust = new Map<number, number>();
  private bulletsSeen = new Map<Bullet, SeenBullet>();
  /** Yaw the player's craft should face while firing with the mouse, or null to face its heading. */
  playerAimYaw: number | null = null;
  private shots: Shot[] = [];
  private craftAlt = [FLY_ALT, FLY_ALT];
  private craftYaw = [0, Math.PI];
  private craftBank = [0, 0];
  private craftPos: [number, number, number][] = [
    [0, 0, 0],
    [0, 0, 0],
  ];
  private craftMode = ['fly', 'fly'];
  private carrying: (number | null)[] = [null, null];
  private lastHqSpark = [0, 0];
  private time = 0;
  private fxTime = 0;
  snap = true;
  private v2: Vec2 = { x: 0, z: 0 };
  private d2: Vec2 = { x: 0, z: 0 };
  private m4 = new THREE.Matrix4();
  private q = new THREE.Quaternion();
  private pos = new THREE.Vector3();
  private sc = new THREE.Vector3();
  private up = new THREE.Vector3(0, 1, 0);
  private markColor = new THREE.Color();
  private sunOffset = new THREE.Vector3(-13, 24, -9);
  private ray = new THREE.Raycaster();
  private ndc = new THREE.Vector2();
  private plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private hit = new THREE.Vector3();
  private quad = new Float32Array(8);
  private bx0 = 0;
  private bx1 = 64;
  private bz0 = 0;
  private bz1 = 48;

  constructor(
    readonly terrain: TerrainBuild,
    private geos: UnitGeos,
  ) {
    // The sky dome shows past the map edges; the far side of the view hazes toward a warm dusk.
    this.scene.background = skyTexture();
    this.scene.fog = new THREE.Fog(GAME_HAZE, 34, 100);
    this.camera = new THREE.PerspectiveCamera(36, 16 / 9, 1, 200);
    const hemi = new THREE.HemisphereLight(0xc4ccff, 0x2c2634, 0.7);
    this.scene.add(hemi);
    this.sun = new THREE.DirectionalLight(0xfff1de, 3.0);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.left = -28;
    sc.right = 28;
    sc.top = 24;
    sc.bottom = -24;
    sc.near = 1;
    sc.far = 90;
    this.sun.shadow.bias = -0.0008;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun, this.sun.target);
    this.flash = new THREE.PointLight(0xff9a40, 0, 12, 1.6);
    this.scene.add(this.flash);
    lightAllLayers(hemi, this.sun, this.flash);

    // Voxel units: one instanced mesh per body/turret for both teams (side and damage
    // flash are per-instance attributes), on the pixel layer, with a shadow-only twin.
    const mat = unitMaterial();
    const make = (geo0: THREE.BufferGeometry, n: number): THREE.InstancedMesh => {
      const geo = geo0.clone();
      geo.setAttribute('aFlash', new THREE.InstancedBufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage));
      geo.setAttribute('iSide', new THREE.InstancedBufferAttribute(new Float32Array(n), 1).setUsage(THREE.DynamicDrawUsage));
      const { mesh, proxy } = pixelInstanced(geo, mat, n);
      PROXIES.set(mesh, proxy);
      this.scene.add(mesh, proxy);
      return mesh;
    };
    this.body = { drone: make(geos.body.drone, 300), scout: make(geos.body.scout, 160), crawler: make(geos.body.crawler, 160), flak: make(geos.body.flak, 160) };
    this.tops = { crawler: make(geos.top.crawler, 160), flak: make(geos.top.flak, 160) };
    const ringMat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide });
    this.marks = new THREE.InstancedMesh(new THREE.RingGeometry(0.42, 0.52, 24).rotateX(-Math.PI / 2), ringMat, 160);
    this.marks.setColorAt(0, new THREE.Color());
    this.marks.count = 0;
    this.marks.frustumCulled = false;
    this.marks.renderOrder = 3;
    this.scene.add(this.marks);
    // Pick-up highlight: the unit E grabs right now (same pickupTarget() the sim uses).
    // A crisp full-res ring on the ground plus a floating "E" key cap, both on the FX layer.
    // HDR colour (>1) so the ring blooms; depthTest off and a high renderOrder so no building hides it.
    const ringCol = new THREE.Color(TEAM_HI[0]).multiplyScalar(2.2);
    this.pickRing = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 2.4).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: pickRingTexture(), color: ringCol, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: true }));
    this.pickRing.renderOrder = 50;
    this.pickRing.visible = false;
    this.pickRing.layers.set(LAYER.FX);
    this.pickKey = new THREE.Sprite(new THREE.SpriteMaterial({ map: keyCapTexture('E'), transparent: true, depthTest: false, depthWrite: false }));
    this.pickKey.scale.set(1.05, 1.05, 1);
    this.pickKey.renderOrder = 51;
    this.pickKey.visible = false;
    this.pickKey.layers.set(LAYER.FX);
    this.scene.add(this.pickRing, this.pickKey);
    this.craftModels = [craftModel(0, geos), craftModel(1, geos)];
    this.crafts = this.craftModels.slice();
    for (const c of this.crafts) this.scene.add(c.group);
    this.glow = new Particles(1400, glowTexture(), true, 400);
    this.smoke = new Particles(900, puffTexture(), false, 16);
    this.sparks = new Sparks(700);
    // Debris chunks are voxel cubes on the pixel layer, so they break up like the units;
    // the fireball, embers and sparks stay smooth on the full-res effects layer.
    this.debris = new Debris(260, this.glow, this.smoke, true);
    this.debris.mesh.layers.set(LAYER.PIXEL);
    this.beams = new Beams(1100);
    this.bars = new Bars(600);
    this.crew = new CrewPips(64);
    for (const m of [this.smoke.mesh, this.glow.mesh, this.beams.mesh, this.bars.mesh, this.crew.mesh]) m.layers.set(LAYER.FX);
    this.scene.add(this.debris.mesh, this.smoke.mesh, this.glow.mesh, this.beams.mesh, this.bars.mesh, this.crew.mesh);
  }

  /** Low effects: fewer particles (bloom is switched off by the app). */
  setLowEffects(low: boolean): void {
    this.fxScale = low ? 0.35 : 1;
    this.glow.limit = Math.round(1400 * (low ? 0.4 : 1));
    this.smoke.limit = Math.round(900 * (low ? 0.4 : 1));
    this.sparks.limit = Math.round(700 * (low ? 0.3 : 1));
    this.debris.limit = Math.round(260 * (low ? 0.25 : 1));
  }

  /** Particle count scaled for the effects level, at least 1. */
  private n(k: number): number {
    return Math.max(1, Math.round(k * this.fxScale));
  }

  /** Shake the camera, fading with distance from the view centre. */
  shake(amount: number, x: number, z: number): void {
    const d = Math.hypot(x - this.target.x, z - this.target.z);
    const k = Math.max(0, 1 - d / 24);
    this.trauma = Math.min(1, this.trauma + amount * k);
  }

  /** Puff of dust spreading along the ground. */
  private dustRing(x: number, z: number, count: number, speed: number): void {
    const gy = this.ground(x, z);
    const n = this.n(count);
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2 + Math.random() * 0.3;
      const sp = speed * (0.8 + Math.random() * 0.4);
      this.smoke.emit(x + Math.cos(a) * 0.3, gy + 0.12, z + Math.sin(a) * 0.3, { vx: Math.cos(a) * sp, vy: 0.25 + Math.random() * 0.2, vz: Math.sin(a) * sp, life: 0.8 + Math.random() * 0.4, s0: 0.35, s1: 1.25, color: 0xa8a2b2, alpha: 0.5, drag: 2.6, spin: (Math.random() - 0.5) * 2 });
    }
  }

  attachTerrain(): void {
    this.scene.add(this.terrain.group);
  }

  /**
   * Who this screen belongs to. Colours follow the player: your side is blue and the
   * rival red, whichever sim side you play. With flip the camera looks from the other end.
   */
  setPlayer(me: Side, flip: boolean): void {
    this.me = me;
    this.flip = flip;
    const [blue, red] = this.craftModels;
    if (blue && red) this.crafts = me === 0 ? [blue, red] : [red, blue];
    for (const v of this.structs.values()) this.scene.remove(v.group);
    this.structs.clear();
  }

  /** Colour index (0 blue, 1 red) for a sim side on this screen. */
  private col(side: Side): Side {
    return side === this.me ? 0 : 1;
  }

  resize(w: number, h: number): void {
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  reset(world: World): void {
    for (const v of this.structs.values()) this.scene.remove(v.group);
    this.structs.clear();
    this.known.clear();
    this.face.clear();
    this.aim.clear();
    this.lastDust.clear();
    this.bulletsSeen.clear();
    this.shots = [];
    this.glow.clear();
    this.smoke.clear();
    this.sparks.clear();
    this.debris.clear();
    this.hitAt.clear();
    this.trauma = 0;
    this.hurt = 0;
    this.craftHp = [world.state.crafts[0].hp, world.state.crafts[1].hp];
    this.craftHit = [-9, -9];
    this.craftAlt = [FLY_ALT, FLY_ALT];
    this.craftMode = ['fly', 'fly'];
    this.carrying = [null, null];
    this.snap = true;
    for (const u of world.state.units) this.known.set(u.id, { x: toW(u.x), z: toW(u.y), type: u.type, side: u.side, carried: u.state === 'carried', hp: u.hp });
  }

  viewQuad(out: Float32Array): void {
    this.camera.updateMatrixWorld();
    CORNERS.forEach(([nx, ny], i) => {
      this.ndc.set(nx, ny);
      this.ray.setFromCamera(this.ndc, this.camera);
      if (!this.ray.ray.intersectPlane(this.plane, this.hit)) return;
      out[i * 2] = this.hit.x;
      out[i * 2 + 1] = this.hit.z;
    });
  }

  private ground(x: number, z: number): number {
    return this.terrain.field.ground(x, z);
  }

  /**
   * The world point under a screen position (normalised device coordinates).
   * Over the flying enemy craft it returns the craft's spot at flight height,
   * otherwise the point on the terrain.
   */
  aimPoint(nx: number, ny: number, world: World): AimPoint | null {
    this.camera.updateMatrixWorld();
    this.ndc.set(nx, ny);
    this.ray.setFromCamera(this.ndc, this.camera);
    const r = this.ray.ray;
    const enemy = world.state.crafts[this.me === 0 ? 1 : 0];
    const ep = this.craftPos[this.me === 0 ? 1 : 0];
    if (enemy.respawn === 0 && enemy.mode === 'fly' && ep) {
      this.plane.constant = -ep[1];
      if (r.intersectPlane(this.plane, this.hit) && Math.hypot(this.hit.x - ep[0], this.hit.z - ep[2]) < 1.4) {
        this.plane.constant = 0;
        return { x: ep[0], z: ep[2], onCraft: true };
      }
    }
    let y = 0;
    let ok = false;
    for (let i = 0; i < 4; i++) {
      this.plane.constant = -y;
      if (!r.intersectPlane(this.plane, this.hit)) break;
      ok = true;
      y = this.ground(this.hit.x, this.hit.z);
    }
    this.plane.constant = 0;
    return ok ? { x: this.hit.x, z: this.hit.z, onCraft: false } : null;
  }

  private inView(x: number, z: number, pad = 2): boolean {
    return x > this.bx0 - pad && x < this.bx1 + pad && z > this.bz0 - pad - 2 && z < this.bz1 + pad;
  }

  private updateBounds(): void {
    const q = this.quad;
    this.viewQuad(q);
    // Corners in any order (the red view is turned 180 degrees).
    const xs = [q[0] ?? 0, q[2] ?? 0, q[4] ?? 0, q[6] ?? 0];
    const zs = [q[1] ?? 0, q[3] ?? 0, q[5] ?? 0, q[7] ?? 0];
    this.bx0 = Math.min(...xs);
    this.bx1 = Math.max(...xs);
    this.bz0 = Math.min(...zs);
    this.bz1 = Math.max(...zs);
  }

  private vol(x: number, z: number): number {
    const d = Math.hypot(x - this.target.x, z - this.target.z);
    return Math.max(0, 1 - d / 26);
  }

  /** A weapon shot heard from (x, z): quieter with distance, panned to its side of the screen. */
  private weaponSound(kind: WeaponKind, x: number, z: number): void {
    if (!this.audio) return;
    const dx = x - this.target.x;
    const v = falloff(Math.hypot(dx, z - this.target.z));
    if (v <= 0) return;
    this.audio.weapon(kind, v, panFor(this.flip ? -dx : dx));
  }

  explode(x: number, y: number, z: number, size: number, sound = true, tint = 0x4a4752): void {
    if (sound) this.audio?.explosion(size, this.vol(x, z));
    this.shake(0.14 * size, x, z);
    if (!this.inView(x, z, 6)) return;
    const g = this.glow;
    const gy = this.ground(x, z);
    // With bloom the flash glows on its own, so the sprite is kept small and short.
    g.emit(x, y + 0.2, z, { life: 0.16, s0: 1.8 * size, s1: 3.2 * size, color: 0xfff4d6, alpha: 0.6 });
    // Debris: chunks that arc out, tumble, bounce and trail embers.
    const chunks = this.n(4 + Math.round(size * 5));
    for (let i = 0; i < chunks; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (1.6 + Math.random() * 3.2) * Math.min(1.4, size);
      this.debris.emit(x, y + 0.35, z, Math.cos(a) * sp, 4 + Math.random() * 4.5, Math.sin(a) * sp, (0.08 + Math.random() * 0.06) * Math.min(1.5, size), i % 3 === 0 ? tint : i % 3 === 1 ? 0xd8d2c4 : 0x3a3842, gy, i % 2 === 0 ? 0.5 + Math.random() * 0.5 : 0);
    }
    // Embers: small glowing bits that float out and drift down.
    const embers = this.n(8 + size * 8);
    for (let i = 0; i < embers; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (0.6 + Math.random() * 1.8) * size;
      g.emit(x, y + 0.4, z, { vx: Math.cos(a) * sp, vy: 1.5 + Math.random() * 2.5, vz: Math.sin(a) * sp, life: 0.9 + Math.random() * 0.9, s0: 0.16, s1: 0.05, color: i % 3 ? 0xff9a3a : 0xffd27a, grav: 2.6, drag: 1.4, delay: 0.05 + Math.random() * 0.1 });
    }
    this.sparks.burst(x, y + 0.3, z, this.n(12 + size * 10), 7 * Math.min(1.5, size), 6, 0xffb040, gy + 0.03, 0.55);
    for (let i = 0; i < 6; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = Math.random() * 0.35 * size;
      g.emit(x + Math.cos(a) * r, y + 0.2 + Math.random() * 0.3, z + Math.sin(a) * r, {
        vx: Math.cos(a) * 0.6,
        vy: 0.8 + Math.random() * 0.8,
        vz: Math.sin(a) * 0.6,
        life: 0.45 + Math.random() * 0.3,
        s0: 0.6 * size,
        s1: (1.6 + Math.random() * 0.6) * size,
        color: i % 2 ? 0xff7a24 : 0xffc04a,
        alpha: 0.95,
        delay: i * 0.03,
        drag: 2,
      });
    }
    const puffs = this.n(4 + Math.round(size * 3));
    for (let i = 0; i < puffs; i++) {
      this.smoke.emit(x + (Math.random() - 0.5) * 0.6 * size, y + 0.3 + Math.random() * 0.3, z + (Math.random() - 0.5) * 0.6 * size, {
        vx: 0.25 + Math.random() * 0.3,
        vy: 0.9 + Math.random() * 0.8,
        vz: -0.1 - Math.random() * 0.2,
        life: 1.6 + Math.random() * 0.9,
        s0: 0.5 * size,
        s1: (1.8 + Math.random() * 0.8) * size,
        color: i % 2 ? 0x1f1e25 : 0x34323c,
        alpha: 0.85,
        delay: 0.05 + i * 0.04,
        spin: (Math.random() - 0.5) * 1.5,
        drag: 0.6,
      });
    }
    this.flash.position.set(x, y + 1.2, z);
    this.flashLevel = Math.max(this.flashLevel, 20 * size);
  }

  onTick(world: World): void {
    const { state } = world;
    const seen = new Set<number>();
    for (const u of state.units) {
      seen.add(u.id);
      const x = toW(u.x);
      const z = toW(u.y);
      const prev = this.known.get(u.id);
      if (!prev && this.inView(x, z)) {
        this.glow.emit(x, this.ground(x, z) + 0.5, z, { life: 0.6, s0: 0.4, s1: 2.2, color: TEAM_HI[this.col(u.side)], alpha: 0.9 });
      }
      if (prev && u.hp < prev.hp) {
        this.hitAt.set(u.id, this.fxTime);
        if (u.type === 'crawler') this.shake(0.08, x, z);
      }
      if (prev) {
        prev.x = x;
        prev.z = z;
        prev.carried = u.state === 'carried';
        prev.hp = u.hp;
      } else this.known.set(u.id, { x, z, type: u.type, side: u.side, carried: u.state === 'carried', hp: u.hp });
    }
    for (const [id, k] of this.known) {
      if (seen.has(id)) continue;
      this.known.delete(id);
      this.face.delete(id);
      this.aim.delete(id);
      this.lastDust.delete(id);
      this.hitAt.delete(id);
      if (k.carried) continue;
      const y = this.ground(k.x, k.z);
      const rig = state.structures.find((s) => s.kind === 'rig' && Math.abs(toW(s.x) - k.x) < 0.9 && Math.abs(toW(s.y) - k.z) < 0.9);
      if (k.type === 'drone' && rig) {
        if (!this.inView(k.x, k.z)) continue;
        this.glow.emit(k.x, y + 0.5, k.z, { life: 0.5, s0: 0.4, s1: 1.6, color: TEAM[this.col(k.side)], alpha: 0.9 });
        for (let i = 0; i < 6; i++) this.glow.emit(k.x, y + 0.4, k.z, { vx: (Math.random() - 0.5) * 0.8, vy: 2 + Math.random() * 1.5, vz: (Math.random() - 0.5) * 0.8, life: 0.6, s0: 0.22, s1: 0.06, color: TEAM_HI[this.col(k.side)], delay: i * 0.04 });
      } else {
        this.explode(k.x, y + 0.3, k.z, k.type === 'drone' ? 0.6 : k.type === 'scout' ? 0.8 : 1.15, true, TEAM[this.col(k.side)]);
      }
    }
    for (const s of state.shots) {
      const shooter = state.units.find((u) => u.x === s.x1 && u.y === s.y1 && u.side === s.side);
      if (shooter) this.aim.set(shooter.id, Math.atan2(-(s.y2 - s.y1), s.x2 - s.x1));
      let x2 = toW(s.x2);
      let z2 = toW(s.y2);
      let y2 = this.ground(x2, z2) + 0.4;
      let atCraft = false;
      for (let i = 0; i < 2; i++) {
        const c = state.crafts[i];
        const p = this.craftPos[i];
        if (c && p && c.side !== s.side && c.respawn === 0 && Math.abs(c.x - s.x2) < 200 && Math.abs(c.y - s.y2) < 200) {
          y2 = p[1] + 0.1;
          atCraft = true;
        }
      }
      const flak = shooter?.type === 'flak';
      if (shooter?.type === 'crawler') this.shake(0.06, toW(s.x1), toW(s.y1));
      const x1 = toW(s.x1);
      const z1 = toW(s.y1);
      const y1 = this.ground(x1, z1) + (flak ? 1.15 : 0.5);
      if (flak && atCraft) {
        // Shells burst around the craft, not dead centre.
        x2 += (Math.random() - 0.5) * 0.9;
        y2 += (Math.random() - 0.3) * 0.7;
        z2 += (Math.random() - 0.5) * 0.9;
      }
      this.shots.push({ x1, y1, z1, x2, z2, y2, side: s.side, born: this.fxTime, flak });
      // Heard from the gun (flak: from the gun or the burst, whichever is nearer the camera).
      const near = flak && this.vol(x2, z2) > this.vol(x1, z1);
      this.weaponSound(shooter?.type ?? 'scout', near ? x2 : x1, near ? z2 : z1);
      if (!this.inView(x2, z2) && !this.inView(x1, z1)) continue;
      if (flak) {
        this.flakBurst(x1, y1, z1, x2, y2, z2);
      } else {
        this.glow.emit(x2, y2, z2, { life: 0.16, s0: 0.7, s1: 0.2, color: 0xfff2c2 });
        const big = shooter?.type === 'crawler';
        this.sparks.burst(x2, y2, z2, this.n(big ? 9 : 4), big ? 5 : 3.5, 3.5, this.col(s.side) === 0 ? 0x8cc4ff : 0xffa070, atCraft ? y2 - 3 : this.ground(x2, z2) + 0.03, 0.32);
      }
    }
    const live = new Set(state.bullets);
    for (const [b, { x, z, ttl, y }] of this.bulletsSeen) {
      if (live.has(b)) continue;
      this.bulletsSeen.delete(b);
      if (ttl > 1 && this.inView(x, z)) {
        const gy = this.ground(x, z);
        const by = Math.max(gy + 0.3, y);
        this.glow.emit(x, by, z, { life: 0.18, s0: 0.8, s1: 0.2, color: 0xffcf5a });
        this.sparks.burst(x, by, z, this.n(6), 4, 3.5, 0xffc040, gy + 0.03, 0.35);
      }
    }
    for (const b of state.bullets) {
      const prev = this.bulletsSeen.get(b);
      if (!prev) {
        const ci = b.side;
        const y0 = (this.craftPos[ci]?.[1] ?? 1) - 0.1;
        if (b.side === this.me) this.audio?.weapon('cannon', 1, 0);
        else {
          const rp = this.craftPos[b.side];
          if (rp) this.weaponSound('rival', rp[0], rp[2]);
        }
        this.bulletsSeen.set(b, { x: toW(b.x), z: toW(b.y), ttl: b.ttl, y: y0, air: this.aimedAtCraft(world, b) });
      } else {
        const enemy = this.craftPos[b.side === 0 ? 1 : 0];
        const gy = prev.air && enemy ? enemy[1] : this.ground(toW(b.x), toW(b.y)) + 0.35;
        prev.x = toW(b.x);
        prev.z = toW(b.y);
        prev.ttl = b.ttl;
        prev.y += (gy - prev.y) * (prev.air ? 0.4 : 0.22);
      }
    }
    for (const e of state.events) {
      if (e.kind === 'craftDown') {
        const p = this.craftPos[e.side] ?? [0, 0, 0];
        this.explode(p[0], p[1], p[2], 1.7, true, TEAM[this.col(e.side)]);
        // The wreck breaks into big burning pieces that fall trailing smoke.
        const gy = this.ground(p[0], p[2]);
        for (let k = 0; k < this.n(5); k++) {
          const a = Math.random() * Math.PI * 2;
          this.debris.emit(p[0], p[1], p[2], Math.cos(a) * 2.2, 1 + Math.random() * 2, Math.sin(a) * 2.2, 0.17 + Math.random() * 0.08, k % 2 ? TEAM[this.col(e.side)] : 0x2a2b36, gy, 1.6);
        }
        if (e.side === this.me) {
          this.trauma = Math.min(1, this.trauma + 0.85);
          this.hurt = 1;
        } else this.shake(0.5, p[0], p[2]);
      } else if (e.kind === 'captured') {
        const s = state.structures.find((st) => st.id === e.structureId);
        if (s) {
          const x = toW(s.x);
          const z = toW(s.y);
          this.audio?.claim(e.side === this.me);
          if (this.inView(x, z, 4)) {
            this.glow.emit(x, 0.4, z, { life: 0.9, s0: 1, s1: 7, color: TEAM[this.col(e.side)], alpha: 0.8 });
            this.glow.emit(x, 2.95, z, { life: 0.8, s0: 1, s1: 3.5, color: ORE, alpha: 0.9 });
          }
        }
      } else if (e.kind === 'hqHit' && this.fxTime - (this.lastHqSpark[e.side] ?? 0) > 0.14) {
        this.lastHqSpark[e.side] = this.fxTime;
        const hq = state.structures.find((s) => s.kind === 'hq' && s.side === e.side);
        if (hq) {
          const x = toW(hq.x) + (Math.random() - 0.5) * 2;
          const z = toW(hq.y) + (Math.random() - 0.5) * 1.4;
          if (this.inView(x, z)) {
            this.glow.emit(x, 1.1 + Math.random() * 0.4, z, { life: 0.3, s0: 0.4, s1: 1.2, color: 0xff9a3a });
            this.smoke.emit(x, 1.3, z, { vx: 0.2, vy: 1, life: 1.2, s0: 0.4, s1: 1.3, color: 0x2a2830, alpha: 0.7, delay: 0.05 });
          }
        }
      } else if (e.kind === 'hqHit' && e.side === this.me) {
        this.audio?.alert();
      }
    }
    state.crafts.forEach((c, i) => {
      const mode = c.respawn > 0 ? 'down' : c.mode;
      const p = this.craftPos[i] ?? [0, 0, 0];
      if (mode !== this.craftMode[i] && mode !== 'down' && this.craftMode[i] !== 'down' && this.inView(p[0], p[2])) this.dustRing(p[0], p[2], 12, 2.4);
      this.craftMode[i] = mode;
      const was = this.carrying[i];
      const dropped = c.carrying === null && was !== null && was !== undefined && mode !== 'down';
      if (i === this.me) {
        if (c.carrying !== null && was === null) this.audio?.pickup();
        else if (dropped) this.audio?.drop();
      }
      if (dropped && this.inView(p[0], p[2])) this.dustRing(p[0], p[2], 9, 1.8);
      this.carrying[i] = c.carrying;
      // Damage: flash the hull, throw sparks, and for the player shake and redden the screen.
      if (c.respawn === 0 && c.hp < (this.craftHp[i] ?? 0)) {
        this.craftHit[i] = this.fxTime;
        if (this.inView(p[0], p[2])) this.sparks.burst(p[0], p[1], p[2], this.n(5), 4, 2.5, 0xffd080, this.ground(p[0], p[2]) + 0.03, 0.35);
        if (i === this.me) {
          this.trauma = Math.min(1, this.trauma + 0.2);
          this.hurt = Math.min(1, this.hurt + 0.55);
        }
      }
      this.craftHp[i] = c.respawn > 0 ? CRAFT.hp : c.hp;
    });
  }

  /** True when a new bullet from a flying craft heads at the flying enemy craft. */
  private aimedAtCraft(world: World, b: Bullet): boolean {
    const own = world.state.crafts[b.side];
    const enemy = world.state.crafts[b.side === 0 ? 1 : 0];
    if (own.mode !== 'fly' || enemy.respawn > 0 || enemy.mode !== 'fly') return false;
    const ex = enemy.x - b.x;
    const ey = enemy.y - b.y;
    const ed = Math.hypot(ex, ey);
    const bd = Math.hypot(b.dx, b.dy);
    if (ed > 9000 || bd === 0) return false;
    return ed < 1200 || (ex * b.dx + ey * b.dy) / (ed * bd) > 0.9;
  }

  /** Muzzle flash at the flak rover and a smoky airburst at the target. */
  private flakBurst(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): void {
    const g = this.glow;
    g.emit(x1, y1 + 0.1, z1, { life: 0.12, s0: 0.9, s1: 0.3, color: 0xffd890 });
    const delay = 0.05;
    g.emit(x2, y2, z2, { life: 0.35, s0: 1.0, s1: 3.4, color: 0xffa040, alpha: 0.95, delay });
    g.emit(x2, y2, z2, { life: 0.12, s0: 1.3, s1: 0.5, color: 0xffffff, delay });
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = 2 + Math.random() * 2.5;
      g.emit(x2, y2, z2, { vx: Math.cos(a) * sp, vy: (Math.random() - 0.3) * 3, vz: Math.sin(a) * sp, life: 0.3 + Math.random() * 0.2, s0: 0.16, s1: 0.05, color: 0xffd27a, grav: 6, delay });
    }
    // A thin smoke trail along the shell's path.
    const trail = this.n(4);
    for (let i = 1; i <= trail; i++) {
      const f = i / (trail + 1);
      this.smoke.emit(x1 + (x2 - x1) * f, y1 + (y2 - y1) * f, z1 + (z2 - z1) * f, { vy: 0.25, life: 0.6 + f * 0.3, s0: 0.12, s1: 0.45, color: 0x8a8594, alpha: 0.4, delay: f * delay });
    }
    for (let i = 0; i < this.n(3); i++) {
      this.smoke.emit(x2 + (Math.random() - 0.5) * 0.5, y2 + (Math.random() - 0.5) * 0.3, z2 + (Math.random() - 0.5) * 0.5, {
        vx: 0.2,
        vy: 0.15,
        life: 1.1 + Math.random() * 0.5,
        s0: 0.6,
        s1: 1.7,
        color: i ? 0x26242c : 0x3a3742,
        alpha: 0.8,
        delay: delay + i * 0.03,
        spin: (Math.random() - 0.5) * 2,
        drag: 1.5,
      });
    }
  }

  private emitTrail(id: number, x: number, y: number, z: number, ang: number, interval: number, size: number): void {
    if (this.fxTime - (this.lastDust.get(id) ?? -1e9) < interval) return;
    this.lastDust.set(id, this.fxTime);
    const ca = Math.cos(ang);
    const sa = -Math.sin(ang);
    this.smoke.emit(x - ca * 0.4 + (Math.random() - 0.5) * 0.2, y + 0.1, z - sa * 0.4 + (Math.random() - 0.5) * 0.2, {
      vx: -ca * 0.3,
      vy: 0.35,
      vz: -sa * 0.3,
      life: 0.8,
      s0: 0.25 * size,
      s1: 0.9 * size,
      color: 0xb2acbc,
      alpha: 0.5,
      spin: 1,
    });
  }

  frame(world: World, interp: Interp, alpha: number, dt: number): void {
    const { state } = world;
    this.time += dt;
    this.fxTime += dt;
    const t = this.time;
    this.terrain.update(t);

    const me = state.crafts[this.me];
    const hq0 = state.structures.find((s) => s.kind === 'hq' && s.side === this.me);
    let tx: number;
    let tz: number;
    if (me.respawn > 0) {
      tx = toW(hq0?.x ?? 0);
      tz = toW(hq0?.y ?? 0);
    } else {
      interp.get(craftKey(this.me), me.x, me.y, alpha, this.v2);
      tx = this.v2.x;
      tz = this.v2.z;
    }
    const f = this.terrain.field;
    tx = Math.max(10, Math.min(f.W - 10, tx));
    // The camera sees further past the far edge of the view, so the limits mirror with it.
    tz = this.flip ? Math.max(3, Math.min(f.H - 6, tz)) : Math.max(6, Math.min(f.H - 3, tz));
    if (this.snap) {
      this.target.set(tx, 0, tz);
      this.snap = false;
    } else {
      const k = 1 - Math.exp(-dt * 7);
      this.target.x += (tx - this.target.x) * k;
      this.target.z += (tz - this.target.z) * k;
    }
    const cam = this.camera;
    const fs = this.flip ? -1 : 1;
    cam.position.set(this.target.x, DIST * Math.sin(PITCH), this.target.z + fs * DIST * Math.cos(PITCH));
    cam.lookAt(this.target);
    this.updateBounds();
    // Light from the same direction relative to the view, so both players see the same picture.
    this.sun.position.set(this.target.x + fs * this.sunOffset.x, this.target.y + this.sunOffset.y, this.target.z + fs * this.sunOffset.z);
    this.sun.target.position.set(this.target.x, 0, this.target.z - fs * 3);
    this.sun.target.updateMatrixWorld();
    // Screen shake: a jittery offset that grows with trauma squared, capped.
    this.trauma = Math.max(0, this.trauma - dt * 1.5);
    this.hurt = Math.max(0, this.hurt - dt * 2.2);
    if (this.trauma > 0) {
      const amp = this.trauma * this.trauma * 0.55;
      const ft = this.fxTime;
      const ox = amp * (Math.sin(ft * 53.1) * 0.6 + Math.sin(ft * 21.7 + 1.3) * 0.4);
      const oy = amp * 0.5 * (Math.sin(ft * 47.3 + 2.1) * 0.6 + Math.sin(ft * 17.9) * 0.4);
      const oz = amp * (Math.sin(ft * 41.9 + 0.7) * 0.6 + Math.sin(ft * 25.3 + 2.9) * 0.4);
      cam.position.x += ox;
      cam.position.y += oy;
      cam.position.z += oz;
      this.camAt.copy(this.target);
      this.camAt.x += ox * 0.8;
      this.camAt.z += oz * 0.8;
      cam.lookAt(this.camAt);
    }
    this.flashLevel *= Math.exp(-dt * 9);
    this.flash.intensity = this.flashLevel;

    this.renderStructures(world, t);
    this.renderUnits(world, interp, alpha, t);
    this.renderShots(world, alpha);
    state.crafts.forEach((_c, i) => this.renderCraft(world, interp, i, alpha, dt, t));

    this.debris.update(dt);
    this.glow.update(dt);
    this.smoke.update(dt);
    this.sparks.update(dt, this.beams);
    this.beams.flush();
    this.bars.flush();
    this.crew.flush();
  }

  private renderStructures(world: World, t: number): void {
    for (const s of world.state.structures) {
      const x = toW(s.x);
      const z = toW(s.y);
      let v = this.structs.get(s.id);
      if (!v) {
        if (s.kind === 'hq') {
          const hq = hqModel(this.col(s.side ?? 0));
          hq.group.position.set(x, 0, z);
          if (this.flip) hq.group.rotation.y = Math.PI;
          v = { kind: 'hq', side: s.side, hq, group: hq.group };
        } else {
          const rig = rigModel();
          rig.group.position.set(x, 0, z);
          if (this.flip) rig.group.rotation.y = Math.PI;
          v = { kind: 'rig', side: null, rig, group: rig.group };
          rig.setSide(s.side === null ? null : this.col(s.side));
          v.side = s.side;
        }
        this.scene.add(v.group);
        this.structs.set(s.id, v);
      }
      const vis = this.inView(x, z, 4);
      v.group.visible = vis;
      if (!vis) continue;
      const pulse = 0.5 + 0.5 * Math.sin(t * 3 + s.id);
      if (v.hq) {
        const side = this.col(s.side ?? 0);
        const b = v.hq.beacon;
        v.hq.update(t);
        this.glow.draw(x + b.x, b.y, z + b.z, 0.6 + 0.3 * pulse, TEAM_HI[side], 0.7);
        this.glow.draw(x + b.x, b.y, z + b.z, 0.22, 0xffffff, 1);
        const pct = Math.max(0, s.hp) / HQ_HP;
        this.bars.bar(x, 3.5, z, 2.2, pct, pct > 0.3 ? 0x62e07a : 0xff6a4a);
      } else if (v.rig) {
        if (v.side !== s.side) {
          v.rig.setSide(s.side === null ? null : this.col(s.side));
          v.side = s.side;
        }
        const r = v.rig;
        r.update(t + s.id * 0.37);
        r.crystal.rotation.y = t * 1.2 + s.id;
        r.crystal.position.y = 2.95 + Math.sin(t * 2 + s.id) * 0.06;
        this.glow.draw(x, r.crystal.position.y, z, 1.0 + 0.4 * pulse, ORE, 0.75);
        r.halo.opacity = 0.65 + 0.3 * pulse;
        for (const side of [0, 1] as const) {
          const pips = r.pips[this.col(side)] ?? [];
          for (let i = 0; i < pips.length; i++) {
            const p = pips[i];
            if (p) p.visible = i < s.capture[side];
          }
        }
        this.crewPills(s.id, s.side, s.capture, x, z, t);
      }
    }
  }

  /**
   * Crew counter above a rig: one pill per side with crews inside, stacked upward, your side
   * first. Crews are used up when a rig changes hands, so an owned rig with nobody inside shows
   * nothing (its ring already says whose it is); a neutral one shows its empty slots, dimmed.
   * A row part-way to a capture breathes gently, and pops when a crew goes in.
   */
  private crewPills(id: number, owner: Side | null, capture: readonly [number, number], x: number, z: number, t: number): void {
    const H = 0.95;
    const GAP = 1.08;
    let row = 0;
    for (const side of [this.me, this.me === 0 ? 1 : 0] as const) {
      const n = capture[side];
      const key = id * 2 + side;
      const last = this.crewSeen.get(key) ?? 0;
      if (n !== last) {
        this.crewSeen.set(key, n);
        if (n > last) this.crewPop.set(key, t);
      }
      if (!(n > 0)) continue;
      const since = t - (this.crewPop.get(key) ?? -10);
      const pop = since >= 0 && since < 0.6 ? 0.35 * Math.exp(-since * 7) : 0;
      const breathe = n < CREW_SLOTS ? 0.04 * Math.sin(t * 3.2 + id) : 0;
      this.crew.add(x, CREW_Y, z, row++ * GAP, H * (1 + pop + breathe), crewCell(this.col(side), n));
    }
    if (row === 0 && owner === null) this.crew.add(x, CREW_Y, z, 0, H * 0.8, NEUTRAL_EMPTY, 0.7);
  }

  private renderUnits(world: World, interp: Interp, alpha: number, t: number): void {
    const counts: Record<UnitType, number> = { drone: 0, scout: 0, crawler: 0, flak: 0 };
    const topCounts = { crawler: 0, flak: 0 };
    let marks = 0;
    const me = world.state.crafts[this.me];
    const pick = me ? pickupTarget(world.state, me) : null;
    this.pickRing.visible = false;
    this.pickKey.visible = false;
    for (const u of world.state.units) {
      if (u.state === 'carried') continue;
      const p = interp.get(u.id, u.x, u.y, alpha, this.v2);
      const x = p.x;
      const z = p.z;
      if (!this.inView(x, z, 1)) continue;
      const d = interp.delta(u.id, this.d2);
      const moving = Math.abs(d.x) + Math.abs(d.z) > 0.004;
      let ang = this.face.get(u.id);
      if (moving) {
        const want = Math.atan2(-d.z, d.x);
        ang = ang === undefined ? want : ang + angDiff(ang, want) * 0.25;
        this.face.set(u.id, ang);
      }
      if (ang === undefined) ang = u.side === 0 ? 0 : Math.PI;
      const gy = this.ground(x, z);
      let y = gy + this.geos.hover[u.type];
      if (u.type === 'drone') y += Math.sin(t * 5 + u.id) * 0.05;
      const mesh = this.body[u.type];
      const i = counts[u.type]++;
      if (i >= mesh.instanceMatrix.count) continue;
      const hit = this.hitAt.get(u.id);
      const flash = hit === undefined ? 0 : Math.max(0, 1 - (this.fxTime - hit) / FLASH_TIME);
      flashArr(mesh)[i] = flash;
      this.q.setFromAxisAngle(this.up, ang);
      this.pos.set(x, y, z);
      const s = US * (u.state === 'waiting' ? 0.92 + 0.05 * Math.sin(t * 4) : 1);
      this.sc.set(s, s, s);
      this.m4.compose(this.pos, this.q, this.sc);
      mesh.setMatrixAt(i, this.m4);
      sideArr(mesh)[i] = this.col(u.side);
      if (u.type === 'crawler' || u.type === 'flak') {
        const top = this.tops[u.type];
        const j = topCounts[u.type]++;
        this.q.setFromAxisAngle(this.up, this.aim.get(u.id) ?? ang);
        this.pos.set(x, y + this.geos.topY[u.type] * s, z);
        this.sc.set(s, s, s);
        this.m4.compose(this.pos, this.q, this.sc);
        top.setMatrixAt(j, this.m4);
        sideArr(top)[j] = this.col(u.side);
        flashArr(top)[j] = flash;
      }
      if (moving && u.type !== 'drone') this.emitTrail(u.id, x, gy, z, ang, u.type === 'scout' ? 0.07 : 0.12, u.type === 'scout' ? 0.8 : 1.1);
      if (u === pick) {
        const k = 0.5 + 0.5 * Math.sin(t * 6);
        this.pickRing.visible = true;
        this.pickRing.position.set(x, gy + 0.08, z);
        this.pickRing.scale.setScalar(1.1 - 0.2 * k);
        this.pickRing.rotation.y = t * 0.8;
        (this.pickRing.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.45 * k;
        this.pickKey.visible = true;
        this.pickKey.position.set(x, y + 1.55 + 0.12 * Math.sin(t * 4), z);
      }
      if (u.state === 'waiting' && u.side === this.me && marks < 160) {
        this.pos.set(x, gy + 0.06, z);
        const k = 1.3 + 0.15 * Math.sin(t * 5);
        this.sc.set(k, 1, k);
        this.q.identity();
        this.m4.compose(this.pos, this.q, this.sc);
        this.marks.setMatrixAt(marks, this.m4);
        this.markColor.setHex(TEAM[0]).multiplyScalar(0.7 + 0.3 * Math.sin(t * 5));
        this.marks.setColorAt(marks++, this.markColor);
      }
      if (u.state === 'active' && u.power <= 0 && marks < 160) {
        this.pos.set(x, gy + 0.06, z);
        this.sc.set(1.2, 1, 1.2);
        this.q.identity();
        this.m4.compose(this.pos, this.q, this.sc);
        this.marks.setMatrixAt(marks, this.m4);
        this.markColor.setRGB(0.5, 0.5, 0.5);
        this.marks.setColorAt(marks++, this.markColor);
      }
      if (u.state === 'active' && u.hp < UNITS[u.type].hp) {
        const pct = u.hp / UNITS[u.type].hp;
        this.bars.bar(x, y + (u.type === 'drone' ? 0.7 : 1.35), z, 0.8, pct, pct > 0.35 ? 0x62e07a : 0xff6a4a);
      }
    }
    for (const k of UNIT_KINDS) finish(this.body[k], counts[k]);
    finish(this.tops.crawler, topCounts.crawler);
    finish(this.tops.flak, topCounts.flak);
    finish(this.marks, marks);
  }

  private renderShots(world: World, alpha: number): void {
    const now = this.fxTime;
    let w = 0;
    for (const s of this.shots) {
      const age = now - s.born;
      if (age > (s.flak ? 0.22 : 0.17)) continue;
      this.shots[w++] = s;
      if (!this.inView(s.x1, s.z1, 4) && !this.inView(s.x2, s.z2, 4)) continue;
      const k = 1 - age / (s.flak ? 0.22 : 0.17);
      if (s.flak) {
        // A shell tracer racing from the barrel up to the burst.
        const f = Math.min(1, age / 0.05);
        const f0 = Math.min(0.85, Math.max(0, f - 0.6) + age * 2.5);
        const lx = (a: number, b: number, t: number): number => a + (b - a) * t;
        this.beams.add(lx(s.x1, s.x2, f0), lx(s.y1, s.y2, f0), lx(s.z1, s.z2, f0), lx(s.x1, s.x2, f), lx(s.y1, s.y2, f), lx(s.z1, s.z2, f), 0.2, 0xffd890, k);
      } else {
        this.beams.add(s.x1, s.y1, s.z1, s.x2, s.y2, s.z2, 0.16, this.col(s.side) === 0 ? 0x4a96ff : 0xff4a3a, k);
      }
    }
    this.shots.length = w;
    for (const b of world.state.bullets) {
      const x = toW(b.x + b.dx * alpha);
      const z = toW(b.y + b.dy * alpha);
      if (!this.inView(x, z)) continue;
      const y = this.bulletsSeen.get(b)?.y ?? 1;
      const tx = x - toW(b.dx) * 0.9;
      const tz = z - toW(b.dy) * 0.9;
      this.beams.add(tx, y + 0.05, tz, x, y, z, 0.14, 0xffb84a, 0.9);
      this.glow.draw(x, y, z, 0.6, 0xffcf5a, 0.9);
    }
  }

  private renderCraft(world: World, interp: Interp, i: number, alpha: number, dt: number, t: number): void {
    const c = world.state.crafts[i];
    const v = this.crafts[i];
    if (!c || !v) return;
    if (c.respawn > 0) {
      v.group.visible = false;
      this.craftAlt[i] = FLY_ALT;
      if (i === this.me) this.audio?.engine('off', 0, false);
      return;
    }
    const p = interp.get(craftKey(i), c.x, c.y, alpha, this.v2);
    const x = p.x;
    const z = p.z;
    const fl = Math.max(0, 1 - (this.fxTime - (this.craftHit[i] ?? -9)) / FLASH_TIME);
    v.material.emissive.setRGB(fl * (0.7 + fl * 0.4), fl * fl * 0.8, fl * fl * 0.75);
    const d = interp.delta(craftKey(i), this.d2);
    const speed = Math.hypot(d.x, d.z) / toW(CRAFT.flySpeed);
    const aimYaw = i === this.me ? this.playerAimYaw : null;
    const yawWant = aimYaw ?? Math.atan2(-c.fy, c.fx);
    const yaw0 = this.craftYaw[i] ?? 0;
    const turn = angDiff(yaw0, yawWant);
    const yaw = yaw0 + turn * Math.min(1, dt * 12);
    this.craftYaw[i] = yaw;
    const altWant = c.mode === 'fly' ? FLY_ALT : 0;
    const alt0 = this.craftAlt[i] ?? FLY_ALT;
    const alt = alt0 + (altWant - alt0) * Math.min(1, dt * 5);
    this.craftAlt[i] = alt;
    const gy = this.ground(x, z);
    const baseY = c.mode === 'fly' ? Math.max(gy, 0) : gy;
    const y = baseY + alt;
    this.craftPos[i] = [x, y + 0.2, z];
    if (i === this.me) this.audio?.engine(c.mode, Math.min(1, speed), c.carrying !== null);
    if (!this.inView(x, z, 4)) {
      v.group.visible = false;
      return;
    }
    v.group.visible = true;
    v.group.position.set(x, y, z);
    const flying = alt > 0.8;
    v.dart.visible = flying;
    v.walker.visible = !flying;
    const ca = Math.cos(yaw);
    const sa = -Math.sin(yaw);
    if (flying) {
      const bob = Math.sin(t * 2.4 + i) * 0.08;
      v.dart.position.y = bob;
      const bank0 = this.craftBank[i] ?? 0;
      const bank = bank0 + (Math.max(-0.5, Math.min(0.5, -turn * 2)) - bank0) * Math.min(1, dt * 6);
      this.craftBank[i] = bank;
      v.dart.rotation.set(bank, yaw, speed > 0.2 ? -0.08 : 0, 'YXZ');
      const moving = speed > 0.2;
      // Flames start at the voxel jet's two nozzles.
      const tailX = x - ca * NOZZLE_BACK;
      const tailZ = z - sa * NOZZLE_BACK;
      const ty = y + bob;
      const len = moving ? 1.4 + Math.random() * 0.3 : 0.55 + Math.random() * 0.15;
      const col = this.col(i as Side) === 0 ? 0x6fc8ff : 0xff8a6a;
      for (const off of [-NOZZLE_SIDE, NOZZLE_SIDE]) {
        const ox = -sa * off;
        const oz = ca * off;
        this.beams.add(tailX + ox, ty, tailZ + oz, tailX + ox - ca * len, ty, tailZ + oz - sa * len, 0.22, col, 0.95);
        this.glow.draw(tailX + ox, ty, tailZ + oz, 0.75, col, 0.9);
      }
      if (moving) this.emitTrailGlow(i, tailX - ca * 0.6, ty, tailZ - sa * 0.6, col);
      this.damageSmoke(i, c.hp / CRAFT.hp, tailX, ty + 0.1, tailZ);
    } else {
      const walking = speed > 0.05;
      v.walker.rotation.y = yaw;
      v.legs.forEach((leg, k) => {
        const phase = k === 0 || k === 3 ? 0 : Math.PI;
        leg.rotation.z = walking ? Math.sin(t * 11 + phase) * 0.45 : 0;
      });
      v.walker.position.y = walking ? Math.abs(Math.sin(t * 11)) * 0.05 : 0;
      v.walker.position.y += Math.max(0, alt);
      if (walking) this.emitTrail(-10 - i, x, gy, z, yaw, 0.12, 1.1);
    }
    const carried = c.carrying === null ? undefined : world.state.units.find((u) => u.id === c.carrying);
    v.cable.visible = !!carried && flying;
    v.carry.visible = !!carried && flying;
    if (carried && flying) {
      v.cable.position.set(0, -HANG / 2 - 0.1, 0);
      v.cable.scale.set(1, HANG - 0.15, 1);
      v.carry.position.set(0, -HANG - 0.45, 0);
      v.carry.rotation.y = yaw;
      v.hook.position.y = 0.47;
      for (const ch of v.carry.children) ch.visible = ch.name === carried.type || ch === v.hook;
    }
  }

  /** Damaged crafts trail smoke, thicker and with embers as the hull drops. */
  private damageSmoke(i: number, hull: number, x: number, y: number, z: number): void {
    if (hull >= 0.5) return;
    const key = -30 - i;
    const interval = (0.03 + hull * 0.12) / Math.max(0.35, this.fxScale);
    if (this.fxTime - (this.lastDust.get(key) ?? -1e9) < interval) return;
    this.lastDust.set(key, this.fxTime);
    const dark = hull < 0.25;
    this.smoke.emit(x + (Math.random() - 0.5) * 0.2, y, z + (Math.random() - 0.5) * 0.2, { vx: 0.15, vy: 0.6, life: 1.1 + Math.random() * 0.5, s0: 0.25, s1: dark ? 1.2 : 0.9, color: dark ? 0x1d1c22 : 0x4a4752, alpha: dark ? 0.8 : 0.6, spin: (Math.random() - 0.5) * 2, drag: 0.6 });
    if (dark && Math.random() < 0.5) this.glow.emit(x, y, z, { vy: 0.5, life: 0.3, s0: 0.35, s1: 0.1, color: 0xff7a24, alpha: 0.9 });
  }

  private emitTrailGlow(i: number, x: number, y: number, z: number, col: number): void {
    const key = -20 - i;
    if (this.fxTime - (this.lastDust.get(key) ?? -1e9) < 0.03) return;
    this.lastDust.set(key, this.fxTime);
    this.glow.emit(x, y, z, { life: 0.3, s0: 0.45, s1: 0.1, color: col, alpha: 0.7 });
  }

}

const CORNERS: [number, number][] = [
  [-1, -1],
  [1, -1],
  [1, 1],
  [-1, 1],
];

function angDiff(a: number, b: number): number {
  let d = b - a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

/** A bright key cap with a dark letter and a dark rim, for the pick-up hint: reads on any background. */
function keyCapTexture(letter: string): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  if (g) {
    g.fillStyle = 'rgba(6,8,14,0.9)';
    g.beginPath();
    g.roundRect(6, 10, 116, 112, 24);
    g.fill();
    g.fillStyle = '#ffd23f';
    g.beginPath();
    g.roundRect(14, 14, 100, 96, 18);
    g.fill();
    g.fillStyle = '#fff2b0';
    g.fillRect(28, 20, 72, 6);
    g.fillStyle = '#14161c';
    g.font = 'bold 74px system-ui, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(letter, 64, 66);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Ground ring for the pick-up target: a crisp bright band with a soft glow either side. */
function pickRingTexture(): THREE.Texture {
  const S = 256;
  const c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  if (g) {
    const m = S / 2;
    const gr = g.createRadialGradient(m, m, 0, m, m, m);
    gr.addColorStop(0.55, 'rgba(255,255,255,0)');
    gr.addColorStop(0.72, 'rgba(255,255,255,0.35)');
    gr.addColorStop(0.76, 'rgba(255,255,255,1)');
    gr.addColorStop(0.82, 'rgba(255,255,255,1)');
    gr.addColorStop(0.86, 'rgba(255,255,255,0.35)');
    gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr;
    g.fillRect(0, 0, S, S);
    // four inward chevrons
    g.fillStyle = 'rgba(255,255,255,1)';
    for (let k = 0; k < 4; k++) {
      g.save();
      g.translate(m, m);
      g.rotate((k * Math.PI) / 2);
      g.beginPath();
      g.moveTo(0, -m * 0.56);
      g.lineTo(-14, -m * 0.7);
      g.lineTo(14, -m * 0.7);
      g.closePath();
      g.fill();
      g.restore();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** Shadow-only twins of the instanced unit meshes (they share instance matrices). */
const PROXIES = new Map<THREE.InstancedMesh, THREE.InstancedMesh>();

function flashArr(m: THREE.InstancedMesh): Float32Array {
  return (m.geometry.getAttribute('aFlash') as THREE.InstancedBufferAttribute).array as Float32Array;
}

function sideArr(m: THREE.InstancedMesh): Float32Array {
  return (m.geometry.getAttribute('iSide') as THREE.InstancedBufferAttribute).array as Float32Array;
}

function finish(m: THREE.InstancedMesh, n: number): void {
  m.count = n;
  const proxy = PROXIES.get(m);
  if (proxy) proxy.count = n;
  for (const name of ['aFlash', 'iSide']) {
    const a = m.geometry.getAttribute(name) as THREE.InstancedBufferAttribute | undefined;
    if (!a) continue;
    a.clearUpdateRanges();
    a.addUpdateRange(0, Math.max(1, n));
    a.needsUpdate = true;
  }
  m.instanceMatrix.clearUpdateRanges();
  m.instanceMatrix.addUpdateRange(0, Math.max(1, n) * 16);
  m.instanceMatrix.needsUpdate = true;
  if (m.instanceColor) {
    m.instanceColor.clearUpdateRanges();
    m.instanceColor.addUpdateRange(0, Math.max(1, n) * 3);
    m.instanceColor.needsUpdate = true;
  }
}
