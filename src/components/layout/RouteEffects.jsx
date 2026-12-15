import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { language, metadata, pageTitle, person } from '../../routes'
import { usePage } from '../../hooks/usePage'

export function RouteEffects() {
  const { route } = usePage()
  const location = useLocation()
  const type = useNavigationType()
  const positions = useRef(new Map())
  const previous = useRef(null)

  useLayoutEffect(() => {
    document.documentElement.lang = language(route.lang)
    document.title = pageTitle(route)
    document.head.querySelectorAll('[data-page]').forEach(tag => tag.remove())
    for (const attrs of metadata(route)) {
      const tag = document.createElement(attrs.rel ? 'link' : 'meta')
      for (const [key, value] of Object.entries(attrs)) tag.setAttribute(key, value)
      tag.dataset.page = ''
      document.head.append(tag)
    }
    if (!route.noindex) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.page = ''
      script.text = person(route.lang)
      document.head.append(script)
    }
  }, [route])

  useEffect(() => {
    const restoration = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => { history.scrollRestoration = restoration }
  }, [])

  useLayoutEffect(() => {
    const saved = positions.current
    const last = previous.current
    const target = location.hash && document.getElementById(location.hash.slice(1))
    const restore = type === 'POP' && saved.has(location.key)
    const samePage = last?.id === route.id && last?.lang !== route.lang
    if (restore) window.scrollTo(0, saved.get(location.key))
    else if (target) target.scrollIntoView()
    else if (!samePage) window.scrollTo(0, 0)
    if (target && !restore) target.focus({ preventScroll: true })
    else if (last && !samePage && last !== route) document.querySelector('main')?.focus({ preventScroll: true })
    if (last && last.id !== route.id && type === 'PUSH' && !target) {
      document.querySelector('main')?.classList.add('enter-page')
    }
    previous.current = route
    let y = window.scrollY
    const record = () => { y = window.scrollY }
    window.addEventListener('scroll', record, { passive: true })
    return () => {
      window.removeEventListener('scroll', record)
      saved.set(location.key, y)
    }
  }, [location, route, type])
  return null
}
