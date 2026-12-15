import { Link, Outlet, useLocation } from 'react-router-dom'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { RouteEffects } from './RouteEffects'
import { MotionProvider } from '../motion/MotionProvider'
import { usePage } from '../../hooks/usePage'

export function SiteLayout() {
  const { route, en, section } = usePage()
  const { pathname } = useLocation()
  return (
    <MotionProvider>
      <div id="top" className="site-shell">
        <Link className="skip-link" to={'#' + section('main')}>
          {en ? 'Skip to content' : 'Pular para o conteúdo'}
        </Link>
        <SiteHeader />
        <RouteEffects />
        <main key={route.id} id={section('main')} tabIndex={-1}>
          <Outlet />
        </main>
        <SiteFooter key={pathname} />
      </div>
    </MotionProvider>
  )
}
