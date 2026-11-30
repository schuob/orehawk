import * as THREE from 'three';

/*
 * The game's overall look: the colour grade applied to every frame, and the shared
 * lighting environment (sky and reflections) used by the battlefield and the title.
 */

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
    saturation: { value: 1.3 },
    contrast: { value: 1.14 },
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
