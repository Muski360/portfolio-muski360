#version 300 es
precision highp float;

// Positions are in hero pixels, with the origin at the lower left. The
// drawing buffer continues below zero to uncover the profile underneath.
uniform vec2 resolution;
uniform float time;
uniform float progress;
uniform float plasmaStrength;
uniform float reach;
uniform float extension;
const int samples = 6;
uniform vec3 trail[samples];

vec2 center() {
  // The canvas scrolls with the page. Offset 80% of that travel inside it.
  return vec2(.5, .5 - .8 * progress) * resolution;
}

float radius() {
  return min(.278 * resolution.y, .335 * resolution.x);
}

mat2 rotation() {
  // The delayed sample tilts both the gas and the grains around the fixed core.
  vec3 hand = trail[samples - 1];
  float angle = .272 + .065 * (hand.y - .5) * hand.z * float(samples);
  float c = cos(angle), s = sin(angle);
  return mat2(c, s, -s, c);
}

float visibilityAt(vec2 uv) {
  float bottom = mix(.255, .36, 1. - smoothstep(.5, 1.15, resolution.x / resolution.y));
  return smoothstep(.08, bottom, uv.y) * smoothstep(.06, .24, 1. - uv.y);
}

float hash(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}
