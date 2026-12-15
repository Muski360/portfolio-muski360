import { useRef } from 'react'
import { gsap } from 'gsap'
import { useGSAP } from '@gsap/react'
import { projects } from '../../data/projects'
import { useMotion } from '../../hooks/useMotion'
import { usePage } from '../../hooks/usePage'
import { Artwork, Film } from '../media/Film'

gsap.registerPlugin(useGSAP)

export function Montage({ current, select }) {
  const { en } = usePage()
  const { paused } = useMotion()
  const frame = useRef(null)
  const touch = useRef(null)
  const previous = useRef(current)

  useGSAP(() => {
    const last = previous.current
    previous.current = current
    if (last === current || paused) return
    const layers = frame.current.children
    const from = last < current ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)'
    gsap.timeline({ defaults: { ease: 'power3.out' } })
      .set(layers[last], { visibility: 'visible' })
      .fromTo(layers[current], { clipPath: from }, { clipPath: 'inset(0 0% 0 0%)', duration: 0.46 })
      .from(layers[current].querySelector('.lockup'), { yPercent: 12, opacity: 0, duration: 0.38 }, 0.1)
      .set(layers[last], { visibility: 'hidden' })
  }, { scope: frame, dependencies: [current, paused], revertOnUpdate: true })

  function swipe(event) {
    if (!touch.current || event.changedTouches.length !== 1) return
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - touch.current.clientX
    const dy = clientY - touch.current.clientY
    touch.current = null
    if (Math.abs(dx) > Math.max(48, Math.abs(dy) * 1.5)) {
      select((current + (dx < 0 ? 1 : -1) + projects.length) % projects.length)
    }
  }

  return (
    <div className="montage"
      onTouchStart={event => {
        touch.current = event.touches.length === 1 && !event.target.closest('dialog') ? event.touches[0] : null
      }}
      onTouchEnd={swipe}>
      <Film project={projects[current]} preview>
        <div ref={frame} className="layers">
          {projects.map((p, i) => (
            <div key={p.id} className={i === current ? 'layer active' : 'layer'}>
              <Artwork project={p} priority={i === 0} />
            </div>
          ))}
        </div>
      </Film>
      <div className="strip" role="group"
        onKeyDown={e => {
          if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return
          e.preventDefault()
          const buttons = Array.from(e.currentTarget.children)
          const step = e.key === 'ArrowRight' ? 1 : -1
          const index = (buttons.indexOf(e.target) + step + buttons.length) % buttons.length
          buttons[index].focus({ preventScroll: true })
          select(index)
        }} aria-label={en ? 'Select a project' : 'Selecionar projeto'}>
        {projects.map((p, i) => (
          <button key={p.id} aria-pressed={i === current} onClick={() => select(i)}>
            <span className="frames">
              <span><img loading="lazy" fetchPriority="low" src={'/media/' + p.id + (p.id === 'autenticai' ? '-720' : '') + '.webp'} alt="" className={p.id} /></span>
              <span><img loading="lazy" fetchPriority="low" src={'/media/' + p.id + '-thumb.webp'} alt="" /></span>
              <span><img loading="lazy" fetchPriority="low" src={'/media/' + p.id + '-detail.webp'} alt="" /></span>
            </span>
            <span className="clip-name"><span>0{i + 1}</span>{p.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
