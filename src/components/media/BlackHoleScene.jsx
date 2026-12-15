import { useEffect, useRef } from 'react'
import { useMotion } from '../../hooks/useMotion'

export function BlackHoleScene() {
  const canvas = useRef(null)
  const { paused } = useMotion()

  useEffect(() => {
    if (paused || !window.IntersectionObserver || !window.ResizeObserver) return
    let cancelled = false
    let dispose
    import('./blackHole')
      .then(({ animateScene }) => {
        if (!cancelled) dispose = animateScene(canvas.current)
      })
      .catch(() => {
        // Keep the prerendered frame if the enhancement cannot load.
      })
    return () => {
      cancelled = true
      dispose?.()
    }
  }, [paused])

  return (
    <div className="black-hole" aria-hidden="true">
      <picture>
        <source media="(max-aspect-ratio: 83/100)" srcSet="/media/orbit-mobile.webp" />
        <img src="/media/orbit.webp" fetchPriority="high" alt="" />
      </picture>
      <canvas ref={canvas} />
    </div>
  )
}
