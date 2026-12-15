import { projects } from './data/projects.js'
import { github, linkedin, siteOrigin } from './data/site.js'

const pages = {
  pt: [
    ['home', '/', 'Murilo Dovigo — Desenvolvedor full stack', 'Projetos de Murilo Dovigo, desenvolvedor full stack em Americana, SP. Aplicações web, integração de APIs e inteligência artificial.'],
    ['about', '/sobre', 'Sobre mim', 'Minha trajetória da edição de vídeo ao desenvolvimento de software, formação técnica no SENAI Americana e experimentos.'],
  ],
  en: [
    ['home', '/en', 'Murilo Dovigo — Full-stack developer', 'Work by Murilo Dovigo, a full-stack developer based in Americana, Brazil. Web applications, API integrations and artificial intelligence.'],
    ['about', '/en/about', 'About me', 'My path from video editing to software development, technical training at SENAI Americana and side projects.'],
  ],
}
export const routes = Object.entries(pages).flatMap(([lang, entries]) => [
  ...entries.map(([id, path, title, description]) => ({ id, path, title, description, lang })),
  ...projects.map(project => ({
    id: project.id, lang, project,
    path: (lang === 'pt' ? '/projetos/' : '/en/projects/') + project.id,
    title: project.name + ' — ' + project[lang].category,
    description: project[lang].summary,
  })),
])
export const errors = ['pt', 'en'].map(lang => ({
  id: '404', lang, noindex: true, path: lang === 'pt' ? '/404' : '/en/404',
  title: lang === 'pt' ? 'Página não encontrada' : 'Page not found',
  description: lang === 'pt' ? 'Confira o endereço ou volte ao início.' : 'Check the address or return home.',
}))

export const redirects = {
  '/projetos': '/#projetos',
  '/experiencias': '/sobre#formacao',
  '/en/projects': '/en#projects',
}
export function getRoute(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  return routes.find(r => r.path === path) ?? errors[path.startsWith('/en/') ? 1 : 0]
}

export function localizedPath(id, lang) {
  return routes.find(r => r.id === id && r.lang === lang)?.path ?? (lang === 'pt' ? '/' : '/en')
}

const anchors = {
  projects: 'projetos', contact: 'contato', education: 'formacao', story: 'historia',
  experiments: 'experimentos', main: 'conteudo', contribution: 'contribuicao',
}
export function anchor(key, lang) {
  return lang === 'pt' ? anchors[key] || key : key
}

export function switchPath(route, hash) {
  const lang = route.lang === 'pt' ? 'en' : 'pt'
  const section = hash.slice(1)
  const key = Object.keys(anchors).find(k => anchors[k] === section) || section
  return localizedPath(route.id, lang) + (section ? '#' + anchor(key, lang) : '')
}

export function routeFile(route) {
  return route.path === '/' ? 'index.html' : route.path.slice(1) + '.html'
}

export const language = lang => lang === 'pt' ? 'pt-BR' : 'en'
export const pageTitle = route => route.id === 'home' ? route.title : route.title + ' | Murilo Dovigo'

export function metadata(route) {
  const tags = [{ name: 'description', content: route.description }]
  if (route.noindex) return [...tags, { name: 'robots', content: 'noindex' }]
  const url = siteOrigin + route.path
  const image = siteOrigin + '/media/' + (route.project?.id || 'murilo') + '-share.webp'
  const og = {
    type: 'website', url, title: pageTitle(route), description: route.description,
    image, 'image:alt': route.project?.name ?? 'Murilo Dovigo',
    locale: route.lang === 'pt' ? 'pt_BR' : 'en_US',
  }
  return [
    ...tags,
    { rel: 'canonical', href: url },
    ...['pt', 'en', 'x-default'].map(lang => ({
      rel: 'alternate', hreflang: lang === 'x-default' ? lang : language(lang),
      href: siteOrigin + localizedPath(route.id, lang === 'x-default' ? 'pt' : lang),
    })),
    ...Object.entries(og).map(([key, content]) => ({ property: 'og:' + key, content })),
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}

export function person(lang) {
  return JSON.stringify({
    '@context': 'https://schema.org', '@type': 'Person',
    name: 'Murilo Dovigo Bastos', alternateName: 'Muski360',
    url: siteOrigin + localizedPath('home', lang),
    image: siteOrigin + '/media/murilo-960.webp',
    jobTitle: lang === 'pt' ? 'Desenvolvedor full stack' : 'Full-stack developer',
    sameAs: [github, linkedin],
    alumniOf: { '@type': 'EducationalOrganization', name: 'SENAI Americana' },
  })
}
