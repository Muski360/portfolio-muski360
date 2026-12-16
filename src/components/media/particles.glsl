uniform float density;
out vec4 tint;

void main() {
  float id = float(gl_VertexID);
  float a = hash(vec2(id, 12.7));
  float b = hash(vec2(id, 61.3));
  float c = hash(vec2(id, 32.5));
  float seed = hash(vec2(id, 75.1));
  // A sparse, soft foreground passes the two denser, slower layers.
  float layer = seed > .955 ? 1. : (seed > .56 ? .5 : 0.);
  float angle = 6.2831853 * a + time * (.11 + .14 * (1. - b) + .16 * layer);
  vec2 orbit;
  float opacity;
  if (id < 0.42 * density) {
    // The lensed image wraps around the dark core.
    vec2 dir = vec2(cos(angle), sin(angle));
    float spread = pow(c, 3.0) * .56 + .06;
    orbit = dir * (.99 + spread * b);
    opacity = .8 - .58 * c;
  } else {
    // Edge-on orbits at different radii and angular velocities.
    float extent = 1.03 + b * max(2.5, resolution.x / radius() * .65);
    float x = cos(angle) * extent;
    float y = sin(angle) * (.04 + extent * .046);
    y += (seed - .5) * (.1 + .86 * pow(c, 4.0));
    orbit = vec2(x, y);
    opacity = smoothstep(.65, 1.35, abs(x)) * (.84 - .42 * c);
    if (sin(angle) < 0.) opacity += .35;
  }

  vec2 pos = center() + transpose(rotation()) * orbit * radius();
  float fade = visibilityAt(pos / resolution) * plasmaStrength;
  vec2 push = vec2(0.);
  vec2 drift = (trail[0].xy - trail[samples - 1].xy) * resolution / reach;
  drift /= max(1., length(drift));
  for (int i = 0; i < samples; ++i) {
    vec2 delta = (pos - trail[i].xy * resolution) / reach;
    vec2 tangent = vec2(-delta.y, delta.x);
    float weight = exp(-3.5 * dot(delta, delta)) * trail[i].z;
    push += (.44 * delta + .93 * tangent + .24 * drift) * weight;
  }
  pos += reach * push * (.62 + .72 * layer);
  float approach = 1. - smoothstep(-1.6, 1.6, orbit.x);
  float energy = opacity * (.16 + .53 * seed) * fade * (.53 + .65 * approach);
  if (layer == 1.) energy *= .46;
  tint = vec4(mix(vec3(1., .29, .045), vec3(1., .94, .72), seed * approach), energy);
  float size = .85 + layer * layer * 2.65;
  gl_PointSize = clamp(size * resolution.y / 900., 1., 6.);
  gl_Position = vec4(2. * (pos + vec2(0., extension)) / vec2(resolution.x, resolution.y + extension) - 1., 0., 1.);
}
