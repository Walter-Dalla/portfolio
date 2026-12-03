import { describe, expect, it } from 'vitest'
import { projects, unlistedProjects } from './content/projects.js'
import { render as renderToHtml } from './entry-server.jsx'
import { strings } from './i18n/strings.js'
import { redirectRoutes, seoRoutes } from './seo.js'

describe('SEO da página única', () => {
  it('as rotas pré-renderizadas são / e os estudos de caso', () => {
    expect(seoRoutes().map((r) => r.path)).toEqual([
      '/',
      ...projects.map((p) => `/projects/${p.slug}`),
      ...unlistedProjects.map((p) => `/projects/${p.slug}`),
    ])
  })

  it('os caminhos em inglês das antigas páginas levam à âncora da seção', () => {
    expect(redirectRoutes()).toEqual([
      { path: '/about', to: '/#about' },
      { path: '/resume', to: '/#resume' },
      { path: '/projects', to: '/#projects' },
      { path: '/ai', to: '/#ai' },
      { path: '/achievements', to: '/#achievements' },
      { path: '/contact', to: '/#contact' },
    ])
  })

  it('a descrição da antiga página Sobre saiu de strings', () => {
    expect(strings.exploreAbout).toBeUndefined()
  })

  it('o HTML de / tem um só h1', () => {
    expect(renderToHtml('/').match(/<h1/g)).toHaveLength(1)
  })
})
