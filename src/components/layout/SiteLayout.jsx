import { useSyncExternalStore } from 'react'
import { Outlet, useLinkClickHandler, useLocation } from 'react-router-dom'
import { useEclipse } from '../../hooks/useEclipse'
import { useProfileDate } from '../../hooks/useProfileDate'
import { SiteHeader } from './SiteHeader'
import { SiteFooter } from './SiteFooter'
import { RouteEffects } from './RouteEffects'
import { SmoothScroll } from '../motion/SmoothScroll'
import { PageMotion } from '../motion/PageMotion'

const subscribeReady = () => () => {}
const clientReady = () => true
const serverReady = () => false

export function SiteLayout() {
  const ready = useSyncExternalStore(subscribeReady, clientReady, serverReady)
  const { date, year, age } = useProfileDate()
  const eclipse = useEclipse()
  const location = useLocation()
  const skipToContent = useLinkClickHandler('#conteudo', {
    state: { instantScroll: true },
  })

  return (
    <>
      <SmoothScroll />
      <div className="site-shell" data-ready={ready} data-day={date} onClickCapture={eclipse}>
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
    </>
  )
}
