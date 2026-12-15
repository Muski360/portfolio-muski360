import { useLocation } from 'react-router-dom'
import { anchor, getRoute, localizedPath, switchPath } from '../routes'

export function usePage() {
  const { pathname, hash } = useLocation()
  const route = getRoute(pathname)
  const { lang } = route
  const path = id => localizedPath(id, lang)
  const section = key => anchor(key, lang)
  return {
    route, lang, en: lang === 'en', path, section,
    home: path('home'), about: path('about'),
    projects: path('home') + '#' + section('projects'),
    alternate: switchPath(route, hash),
  }
}
