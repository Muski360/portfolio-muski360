import { useEffect, useRef } from 'react'
import { useMotion } from '../../hooks/useMotion'

export function OrbitalCursor() {
  const ref = useRef(null)
  const { paused } = useMotion()

  useEffect(() => {
    if (paused) return
    const cursor = ref.current
    const media = matchMedia('(hover: hover) and (pointer: fine) and (forced-colors: none)')
    const events = new AbortController()
    const options = { signal: events.signal, passive: true }
    let x, y, ringX, ringY, targetX, targetY
    let frame = 0
    let previous = 0
    let dirty = false
    let visible = false

    function hide() {
      cancelAnimationFrame(frame)
      frame = previous = 0
      visible = false
      document.body.classList.remove('has-orbital-cursor')
    }

    function draw(now) {
      if (dirty) {
        dirty = false
        const element = document.elementFromPoint(x, y)
        if (!element || element.closest('dialog, summary, input, textarea, select, [contenteditable], video[controls]')) {
          return hide()
        }
        const link = element.closest('a[href], button:enabled, [role="button"]')
        cursor.classList.toggle('is-magnetic', Boolean(link))
        targetX = x
        targetY = y
        if (link) {
          // Only the ring is attracted. Keep the exact click position visible.
          const box = link.getBoundingClientRect()
          const dx = box.left + box.width / 2 - x
          const dy = box.top + box.height / 2 - y
          const pull = Math.min(.35, 12 / Math.max(1, Math.hypot(dx, dy)))
          targetX += dx * pull
          targetY += dy * pull
        }
        cursor.style.setProperty('--point', `translate3d(${x}px, ${y}px, 0)`)
        if (!visible) {
          ringX = x
          ringY = y
          visible = true
          document.body.classList.add('has-orbital-cursor')
        }
      }

      const follow = 1 - Math.exp(-(previous ? now - previous : 16) / 58)
      ringX += (targetX - ringX) * follow
      ringY += (targetY - ringY) * follow
      cursor.style.setProperty('--orbit', `translate3d(${ringX}px, ${ringY}px, 0)`)
      const moving = Math.hypot(targetX - ringX, targetY - ringY) > .1
      previous = moving ? now : 0
      frame = moving ? requestAnimationFrame(draw) : 0
    }

    function schedule() {
      dirty = true
      if (!frame) frame = requestAnimationFrame(draw)
    }

    function move(event) {
      if (event.pointerType !== 'mouse' || !media.matches) return hide()
      x = event.clientX
      y = event.clientY
      schedule()
    }

    document.addEventListener('pointermove', move, options)
    document.addEventListener('pointerdown', move, options)
    document.addEventListener('pointerleave', hide, options)
    document.addEventListener('pointercancel', hide, options)
    document.addEventListener('keydown', hide, options)
    window.addEventListener('blur', hide, options)
    window.addEventListener('scroll', () => { if (visible) schedule() }, options)
    media.addEventListener('change', hide, options)
    return () => {
      events.abort()
      hide()
    }
  }, [paused])

  return (
    <div className="orbital-cursor" ref={ref} aria-hidden="true">
      <span className="cursor-point" />
      <span className="cursor-ring" />
      <span className="cursor-satellite" />
    </div>
  )
}
