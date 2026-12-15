import { build, createServer } from 'vite'
import { createElement, StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { errors, language, metadata, pageTitle, person, redirects, routeFile, routes } from '../src/routes.js'
import { siteOrigin } from '../src/data/site.js'

const escapeHtml = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;')

function renderHead(route) {
  const tags = metadata(route).map(attrs => {
    const fields = Object.entries(attrs).map(([key, value]) => key + '="' + escapeHtml(value) + '"')
    return '<' + (attrs.rel ? 'link' : 'meta') + ' data-page ' + fields.join(' ') + '>'
  })
  if (route.id === 'home' || route.id === 'autenticai') {
    tags.unshift('<link rel="preload" as="image" imagesrcset="/media/autenticai-720.webp 720w, /media/autenticai.webp 1280w" imagesizes="(max-width: 900px) 90vw, 48vw" fetchpriority="high">')
  }
  if (!route.noindex) tags.push('<script type="application/ld+json" data-page>' + person(route.lang) + '</script>')
  return '<title>' + escapeHtml(pageTitle(route)) + '</title>\n    ' + tags.join('\n    ')
}

await build()
const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' })
try {
  const { default: App } = await server.ssrLoadModule('/src/App.jsx')
  const template = await readFile('dist/index.html', 'utf8')
  for (const route of [...routes, ...errors]) {
    const markup = renderToString(createElement(StrictMode, null, createElement(App, { serverLocation: route.path })))
    const html = template
      .replace('<script type="module"', '<script type="module" fetchpriority="low"')
      .replace('<html lang="pt-BR">', '<html lang="' + language(route.lang) + '">')
      .replace('<title>Murilo Dovigo</title>', () => renderHead(route))
      .replace('<div id="root"></div>', () => '<div id="root">' + markup + '</div>')
    const file = 'dist/' + routeFile(route)
    await mkdir(dirname(file), { recursive: true })
    await writeFile(file, html)
  }
  const urls = routes.map(r => '  <url><loc>' + siteOrigin + r.path + '</loc></url>')
  await writeFile('dist/sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', '',
  ].join('\n'))
  await writeFile('dist/robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + siteOrigin + '/sitemap.xml\n')
  await writeFile('dist/_redirects', Object.entries(redirects).map(([from, to]) => from + ' ' + to + ' 301\n').join(''))
  console.log('Prerendered ' + routes.length + ' pages and two 404 pages.')
} finally {
  await server.close()
}
