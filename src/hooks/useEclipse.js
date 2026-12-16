import { useLayoutEffect, useRef } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { routes } from '../routes'
import { useMotion } from './useMotion'

export function useEclipse() {
  const { pathname } = useLocation()
  const action = useNavigationType()
  const navigate = useNavigate()
  const { paused } = useMotion()
  const active = useRef(null)
  const previous = useRef(pathname)

  useLayoutEffect(() => {
    const changed = previous.current !== pathname
    previous.current = pathname
    if (paused || action === 'POP') active.current?.skipTransition()
    if (!changed || action !== 'POP' || paused || !document.startViewTransition) return

    // History has already changed. Reveal the restored position without a second navigation.
    const root = document.documentElement
    root.classList.add('eclipse-history')
    const clear = () => root.classList.remove('eclipse-history')
    const timer = setTimeout(clear, 320)
    return () => {
      clearTimeout(timer)
      clear()
    }
  }, [action, pathname, paused])

  return (event) => {
    if (paused || !document.startViewTransition || event.defaultPrevented ||
      event.button !== 0 || event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
    const link = event.target.closest('a[href]')
    if (!link || link.target || link.hasAttribute('download') ||
      link.origin !== window.location.origin || link.pathname === pathname ||
      !routes.some(route => route.path === link.pathname)) return

    event.preventDefault()
    active.current?.skipTransition()
    const root = document.documentElement
    root.classList.add('eclipse')
    const transition = document.startViewTransition(() => {
      if (active.current !== transition) return
      // Capture the new page only after RoutePosition has applied the hash and focus.
      flushSync(() => navigate(link.pathname + link.search + link.hash))
    })
    active.current = transition
    const clear = () => {
      if (active.current !== transition) return
      active.current = null
      root.classList.remove('eclipse')
    }
    // An interrupted transition rejects ready even when navigation succeeded.
    transition.ready.catch(() => {})
    transition.finished.then(clear, clear)
  }
}
