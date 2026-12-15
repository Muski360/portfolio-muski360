import { Link } from 'react-router-dom'
import { usePage } from '../hooks/usePage'
import { Arrow } from '../components/ui/Arrow'

export default function NotFoundPage() {
  const { home, en, route } = usePage()
  return (
    <div className="wrap missing">
      <h1 className="display">404<span className="period" /></h1>
      <p>{route.title}</p>
      <Link className="primary" to={home}>{en ? 'Back home' : 'Voltar ao início'} <Arrow /></Link>
    </div>
  )
}
