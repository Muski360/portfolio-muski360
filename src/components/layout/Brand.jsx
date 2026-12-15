import { Link } from 'react-router-dom'
import { usePage } from '../../hooks/usePage'

export function Brand() {
  const { home, en } = usePage()
  return (
    <Link to={home} className="brand" aria-label={'Murilo Dovigo — ' + (en ? 'Home' : 'Início')}>
      <svg viewBox="0 0 84 38" fill="currentColor" aria-hidden="true">
        <path d="M0 36 8 2h13l3 18L35 2h13l-8 34H29l4-16-10 16h-6l-3-16-4 16z" />
        <path fillRule="evenodd" d="M44 36 52 2h15C79 2 85 10 82 21 80 30 73 36 62 36zm14-10h5c4 0 7-2 8-7s-1-7-5-7h-5z" />
      </svg>
    </Link>
  )
}
