out vec4 color;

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

// A soft depression follows the pointer, with a smaller swell on either
// side. Distances use the same pixel scale on wide and narrow screens.
float ripple(vec2 uv) {
  float wave = 0.;
  for (int i = 0; i < samples; ++i) {
    vec2 delta = (uv - trail[i].xy) * resolution / reach;
    float x2 = delta.x * delta.x;
    wave += (1. - 4. * x2) * exp(-2. * x2 - 1.35 * delta.y * delta.y) * trail[i].z;
  }
  return wave;
}

// A pair of moving folds peels the scene back. The same signed field
// defines the silhouette, the translucent film and its fine hot rim.
float reveal(vec2 uv, out vec3 edge) {
  edge = vec3(0.);
  float swell = smoothstep(0., .28, progress) * (1. - smoothstep(.58, 1., progress));
  if (swell < .0001 || uv.y > .07) return step(0., uv.y);
  float depth = swell * (1. - .6 * smoothstep(.22, .54, progress));
  if (uv.y < -.32 * depth) return 0.;

  vec2 q = vec2(uv.x * 4., uv.y * 5.);
  float drift = 4.8 * progress + .13 * time;
  q.x += .42 * sin(q.y * 2.4 + drift) + .22 * sin(q.x * 1.5 + drift);
  float current = noise(q * 1.25 + vec2(-drift, .7));
  float crest = .50 + .24 * sin(q.x * 1.65 + drift + current)
                    + .15 * sin(q.x * 3.3 - drift + 1.8 * current)
                    + .12 * (current - .5);
  float thickness = .025 + .252 * crest;
  float pressure = ripple(uv);
  // Keep the silhouette inside the canvas and taper it at the fold.
  float clearance = min(.68 * thickness, 2. * (.28 - thickness));
  float travel = min(clearance * depth, .095 * sqrt(depth));
  float d = uv.y + thickness * depth - pressure * travel;
  float size = max(.65 / resolution.y, .0018) * depth;
  float band = d / size;
  float glint = glow(band * .62) + .34 * glow((band + 5.) * .65);
  float vapor = glow(band * .075);
  // Stretched reflections follow the folds up into the dark layer.
  float thread = plasma(uv.x * 4., d * 27. + current * .52, drift);
  glint += thread * (.32 * vapor + .24 * glow((band - 13.) * .24));
  edge = vec3(1., .39, .095) * (glint + .27 * vapor) * (.28 + current) * swell;
  float film = .42 * smoothstep(-21., 1., band) + .58 * smoothstep(-.9, .9, band);
  return mix(film, 1., smoothstep(-.012 * depth, 0., uv.y));
}

vec3 diskLight(vec2 p, float r, float rim) {
  float phase = time * .24;
  float light = .024 * glow(rim * 1.55) + .12 * glow(rim * 7.0);
  light += .39 * glow(rim * 88.0) + .95 * glow(rim * 340.0);
  light += arc(p, r, 1.035, .115, phase);
  light += .69 * arc(vec2(p.x, -p.y), r, .998, .068, -phase);

  // The near side passes in front of the black core. Perspective compresses
  // its thickness toward the center, while the long tails fade into space.
  float x = abs(p.x);
  float depth = 1.0 / (1.0 + .65 * x * x);
  float y = p.y + .085 * depth;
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

  // Warm emission with separate falloff for the halo and the hot core.
  light *= smoothstep(.0, .11, light);
  vec3 emission = vec3(2.2, .575, .115) * light;
  emission += vec3(.3, .16, .055) * light * light;
  return 1.0 - exp(-emission);
}

void main() {
  vec2 pos = gl_FragCoord.xy - vec2(0., extension);
  vec2 uv = pos / resolution;
  vec3 edge;
  float alpha = reveal(uv, edge);
  if (alpha == 0.) {
    color = vec4(0.);
    return;
  }
  vec2 p = rotation() * (pos - center()) / radius();
  float r = length(p);
  float rim = r - .938;
  float visibility = visibilityAt(uv);
  vec3 rgb = vec3(0.);
  if (plasmaStrength > 0.) {
    rgb = diskLight(p, r, rim) * visibility * plasmaStrength;
  }

  // Keep the same radius through the eclipse. The liquid film remains
  // independent, so the profile can pass in front of the last arc.
  float eclipse = (1. - plasmaStrength) * (1. - smoothstep(.44, .83, progress));
  float line = glow(rim * 235.) + .17 * glow(rim * 24.);
  rgb += vec3(1., .38, .085) * line * eclipse * mix(.28, .92, visibility);
  float dither = (hash(gl_FragCoord.xy) - .5) / 180.0;
  color = vec4((vec3(.012 + dither) + rgb + edge) * alpha, alpha);
}
