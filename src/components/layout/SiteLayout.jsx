import { useSyncExternalStore } from 'react'
import { Outlet, useLinkClickHandler, useLocation } from 'react-router-dom'
import { useProfileDate } from '../../hooks/useProfileDate'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { RouteEffects } from './RouteEffects'
import { MotionProvider } from '../motion/MotionProvider'
import { SmoothScroll } from '../motion/SmoothScroll'
import { PageMotion } from '../motion/PageMotion'

const subscribeReady = () => () => {}
const clientReady = () => true
const serverReady = () => false

export function SiteLayout() {
  const ready = useSyncExternalStore(subscribeReady, clientReady, serverReady)
  const { date, year, age } = useProfileDate()
  const location = useLocation()
  const skipToContent = useLinkClickHandler('#conteudo', {
    state: { instantScroll: true },
  })

  return (
    <MotionProvider>
      <SmoothScroll />
      <div className="site-shell" data-ready={ready} data-day={date}>
        <a className="skip-link" href="#conteudo" onClick={skipToContent}>
          Pular para o conteúdo
        </a>
        <SiteHeader />
        <RouteEffects />
        <PageMotion key={location.pathname}>
          <Outlet context={{ age }} />
        </PageMotion>
        <SiteFooter year={year} />
      </div>
    </MotionProvider>
  )
}
