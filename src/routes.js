// Shared by client navigation, prerendering and the local production preview.
export const routes = [
  {
    id: 'home',
    path: '/',
    title: 'Início',
    description:
      'Portfólio de Murilo Dovigo, formado em Desenvolvimento de Sistemas pelo SENAI, com foco em React, Spring Boot e inteligência artificial.',
  },
  {
    id: 'about',
    path: '/sobre',
    title: 'Sobre',
    description:
      'Conheça Murilo Dovigo, sua trajetória no desenvolvimento de software, interesses e canais de contato.',
  },
  {
    id: 'projects',
    path: '/projetos',
    title: 'Projetos',
    description:
      'Projetos e experimentos de Murilo Dovigo em desenvolvimento web, APIs, inteligência artificial e mobile.',
  },
  {
    id: 'experience',
    path: '/experiencias',
    title: 'Experiências',
    description:
      'Contribuições de Murilo Dovigo no Mentup, Kernel e AutenticAI, formação e certificações.',
  },
]

export const notFoundRoute = {
  id: 'not-found',
  path: '*',
  title: 'Página não encontrada',
  description: 'A página solicitada não existe.',
  noindex: true,
}

export const navigation = routes.filter((route) => route.path !== '/')

export function getRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return routes.find((route) => route.path === path) || notFoundRoute
}

export function pageTitle(route) {
  return `${route.title} | Murilo Dovigo — MUSKI360`
}

export function routeFile(route) {
  if (route.noindex) return '404.html'
  return route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`
}
