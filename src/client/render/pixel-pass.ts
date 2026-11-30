import * as THREE from 'three';
import { Pass } from 'three/examples/jsm/postprocessing/Pass.js';

/**
 * Layers used by the pixel pipeline.
 *  WORLD  terrain, buildings, pads' team rings/halos, ore crystals, cable: full resolution, drawn first.
 *  PIXEL  voxel units, craft, voxel debris: drawn at 1/factor resolution, upscaled nearest + 1-px outline.
 *  FX     particles, beams, sparks, health bars: full resolution, drawn last (after the pixel composite).
 *  PROXY  invisible full-res twins of PIXEL meshes that only cast shadows onto the full-res world.
 */
export const LAYER = { WORLD: 0, PIXEL: 1, FX: 2, PROXY: 3 } as const;

const proxyMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });

/** A voxel mesh on the pixel layer, with a shadow-only proxy child at full res. */
export function pixelMesh(geo: THREE.BufferGeometry, mat: THREE.Material, shadow = true): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.layers.set(LAYER.PIXEL);
  m.castShadow = false;
  m.receiveShadow = true;
  if (shadow) {
    const p = new THREE.Mesh(geo, proxyMat);
    p.layers.set(LAYER.PROXY);
    p.castShadow = true;
    m.add(p);
  }
  return m;
}

/**
 * An instanced voxel mesh on the pixel layer plus a shadow-only twin that shares its
 * instance matrices. Keep both counts equal (see syncProxy).
 */
export function pixelInstanced(geo: THREE.BufferGeometry, mat: THREE.Material, count: number): { mesh: THREE.InstancedMesh; proxy: THREE.InstancedMesh } {
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.layers.set(LAYER.PIXEL);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  mesh.count = 0;
  const proxy = new THREE.InstancedMesh(geo, proxyMat, count);
  proxy.instanceMatrix = mesh.instanceMatrix;
  proxy.layers.set(LAYER.PROXY);
  proxy.castShadow = true;
  proxy.frustumCulled = false;
  proxy.count = 0;
  return { mesh, proxy };
}

/** Lights must reach every layer, or the pixel and FX passes render unlit. */
export function lightAllLayers(...lights: THREE.Light[]): void {
  for (const l of lights) l.layers.enableAll();
}

/** Put an object (and children) on one layer. */
export function onLayer<T extends THREE.Object3D>(o: T, layer: number): T {
  o.traverse((c) => c.layers.set(layer));
  return o;
}

const COMP_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const COMP_FS = `
uniform sampler2D map;
uniform sampler2D depthMap;
uniform vec2 texel;
uniform float outline;
uniform vec3 outlineColor;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(map, vUv);
  float d = texture2D(depthMap, vUv).r;
  if (c.a < 0.5) {
    if (outline < 0.5) discard;
    vec2 o[4];
    o[0] = vec2(texel.x, 0.0); o[1] = vec2(-texel.x, 0.0); o[2] = vec2(0.0, texel.y); o[3] = vec2(0.0, -texel.y);
    float hit = 0.0;
    float nd = 1.0;
    for (int i = 0; i < 4; i++) {
      float a = texture2D(map, vUv + o[i]).a;
      if (a > 0.5) { hit = 1.0; nd = min(nd, texture2D(depthMap, vUv + o[i]).r); }
    }
    if (hit < 0.5) discard;
    gl_FragColor = vec4(outlineColor, 1.0);
    gl_FragDepth = nd;
    return;
  }
  gl_FragColor = vec4(c.rgb, 1.0);
  gl_FragDepth = d;
}`;

/**
 * Drop-in replacement for RenderPass in the game's EffectComposer:
 *   [PixelScenePass] -> UnrealBloomPass -> OutputPass
 * 1. world (+shadow proxies) at full res into the composer's HDR buffer;
 * 2. world depth + pixel layer into a 1/factor-res HDR target (nearest);
 * 3. composite that target into the HDR buffer with a 1-px dark outline, writing depth so FX are occluded by units;
 * 4. FX layer at full res on top.
 * Bloom then runs on the composed HDR frame, so emissive voxels (lamps, antenna tips, windows) get the same
 * smooth full-res halo as the effects, while the dark outline never blooms.
 */
