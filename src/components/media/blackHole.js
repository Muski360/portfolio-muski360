import fragment from './blackHole.glsl?raw'

// One oversized triangle covers the viewport without a vertex buffer.
const vertex = `#version 300 es
void main() {
  vec2 corner = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
  gl_Position = vec4(corner, 0.0, 1.0);
}`

export function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false })
  if (!gl) return null
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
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
  gl.useProgram(program)
  const uniform = (name) => gl.getUniformLocation(program, name)
  const resolution = uniform('resolution')
  const pointer = uniform('pointer')
  const time = uniform('time')
  const approach = uniform('approach')
  return {
    draw(seconds, zoom, x, y) {
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(resolution, canvas.width, canvas.height)
      gl.uniform2f(pointer, x, y)
      gl.uniform1f(time, seconds)
      gl.uniform1f(approach, zoom)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteProgram(program)
    },
  }
}

export function animateScene(canvas) {
  const hero = canvas.closest('.home-hero')
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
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
  let x = 0
  let y = 0
  let targetX = 0
  let targetY = 0
  let height
  let compact

  function resize() {
    const width = canvas.clientWidth
    height = canvas.clientHeight
    compact = width <= 650
    if (compact) reset()
    const pixels = compact ? 850000 : 2100000
    const scale = quality * Math.min(devicePixelRatio, 2, Math.sqrt(pixels / (width * height)))
    canvas.width = Math.max(1, Math.round(width * scale))
    canvas.height = Math.max(1, Math.round(height * scale))
  }

  function tick(now) {
    frame = requestAnimationFrame(tick)
    // Keep the orbit at 60 fps even on high-refresh displays.
    if (now < nextDraw - 1) return
    nextDraw = Math.max(nextDraw + 1000 / 60, now)
    const delta = previous ? now - previous : 0
    previous = now
    elapsed += Math.min(delta, 64) / 1000
    const blend = 1 - Math.exp(-delta / 200)
    x += (targetX - x) * blend
    y += (targetY - y) * blend
    const progress = Math.min(1, Math.max(0, window.scrollY / height))
    const zoom = progress * (1.5 - 0.5 * progress)
    renderer.draw(elapsed, zoom * (compact ? .36 : .64), x, y)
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
    if (compact || !finePointer.matches || event.pointerType === 'touch') return
    const box = hero.getBoundingClientRect()
    targetX = 2 * (event.clientX - box.left) / box.width - 1
    targetY = 1 - 2 * (event.clientY - box.top) / box.height
  }
  function reset() {
    targetX = targetY = 0
  }
  function lost(event) {
    event.preventDefault()
    canvas.classList.remove('is-ready')
    renderer = null
    sync()
  }
  function restore() {
    renderer = createRenderer(canvas)
    sync()
  }

  resize()
  const size = new ResizeObserver(resize)
  size.observe(canvas)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  view.observe(canvas)
  const events = new AbortController()
  const options = { signal: events.signal }
  hero.addEventListener('pointermove', move, options)
  hero.addEventListener('pointerleave', reset, options)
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
    canvas.classList.remove('is-ready')
  }
}
