uniform float density;
out vec4 tint;

void main() {
  float id = float(gl_VertexID);
  float a = hash(vec2(id, 12.7));
  float b = hash(vec2(id, 61.3));
  float c = hash(vec2(id, 32.5));
  float seed = hash(vec2(id, 75.1));
  float angle = 6.2831853 * a + time * (.12 + .19 * b);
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
  // Only displace existing grains. Their size and emission are independent
  // of the pointer, including where the displaced orbits cross.
  float fade = visibilityAt(pos / resolution) * plasmaStrength;
  vec2 push = vec2(0.);
  for (int i = 0; i < samples; ++i) {
    vec2 delta = (pos - trail[i].xy * resolution) / reach;
    push += delta * exp(-3.5 * dot(delta, delta)) * trail[i].z;
  }
  // A continuous radial gradient avoids piling grains onto a hard rim.
  pos += reach * push * (.85 + .55 * c);
  float energy = opacity * (.13 + .63 * seed) * fade;
  tint = vec4(mix(vec3(1., .32, .055), vec3(1., .92, .64), seed * seed), energy);
  gl_PointSize = clamp((.65 + seed * seed * 1.65) * resolution.y / 900., 1., 5.);
  gl_Position = vec4(2. * (pos + vec2(0., extension)) / vec2(resolution.x, resolution.y + extension) - 1., 0., 1.);
}
