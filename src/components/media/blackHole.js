import orbit from './orbit.glsl?raw'
import gas from './blackHole.glsl?raw'
import grains from './particles.glsl?raw'

// One oversized triangle covers the viewport without a vertex buffer.
const vertex = `#version 300 es
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`

const spark = `#version 300 es
precision highp float;
in vec4 tint;
out vec4 color;
void main() {
  float dist = length(gl_PointCoord - .5);
  color = vec4(tint.rgb * tint.a * (1. - smoothstep(.08, .5, dist)), 0.);
}`

function compile(gl, vertexSource, fragmentSource) {
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]]) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(program))
    gl.deleteProgram(program)
    return null
  }
  const names = ['resolution', 'time', 'progress', 'plasmaStrength', 'reach', 'trail[0]', 'extension', 'density']
  const uniforms = Object.fromEntries(names.map(name => [name, gl.getUniformLocation(program, name)]))
  return { program, uniforms }
}

export function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false })
  if (!gl) return null
  const disk = compile(gl, vertex, orbit + gas)
  if (!disk) return null
  const dust = compile(gl, orbit + grains, spark)
  if (!dust) {
    gl.deleteProgram(disk.program)
    return null
  }

  return {
    draw(seconds, progress, trail, compact, height) {
      const count = compact ? 8500 : 24000
      // Hold full brightness for 12% of the hero, then fade to the rim by 44%.
      const t = Math.min(1, Math.max(0, (progress - 0.12) / 0.32))
      const strength = 1 - t * t * (3 - 2 * t)
      gl.viewport(0, 0, canvas.width, canvas.height)
      for (const { program, uniforms } of [disk, dust]) {
        gl.useProgram(program)
        gl.uniform2f(uniforms.resolution, canvas.width, height)
        gl.uniform1f(uniforms.extension, canvas.height - height)
        gl.uniform1f(uniforms.time, seconds)
        gl.uniform1f(uniforms.progress, progress)
        gl.uniform1f(uniforms.plasmaStrength, strength)
        gl.uniform1f(uniforms.reach, Math.min(canvas.width * .16, height * .17))
        gl.uniform3fv(uniforms['trail[0]'], trail)
        if (program === disk.program) {
          gl.disable(gl.BLEND)
          gl.drawArrays(gl.TRIANGLES, 0, 3)
          if (strength === 0) break
        } else {
          // Add light only on visible gas. Keep the liquid mask's alpha.
          gl.enable(gl.BLEND)
          gl.blendFunc(gl.DST_ALPHA, gl.ONE)
          gl.uniform1f(uniforms.density, count)
          gl.drawArrays(gl.POINTS, 0, count)
        }
      }
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteProgram(disk.program)
      gl.deleteProgram(dust.program)
    },
  }
}

