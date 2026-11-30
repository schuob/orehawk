import * as THREE from 'three';
import { UNIT_TYPES, type UnitType } from '../../sim/config';
import { type UnitGeos, unitModel } from './models';
import { LAYER } from './pixel-pass';

export function renderUnitIcons(renderer: THREE.WebGLRenderer, geos: UnitGeos, ow = 160, oh = 112): Record<UnitType, string> {
  const w = ow * 2;
  const h = oh * 2;
  const scene = new THREE.Scene();
  const hemi = new THREE.HemisphereLight(0xd0d8ff, 0x403848, 1.4);
  const sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.position.set(-2, 4, 3);
  scene.add(hemi, sun);
  // Voxel models live on the pixel layer; icons render them directly at full res.
  hemi.layers.enableAll();
  sun.layers.enableAll();
  const cam = new THREE.PerspectiveCamera(30, w / h, 0.1, 50);
  cam.layers.set(LAYER.PIXEL);
  const rt = new THREE.WebGLRenderTarget(w, h, { colorSpace: THREE.SRGBColorSpace });
  const pixels = new Uint8Array(w * h * 4);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const small = document.createElement('canvas');
  small.width = ow;
  small.height = oh;
  const sctx = small.getContext('2d');
  const out = {} as Record<UnitType, string>;
  const prevTarget = renderer.getRenderTarget();
  const prevClear = renderer.getClearColor(new THREE.Color());
  const prevAlpha = renderer.getClearAlpha();
  renderer.setClearColor(0x000000, 0);
  for (const t of UNIT_TYPES) {
    const m = unitModel(geos, t, 0);
    m.rotation.y = 0.65;
    scene.add(m);
    const size = t === 'drone' ? 0.95 : 1.55;
    const y = t === 'drone' ? 0.0 : 0.25;
    cam.position.set(size * 1.6, y + size * 1.25, size * 2.2);
    cam.lookAt(0, y, 0);
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(scene, cam);
    renderer.readRenderTargetPixels(rt, 0, 0, w, h, pixels);
    scene.remove(m);
    if (ctx && sctx) {
      const img = ctx.createImageData(w, h);
      for (let row = 0; row < h; row++) img.data.set(pixels.subarray((h - 1 - row) * w * 4, (h - row) * w * 4), row * w * 4);
      ctx.putImageData(img, 0, 0);
      sctx.clearRect(0, 0, ow, oh);
      sctx.drawImage(canvas, 0, 0, ow, oh);
      out[t] = small.toDataURL();
    } else out[t] = '';
  }
  renderer.setRenderTarget(prevTarget);
  renderer.setClearColor(prevClear, prevAlpha);
  rt.dispose();
  return out;
}
