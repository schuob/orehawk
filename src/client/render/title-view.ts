import * as THREE from 'three';
import { Particles, glowTexture } from './fx';
import { type CraftModel, type HQModel, type UnitGeos, craftModel, hqModel, planetGeometry } from './models';
import { TITLE_HAZE, skyTexture } from './look';
import { LAYER, lightAllLayers } from './pixel-pass';
import { type TerrainBuild, rng } from './terrain';
import { VW } from './vox-craft';

/** The voxel jet's nozzles: 13 voxels behind its centre, 1.5 either side. */
const NOZZLE_BACK = 13 * VW;
const NOZZLE_SIDE = 1.5 * VW;

/*
 * Hangar shot: the jet idles above the landing pad of the blue HQ (its spot on the real map,
 * where the ground is flat), and the camera orbits it slowly in a close-up. The orbit is an arc
 * around the open front of the base (the buildings stand at the back), swinging between the
 * left side and straight in front, so the command block never comes between camera and jet.
 */
/** Blue HQ centre in world units (tile 4, 43 of the 64x48 map). */
const HQ_X = 4.5;
const HQ_Z = 43.5;
/** Top of the landing pad and how high the jet hovers over it. */
const PAD_TOP = 0.19;
const HOVER = 0.95;
/** Orbit: camera distance from the jet and height above the pad, the arc's centre and half-width (radians, 0 = in front). */
const ORBIT_DIST = 8.6;
const ORBIT_HEIGHT = 2.5;
// The arc stays well clear of the sun's direction, so the title never looks into its glare.
const ORBIT_MID = -0.78;
const ORBIT_SWING = 0.38;
/** On the end screens the camera looks past the jet into the setting sun. */
const END_ANGLE = 0.62;
/** How far right of centre the jet sits, as a fraction of the half-screen width (the menu takes the middle). */
const JET_SCREEN_X = 0.66;
/** The jet's parked heading (x, z): nose toward the camera's left, into the frame. */
const PARK_YAW = Math.atan2(-0.25, -0.97);

export class TitleView {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(42, 16 / 9, 0.5, 400);
  private craft: CraftModel;
  private glow: Particles;
  private planet: THREE.Mesh;
  private time = 0;
  mood: 'title' | 'won' | 'lost' = 'title';
  private sun: THREE.DirectionalLight;
  private hemi: THREE.HemisphereLight;
  /** Jet-only lights (pixel layer): a warm rim from behind and a soft key from the camera side. */
  private rim: THREE.DirectionalLight;
  private key: THREE.DirectionalLight;
  private hq: HQModel;

  constructor(
    readonly terrain: TerrainBuild,
    geos: UnitGeos,
  ) {
    // Sky dome with a low sun glow; the distant hills fade into dusty haze in front of it.
    this.scene.background = skyTexture();
    this.scene.fog = new THREE.Fog(TITLE_HAZE, 26, 70);
    this.hemi = new THREE.HemisphereLight(0xb8c0ff, 0x302a38, 0.8);
    this.sun = new THREE.DirectionalLight(0xffe6cc, 2.4);
    this.sun.position.set(-30, 30, -40);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera;
    sc.left = -12;
    sc.right = 12;
    sc.top = 12;
    sc.bottom = -12;
    sc.far = 120;
    this.sun.shadow.bias = -0.001;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.hemi, this.sun, this.sun.target);
    lightAllLayers(this.hemi, this.sun);
    // Only the pixel layer (the voxel jet) sees these two, so the base and ground keep the dusk light.
    this.rim = new THREE.DirectionalLight(0xffa46a, 2.6);
    this.key = new THREE.DirectionalLight(0xdfe6ff, 0.5);
    for (const l of [this.rim, this.key]) {
      l.layers.set(LAYER.PIXEL);
      this.scene.add(l, l.target);
    }

    this.hq = hqModel(0);
    this.hq.group.position.set(HQ_X, 0, HQ_Z);
    this.scene.add(this.hq.group);

