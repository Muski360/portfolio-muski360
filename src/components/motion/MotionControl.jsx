import { useMotion } from '../../hooks/useMotion'
import { usePage } from '../../hooks/usePage'

export function MotionControl() {
  const { paused, reduced, toggle } = useMotion()
  const { en } = usePage()
  const label = reduced
    ? (en ? 'Reduced motion enabled by system' : 'Movimento reduzido pelo sistema')
    : paused ? (en ? 'Enable motion' : 'Ativar movimento') : (en ? 'Pause motion' : 'Pausar movimento')
  return (
    <button className="motion-control icon-button" type="button" onClick={toggle}
      disabled={reduced} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
        <path d={paused ? 'M7 4l13 8-13 8z' : 'M6 5h4v14H6zM14 5h4v14h-4z'} />
      </svg>
    </button>
  )
}
