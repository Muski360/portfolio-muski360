import { useRef, useLayoutEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { usePage } from '../../hooks/usePage'
import { Brand } from './Brand'
import { MotionControl } from '../motion/MotionControl'
import { Arrow } from '../ui/Arrow'

function Navigation({ close }) {
  const { en, route, projects, about, section } = usePage()
  const { hash } = useLocation()
  const active = hash === '#' + section('contact') ? 'contact'
    : route.id === 'about' ? 'about' : route.project || hash === '#' + section('projects') ? 'projects' : ''
  return (
    <nav className="main-nav" aria-label={en ? 'Main' : 'Principal'}>
      <Link to={projects} aria-current={active === 'projects' ? 'location' : undefined} onClick={close}>
        {en ? 'Projects' : 'Projetos'}
      </Link>
      <Link to={about} aria-current={active === 'about' ? 'page' : undefined} onClick={close}>
        {en ? 'About' : 'Sobre'}
      </Link>
      <Link to={'#' + section('contact')} aria-current={active === 'contact' ? 'location' : undefined} onClick={close}>
        {en ? 'Contact' : 'Contato'} <Arrow diagonal />
      </Link>
    </nav>
  )
}

export function SiteHeader() {
  const { en, alternate, home } = usePage()
  const { key } = useLocation()
  const menu = useRef(null)
  const close = () => menu.current.close()
  useLayoutEffect(() => {
    menu.current.close()
    const desktop = matchMedia('(min-width: 761px)')
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [key])
  return (
    <header className="site-header wrap">
      <Brand />
      <Navigation />
      <div className="header-controls">
        <nav className="language" aria-label={en ? 'Language' : 'Idioma'}>
          {['pt', 'en'].map(l => {
            const label = l === 'en' ? 'English' : 'Português'
            return (l === 'en') === en
              ? <span key={l} aria-current="true" lang={l} aria-label={label}>{l.toUpperCase()}</span>
              : <Link key={l} to={alternate} hrefLang={l} lang={l} aria-label={label}>{l.toUpperCase()}</Link>
          })}
        </nav>
        <MotionControl />
        <button className="icon-button menu-toggle" aria-controls="menu" aria-haspopup="dialog"
          aria-label={en ? 'Open menu' : 'Abrir menu'} onClick={() => menu.current.showModal()}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 8h22M1 16h22" stroke="currentColor" strokeWidth="2"/></svg>
        </button>
      </div>
      <dialog id="menu" className="menu" ref={menu} aria-label="Menu"
        onClick={e => { if (e.target === e.currentTarget) close() }}>
        <div className="menu-head">
          <Link onClick={close} to={home}>{en ? 'Home' : 'Início'}</Link>
          <button className="icon-button" aria-label={en ? 'Close menu' : 'Fechar menu'} onClick={close}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 4 16 16M20 4 4 20" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
        </div>
        <Navigation close={close} />
      </dialog>
    </header>
  )
}