export function animateScene(canvas) {
  const hero = canvas.closest('.home-hero')
  let renderer = createRenderer(canvas)
  if (!renderer) return

  let visible = false
  let frame = 0
  let previous = 0
  let nextDraw = 0
  let elapsed = 0
  let quality = 1
  let frames = 0
  let sampleTime = 0
  // A short, time-based chain follows the pointer. Each sample carries a
  // share of the same impulse, so holding still never builds extra force.
  const samples = 6
  const trail = new Float32Array(samples * 3)
  let tracking = false
  let pointerX = 0
  let pointerY = 0
  let tapUntil = 0
  let bufferHeight
  let height
  let compact

  function resize() {
    const width = canvas.clientWidth
    height = hero.clientHeight
    compact = width <= 650
    const pixels = compact ? 850000 : 2100000
    const fullHeight = canvas.clientHeight
    const scale = quality * Math.min(devicePixelRatio, 2, Math.sqrt(pixels / (width * fullHeight)))
    bufferHeight = Math.round(height * scale)
    const w = Math.max(1, Math.round(width * scale))
    const h = Math.max(1, Math.round(fullHeight * scale))
    if (canvas.width !== w) canvas.width = w
    if (canvas.height !== h) canvas.height = h
  }

  function updateTrail(now, delta) {
    const active = tracking || now < tapUntil
    if (!active && trail[2] === 0) return
    const box = hero.getBoundingClientRect()
    let u = (pointerX - box.left) / box.width
    // Negative values correspond to the liquid edge over the profile.
    let v = 1 - (pointerY - box.top) / box.height
    const strength = active && v >= -.5 && v <= 1 ? 1 : 0
    const response = 1 - Math.exp(-delta / 26)
    const ease = 1 - Math.exp(-delta / (strength ? 78 : 145))
    const pressure = trail[2] * samples
    const next = pressure + (strength - pressure) * ease
    if (next < .001 && !strength) {
      trail.fill(0)
      return
    }
    const blend = pressure === 0 ? 1 : response
    for (let i = 0; i < trail.length; i += 3) {
      trail[i] += (u - trail[i]) * blend
      trail[i + 1] += (v - trail[i + 1]) * blend
      trail[i + 2] = next / samples
      u = trail[i]
      v = trail[i + 1]
    }
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    // Keep the orbit at 60 fps even on high-refresh displays.
    if (now < nextDraw - 1) return
    nextDraw = Math.max(nextDraw + 1000 / 60, now)
    const delta = previous ? now - previous : 0
    previous = now
    elapsed += Math.min(delta, 64) / 1000
    const progress = Math.min(1, Math.max(0, window.scrollY / height))
    updateTrail(now, delta)
    renderer.draw(elapsed, progress, trail, compact, bufferHeight)
    if (!delta) canvas.classList.add('is-ready')

    // Downsample only after sustained slow frames, never on a single stall.
    sampleTime += delta
    if (++frames === 45) {
      if (sampleTime / frames > (compact ? 35 : 21) && quality > .56) {
        quality *= .8
        resize()
      }
      frames = sampleTime = 0
    }
  }

  function sync() {
    cancelAnimationFrame(frame)
    previous = 0
    nextDraw = 0
    if (visible && !document.hidden && renderer) frame = requestAnimationFrame(tick)
  }

  function move(event) {
    if (!visible || !event.isPrimary) return
    tracking = true
    pointerX = event.clientX
    pointerY = event.clientY
    if (event.pointerType === 'touch') tapUntil = performance.now() + 170
  }

  function reset() {
    tracking = false
  }

  function lost(event) {
    event.preventDefault()
    canvas.classList.remove('is-ready')
    renderer = null
    canvas.classList.remove('has-renderer')
    sync()
  }

  function restore() {
    renderer = createRenderer(canvas)
    if (renderer) canvas.classList.add('has-renderer')
    sync()
  }

  resize()
  const size = new ResizeObserver(resize)
  size.observe(canvas)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (!visible) {
      canvas.classList.remove('is-ready')
      tapUntil = 0
      trail.fill(0)
      reset()
    }
    sync()
  })
  view.observe(hero)
  canvas.classList.add('has-renderer')
  const events = new AbortController()
  // The canvas extends beyond the hero but must never intercept profile links.
  const options = { signal: events.signal }
  document.addEventListener('pointermove', move, options)
  document.addEventListener('pointerdown', move, options)
  document.addEventListener('pointercancel', reset, options)
  document.addEventListener('pointerup', event => {
    if (event.pointerType === 'touch') reset()
  }, options)
  document.addEventListener('pointerleave', reset, options)
  window.addEventListener('blur', reset, options)
  document.addEventListener('visibilitychange', sync, options)
  canvas.addEventListener('webglcontextlost', lost, options)
  canvas.addEventListener('webglcontextrestored', restore, options)
  return () => {
    cancelAnimationFrame(frame)
    size.disconnect()
    view.disconnect()
    events.abort()
    renderer?.dispose()
    canvas.classList.remove('is-ready', 'has-renderer')
  }
}