export class PixelScenePass extends Pass {
  /** Screen (physical) pixels per pixel-layer pixel. App sets 2 x devicePixelRatio, so blocks are 2 CSS px. */
  factor = 2;
  outline = true;
  outlineColor = new THREE.Color(0.012, 0.01, 0.018);
  private rt: THREE.WebGLRenderTarget | null = null;
  private depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false });
  private quad: THREE.Mesh;
  private qScene = new THREE.Scene();
  private qCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private mat: THREE.ShaderMaterial;

  constructor(
    public scene: THREE.Scene,
    public camera: THREE.Camera,
  ) {
    super();
    this.needsSwap = false;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { map: { value: null }, depthMap: { value: null }, texel: { value: new THREE.Vector2() }, outline: { value: 1 }, outlineColor: { value: this.outlineColor } },
      vertexShader: COMP_VS,
      fragmentShader: COMP_FS,
      // Depth-tested against the full-res world (buildings, terrain): a unit behind a
      // building is cut off on the building's crisp edge, and the outline never draws
      // over a building that stands in front of the unit.
      depthTest: true,
      depthWrite: true,
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat);
    this.quad.frustumCulled = false;
    this.qScene.add(this.quad);
  }

  private target(w: number, h: number): THREE.WebGLRenderTarget {
    const lw = Math.max(1, Math.ceil(w / this.factor));
    const lh = Math.max(1, Math.ceil(h / this.factor));
    if (!this.rt || this.rt.width !== lw || this.rt.height !== lh) {
      this.rt?.dispose();
      this.rt = new THREE.WebGLRenderTarget(lw, lh, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: true });
      this.rt.depthTexture = new THREE.DepthTexture(lw, lh);
      this.rt.depthTexture.minFilter = this.rt.depthTexture.magFilter = THREE.NearestFilter;
    }
    return this.rt;
  }

  render(renderer: THREE.WebGLRenderer, _write: THREE.WebGLRenderTarget, read: THREE.WebGLRenderTarget): void {
    const { scene, camera } = this;
    const cam = camera.layers.mask;
    const autoClear = renderer.autoClear;
    const shadowAuto = renderer.shadowMap.autoUpdate;
    const clear = renderer.getClearColor(new THREE.Color());
    const clearA = renderer.getClearAlpha();
    const bg = scene.background;

    // 1. world at full res; proxies cast unit shadows into the shared shadow map.
    renderer.autoClear = true;
    camera.layers.set(LAYER.WORLD);
    camera.layers.enable(LAYER.PROXY);
    renderer.setRenderTarget(this.renderToScreen ? null : read);
    renderer.render(scene, camera);
    renderer.shadowMap.autoUpdate = false;

    if (this.factor > 1) {
      // 2. low-res: world depth only, then the pixel layer.
      const rt = this.target(read.width, read.height);
      renderer.setRenderTarget(rt);
      renderer.setClearColor(0x000000, 0);
      renderer.clear();
      renderer.autoClear = false;
      scene.background = null;
      camera.layers.set(LAYER.WORLD);
      scene.overrideMaterial = this.depthOnly;
      renderer.render(scene, camera);
      scene.overrideMaterial = null;
      camera.layers.set(LAYER.PIXEL);
      renderer.render(scene, camera);
      // 3. composite.
      this.mat.uniforms.map!.value = rt.texture;
      this.mat.uniforms.depthMap!.value = rt.depthTexture;
      (this.mat.uniforms.texel!.value as THREE.Vector2).set(1 / rt.width, 1 / rt.height);
      this.mat.uniforms.outline!.value = this.outline ? 1 : 0;
      renderer.setRenderTarget(this.renderToScreen ? null : read);
      renderer.render(this.qScene, this.qCam);
    } else {
      renderer.autoClear = false;
      scene.background = null;
      camera.layers.set(LAYER.PIXEL);
      renderer.render(scene, camera);
    }
    // 4. effects at full res.
    camera.layers.set(LAYER.FX);
    renderer.render(scene, camera);

    scene.background = bg;
    camera.layers.mask = cam;
    renderer.autoClear = autoClear;
    renderer.shadowMap.autoUpdate = shadowAuto;
    renderer.setClearColor(clear, clearA);
  }

  dispose(): void {
    this.rt?.dispose();
    this.mat.dispose();
  }
}
