import * as THREE from 'three';

/*
 * The game's overall look: the colour grade applied to every frame, and the shared
 * lighting environment (sky and reflections) used by the battlefield and the title.
 */

/** Where the low, setting sun glows in the sky (the title's key light comes from the same side). */
export const SKY_SUN = new THREE.Vector3(-0.6, 0.12, -0.8).normalize();
/** Haze colours the fog fades into: dusty rose on the title, a deeper warm dusk over the battlefield. */
export const TITLE_HAZE = 0x4a2a36;
export const GAME_HAZE = 0x3a2630;

let sky: THREE.DataTexture | null = null;
let skyEnv: THREE.Texture | null = null;

/**
 * The sky as buildings reflect it, pre-filtered (PMREM: blurred per roughness level), built once.
 * It is the same dusk sky, brighter and with the warm horizon band stretched up the dome:
 * the battle camera looks down, so flat roofs and the decks mirror the upper sky, which in the
 * real dome is too dark to show. This way panels and glass visibly catch violet and warm dusk light.
 */
export function skyEnvironment(renderer: THREE.WebGLRenderer): THREE.Texture {
  if (skyEnv) return skyEnv;
  const pm = new THREE.PMREMGenerator(renderer);
  const src = paintSky(256, 128, 0.45, 2.2);
  skyEnv = pm.fromEquirectangular(src).texture;
  src.dispose();
  pm.dispose();
  return skyEnv;
}

/**
 * The sky dome as an HDR equirectangular texture (built once, shared): deep indigo overhead,
 * violet above a warm dusty horizon, a hot sun disc with a wide orange glow, and dark haze
 * below the horizon (all the top-down battle camera ever sees of it, past the map edges).
 * Linear light; the sun core is bright enough to bloom.
 */
export function skyTexture(): THREE.DataTexture {
  sky ??= paintSky(1024, 512, 1, 1);
  return sky;
}

/**
 * Paints the sky into a W x H equirect texture. `stretch` < 1 squeezes the sky's elevation
 * so the horizon colours climb further up the dome; `gain` scales the whole sky's brightness.
 */
function paintSky(W: number, H: number, stretch: number, gain: number): THREE.DataTexture {
  const data = new Uint16Array(W * H * 4);
  const lin = (hex: number, k = 1): THREE.Color => new THREE.Color(hex).multiplyScalar(k);
  const zenith = lin(0x07061a);
  const mid = lin(0x2a1840);
  const horizon = lin(0xa0584e);
  const below = lin(0x5a3038);
  const ground = lin(0x1a1018);
  const glowCol = lin(0xff9a50);
  const sunCol = lin(0xfff0d0);
  const sx = SKY_SUN.x;
  const sy = SKY_SUN.y;
  const sz = SKY_SUN.z;
  const c = new THREE.Color();
  const toHalf = THREE.DataUtils.toHalfFloat;
  for (let j = 0; j < H; j++) {
    // Row 0 is the bottom of the texture (straight down); three's equirect mapping uses asin(y).
    const el = ((j + 0.5) / H - 0.5) * Math.PI;
    const y = Math.sin(el);
    const ce = Math.cos(el);
    const ys = y * stretch;
    if (ys >= 0) {
      if (ys < 0.28) c.copy(horizon).lerp(mid, Math.pow(ys / 0.28, 0.8));
      else c.copy(mid).lerp(zenith, Math.pow((ys - 0.28) / 0.72, 0.6));
    } else {
      const t = Math.min(1, -ys / 0.4);
      c.copy(below).lerp(ground, t * t * (3 - 2 * t));
    }
    c.multiplyScalar(gain);
    const r0 = c.r;
    const g0 = c.g;
    const b0 = c.b;
    for (let i = 0; i < W; i++) {
      const az = ((i + 0.5) / W - 0.5) * Math.PI * 2;
      const s = Math.max(0, ce * Math.cos(az) * sx + y * sy + ce * Math.sin(az) * sz);
      // Sun: a small hot core, a tight halo, and a wide warm glow that hugs the horizon.
      const core = Math.pow(s, 2400) * 12;
      // Halo stays under the bloom threshold, so only the core blooms (a big blooming halo shows the blur's square edges).
      const halo = Math.pow(s, 160) * 0.3;
      const wide = Math.pow(s, 8) * 0.32 * gain * Math.exp(-Math.abs(ys) * 5);
      const k = (i + j * W) * 4;
      data[k] = toHalf(r0 + core * sunCol.r + (halo + wide) * glowCol.r);
      data[k + 1] = toHalf(g0 + core * sunCol.g + (halo + wide) * glowCol.g);
      data[k + 2] = toHalf(b0 + core * sunCol.b + (halo + wide) * glowCol.b);
      data[k + 3] = toHalf(1);
    }
  }
  const tex = new THREE.DataTexture(data, W, H, THREE.RGBAFormat, THREE.HalfFloatType);
  tex.mapping = THREE.EquirectangularReflectionMapping;
  tex.colorSpace = THREE.LinearSRGBColorSpace;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Colour grade, run on the linear HDR frame after bloom and before tone mapping:
 * a little more saturation and contrast, cool shadows and warm highlights, and a soft vignette.
 * Inputs are already NaN-free (the sanitize pass runs first), and every pow() gets a
 * non-negative base, so the grade can't create NaN either.
 */
export const GradeShader = {
  name: 'GradeShader',
  uniforms: {
    tDiffuse: { value: null },
    // Tuned for Neutral tone mapping, which already keeps more colour than ACES.
    saturation: { value: 1.12 },
    contrast: { value: 1.12 },
    shadowTint: { value: new THREE.Vector3(0.88, 0.95, 1.16) },
    highTint: { value: new THREE.Vector3(1.1, 1.02, 0.88) },
    vignette: { value: 0.4 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }`,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform float saturation, contrast, vignette;
    uniform vec3 shadowTint, highTint;
    varying vec2 vUv;
    void main() {
      vec3 c = max(texture2D(tDiffuse, vUv).rgb, 0.0);
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = max(mix(vec3(l), c, saturation), 0.0);
      // Contrast around mid-grey, in linear light.
      c = 0.18 * pow(c / 0.18, vec3(contrast));
      // Split tone: cool in the shadows, warm in the highlights.
      c *= mix(shadowTint, highTint, smoothstep(0.02, 0.6, l));
      // Vignette: 0 in the middle, 1 in the corners.
      float r = clamp(length(vUv - 0.5) * 1.414, 0.0, 1.0);
      c *= 1.0 - vignette * pow(r, 2.2);
      gl_FragColor = vec4(min(c, vec3(64.0)), 1.0);
    }`,
};