    const R = rng(99);
    const starPos = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const a = R() * Math.PI * 2;
      // Stars stay above the glowing horizon band.
      const e = 0.22 + R() * 1.05;
      const r = 300;
      starPos.set([Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r], i * 3);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false, transparent: true, opacity: 0.85 }));
    // Effects layer: drawn last, depth-tested, and kept out of the pixel pass's depth-only pre-pass.
    stars.layers.set(LAYER.FX);
    this.scene.add(stars);

    this.planet = new THREE.Mesh(planetGeometry(), new THREE.MeshStandardMaterial({ color: 0xb0846a, flatShading: true, roughness: 0.9, fog: false }));
    this.planet.scale.setScalar(26);
    this.scene.add(this.planet);

    const mGeo = new THREE.ConeGeometry(1, 1, 5, 1);
    const mMat = new THREE.MeshStandardMaterial({ color: 0x3a3844, flatShading: true, roughness: 1 });
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2 + R() * 0.1;
      const r = 70 + R() * 25;
      const m = new THREE.Mesh(mGeo, mMat);
      const h = 8 + R() * 16;
      m.scale.set(10 + R() * 12, h, 10 + R() * 12);
      m.position.set(HQ_X + Math.cos(a) * (r - 12), h / 2 - 2, HQ_Z + Math.sin(a) * (r - 12));
      m.rotation.y = R() * 6;
      this.scene.add(m);
    }

    this.craft = craftModel(0, geos);
    this.scene.add(this.craft.group);
    this.glow = new Particles(200, glowTexture(), true, 32);
    this.glow.mesh.layers.set(LAYER.FX);
    this.scene.add(this.glow.mesh);
  }

  attachTerrain(): void {
    this.scene.add(this.terrain.group);
  }

  resize(w: number, h: number): void {
    this.camera.aspect = w / Math.max(1, h);
    this.camera.updateProjectionMatrix();
  }

  frame(dt: number): void {
    this.time += dt;
    const t = this.time;
    this.terrain.update(t);
    this.hq.update(t);
    const crX = HQ_X;
    const crZ = HQ_Z;
    const crY = PAD_TOP + HOVER + Math.sin(t * 1.3) * 0.06;
    // Slow orbit: a gentle swing across the front-left arc of the base (about 2.5 minutes per sweep).
    const a = this.mood === 'title' ? ORBIT_MID + Math.sin(t * 0.042) * ORBIT_SWING : END_ANGLE + Math.sin(t * 0.03) * 0.12;
    const cam = this.camera;
    // Narrow (portrait) screens pull back so the whole jet stays in frame.
    const dist = ORBIT_DIST * Math.max(1, 1.25 / cam.aspect);
    const cx = crX + Math.sin(a) * dist;
    const cz = crZ + Math.cos(a) * dist;
    cam.position.set(cx, PAD_TOP + ORBIT_HEIGHT + Math.sin(t * 0.21) * 0.08, cz);
    const fwd = new THREE.Vector3(crX - cx, 0, crZ - cz).normalize();
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    // Aim left of the jet so it sits right of centre, clear of the menu.
    const halfW = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * Math.min(cam.aspect, 2) * dist;
    const shift = halfW * JET_SCREEN_X * Math.min(1, cam.aspect / 1.5);
    cam.lookAt(crX - right.x * shift, crY + 0.35, crZ - right.z * shift);
    const pdir = fwd.clone().multiplyScalar(260).addScaledVector(right, 70);
    this.planet.position.set(cx + pdir.x, 85, cz + pdir.z);
    this.planet.rotation.y = t * 0.03;
    this.sun.position.set(crX - 30, 30, crZ - 40);
    this.sun.target.position.set(crX, 0, crZ);
    this.sun.target.updateMatrixWorld();
    // Rim from behind the jet (as the camera sees it), a little above; key from over the camera's right shoulder.
    this.rim.position.set(crX + fwd.x * 10 - right.x * 3, crY + 4, crZ + fwd.z * 10 - right.z * 3);
    this.rim.target.position.set(crX, crY, crZ);
    this.key.position.set(cx + right.x * 6, crY + 6, cz + right.z * 6);
    this.key.target.position.set(crX, crY, crZ);
    this.rim.target.updateMatrixWorld();
    this.key.target.updateMatrixWorld();
    const yaw = PARK_YAW;
    this.craft.group.position.set(crX, crY, crZ);
    this.craft.dart.rotation.set(Math.sin(t * 0.7) * 0.03, yaw, Math.sin(t * 0.9) * 0.025, 'YXZ');
    this.craft.group.visible = this.mood !== 'lost';
    const ca = Math.cos(yaw);
    const sa = -Math.sin(yaw);
    if (this.mood !== 'lost') {
      // Downwash: a soft team-blue glow on the pad under the jet.
      this.glow.draw(crX, PAD_TOP + 0.05, crZ, 2.2, 0x3d8bff, 0.22 + Math.sin(t * 5) * 0.03);
      for (const off of [-NOZZLE_SIDE, NOZZLE_SIDE]) {
        const ox = -sa * off;
        const oz = ca * off;
        this.glow.draw(crX - ca * NOZZLE_BACK + ox, crY, crZ - sa * NOZZLE_BACK + oz, 0.7, 0x6fc8ff, 0.9);
        this.glow.draw(crX - ca * (NOZZLE_BACK + 0.3) + ox, crY, crZ - sa * (NOZZLE_BACK + 0.3) + oz, 0.45, 0x3d8bff, 0.7);
      }
      if (Math.random() < 0.6) this.glow.emit(crX - ca * (NOZZLE_BACK + 0.35), crY, crZ - sa * (NOZZLE_BACK + 0.35), { vx: -ca * 2, vz: -sa * 2, life: 0.35, s0: 0.35, s1: 0.05, color: 0x6fc8ff, alpha: 0.6 });
    }
    this.glow.update(dt);
    this.hemi.color.setHex(this.mood === 'lost' ? 0xffb0a0 : 0xb8c0ff);
  }
}
