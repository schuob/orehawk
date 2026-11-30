import * as THREE from 'three';
import { Particles, glowTexture } from './fx';
import { type CraftModel, type UnitGeos, craftModel, planetGeometry } from './models';
import { LAYER, lightAllLayers } from './pixel-pass';
import { type TerrainBuild, rng } from './terrain';
import { VW } from './vox-craft';

/** The voxel jet's nozzles: 13 voxels behind its centre, 1.5 either side. */
const NOZZLE_BACK = 13 * VW;
const NOZZLE_SIDE = 1.5 * VW;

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

  constructor(
    readonly terrain: TerrainBuild,
    geos: UnitGeos,
  ) {
    const bg = document.createElement('canvas');
    bg.width = 4;
    bg.height = 256;
    const g = bg.getContext('2d');
    if (g) {
      const gr = g.createLinearGradient(0, 0, 0, 256);
      gr.addColorStop(0, '#05060a');
      gr.addColorStop(0.55, '#121119');
      gr.addColorStop(1, '#2a2632');
      g.fillStyle = gr;
      g.fillRect(0, 0, 4, 256);
    }
    const bgTex = new THREE.CanvasTexture(bg);
    bgTex.colorSpace = THREE.SRGBColorSpace;
    this.scene.background = bgTex;
    this.scene.fog = new THREE.Fog(0x1c1a24, 26, 70);
    this.hemi = new THREE.HemisphereLight(0xb8c0ff, 0x302a38, 0.8);
    this.sun = new THREE.DirectionalLight(0xffe6cc, 2.4);
    this.sun.position.set(-30, 30, -40);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(1024, 1024);
    const sc = this.sun.shadow.camera;
    sc.left = -20;
    sc.right = 20;
    sc.top = 20;
    sc.bottom = -20;
    sc.far = 120;
    this.sun.shadow.bias = -0.001;
    this.sun.shadow.normalBias = 0.04;
    this.scene.add(this.hemi, this.sun, this.sun.target);
    lightAllLayers(this.hemi, this.sun);

    const R = rng(99);
    const starPos = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const a = R() * Math.PI * 2;
      const e = 0.04 + R() * 1.2;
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
      m.position.set(32 + Math.cos(a) * r, h / 2 - 2, 24 + Math.sin(a) * r);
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
    const a = t * 0.025 + (this.mood === 'title' ? 0 : 2.2);
    const cx = 30 + Math.cos(a) * 18;
    const cz = 30 + Math.sin(a) * 12;
    const cam = this.camera;
    cam.position.set(cx, 6.5 + Math.sin(t * 0.2) * 0.4, cz);
    const lookX = cx + Math.cos(a + 2.2) * 30;
    const lookZ = cz + Math.sin(a + 2.2) * 30;
    cam.lookAt(lookX, 5.5, lookZ);
    const fwd = new THREE.Vector3(lookX - cx, 0, lookZ - cz).normalize();
    const right = new THREE.Vector3(-fwd.z, 0, fwd.x);
    const pdir = fwd.clone().multiplyScalar(260).addScaledVector(right, 70);
    this.planet.position.set(cx + pdir.x, 85, cz + pdir.z);
    this.planet.rotation.y = t * 0.03;
    this.sun.position.set(cx - 30, 30, cz - 40);
    this.sun.target.position.set(cx + fwd.x * 10, 0, cz + fwd.z * 10);
    this.sun.target.updateMatrixWorld();
    const crX = cx + fwd.x * 9 + right.x * 3.2;
    const crZ = cz + fwd.z * 9 + right.z * 3.2;
    const crY = 5.3 + Math.sin(t * 1.6) * 0.18;
    const yaw = Math.atan2(-(right.z * 0.6 + fwd.z * -0.4), right.x * 0.6 + fwd.x * -0.4);
    this.craft.group.position.set(crX, crY, crZ);
    this.craft.dart.rotation.set(Math.sin(t * 0.9) * 0.08, yaw, -0.05, 'YXZ');
    this.craft.group.visible = this.mood !== 'lost';
    const ca = Math.cos(yaw);
    const sa = -Math.sin(yaw);
    if (this.mood !== 'lost') {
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
