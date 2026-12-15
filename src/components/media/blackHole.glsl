#version 300 es
precision highp float;

uniform vec2 resolution;
uniform vec2 pointer;
uniform float time;
uniform float approach;
out vec4 color;

float hash(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)), hash(i + 1.0), f.x), f.y);
}

float glow(float x) {
  return exp2(-abs(x));
}

// Differential rotation: fine threads shear past the broader knots of gas.
float plasma(float along, float across, float phase) {
  vec2 flow = vec2(along * 1.35 - phase, across * 3.0);
  float eddy = noise(flow * vec2(.62, 1.2));
  flow.y += .55 * eddy + .13 * noise(flow * 3.0);
  flow.x -= phase * (.3 + .18 * across);
  float streak = noise(flow * vec2(1.8, 4.0));
  float thread = noise(flow * vec2(3.7, 11.0));
  float fine = noise(flow * vec2(7.0, 23.0));
  float light = .55 * eddy + .62 * streak + .44 * thread + .2 * fine;
  return light * light;
}

// The back of the disk bends up over the shadow and folds below it.
// A smooth union joins each lensed image to the edge-on outer disk.
float arc(vec2 p, float r, float radius, float width, float phase) {
  float edge = r - radius;
  float join = max(.36 - abs(edge - p.y), 0.0);
  float d = min(edge, p.y) - join * join / 1.44;
  float t = d / width;
  float band = .46 * glow(t * 1.5) + .14 * glow(t * .43);
  if (abs(t) < 4.5) {
    float path = p.x + .85 * atan(p.x, max(.001, p.y));
    float strands = plasma(path, t, phase);
    band += strands * (.85 * glow(t * 2.1) + .74 * glow((t + .45) * 6.0)
           + .34 * glow((t - .62) * 4.5));
  }
  return band * smoothstep(-.08, .14, p.y);
}

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 point = (uv - .5 - .018 * pointer) * resolution;
  float radius = min(.278 * resolution.y, .335 * resolution.x);
  float inclination = .272 + pointer.x * .042 - approach * .055;
  float c = cos(inclination), s = sin(inclination);
  vec2 p = mat2(c, s, -s, c) * point / (radius * (1.0 + approach));
  float r = length(p);
  float phase = time * .24 + approach * 1.15;
  float rim = r - .938;
  float light = .024 * glow(rim * 1.55) + .12 * glow(rim * 7.0);
  light += .39 * glow(rim * 88.0) + .95 * glow(rim * 340.0);
  light += arc(p, r, 1.035 + pointer.y * .035, .115, phase);
  light += .69 * arc(vec2(p.x, -p.y), r, .998 - pointer.y * .02, .068, -phase);

  // The near side passes in front of the black core. Perspective compresses
  // its thickness toward the center, while the long tails fade into space.
  float x = abs(p.x);
  float depth = 1.0 / (1.0 + .65 * x * x);
  float y = p.y + (.085 + .032 * pointer.y) * depth;
  float thickness = .048 + .033 * min(x, 4.0);
  float t = y / thickness;
  float front = glow(t * 1.4) * .52 + .13 * glow(t * .29);
  if (abs(t) < 4.0) {
    float gas = plasma(p.x, t, -phase * 1.45);
    front += gas * (.91 * glow(t * 2.4) + .75 * glow((t - .4) * 7.0)
           + .28 * glow((t + .65) * 5.0));
  }
  // A single brighter region orbits the rim in 26 seconds. Work in
  // Cartesian coordinates so the glow never jumps at the angle seam.
  vec2 orbit = vec2(cos(phase), sin(phase));
  light *= (1.0 + .52 * glow(length(p - orbit) * 2.9));
  light *= mix(.06, 1.0, smoothstep(.62, .965, r));
  light += front * (.94 - .47 * depth);
  light *= (1.0 + .26 * cos(p.x * 1.68 + phase)) / (1.0 + .105 * x * x);
  light *= 1.0 + .22 * approach;

  // Warm emission with separate falloff for the halo and the hot core.
  light *= smoothstep(.0, .11, light);
  vec3 emission = vec3(2.2, .575, .115) * light;
  emission += vec3(.3, .16, .055) * light * light;
  vec3 rgb = 1.0 - exp(-emission);
  rgb *= smoothstep(.08, .255, uv.y) * smoothstep(.06, .24, 1.0 - uv.y);
  float dither = (hash(gl_FragCoord.xy) - .5) / 180.0;
  color = vec4(vec3(.012 + dither) + rgb, 1.0);
}
