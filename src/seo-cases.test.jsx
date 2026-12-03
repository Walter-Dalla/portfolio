import { describe, expect, it } from 'vitest'
import { findProject } from './content/projects.js'
import { render as renderToHtml } from './entry-server.jsx'
import { DEFAULT_IMAGE, seoRoutes, sitemapRoutes } from './seo.js'

// Texto em inglês de um campo bilíngue ({ pt, en }) ou de um texto único.
const en = (content) => (content && typeof content === 'object' ? content.en : content)
const caseRoutes = () => seoRoutes().filter((r) => r.path.startsWith('/projects/'))

describe('seo dos estudos de caso: só / e /ai são indexáveis', () => {
  it('o sitemap tem só as páginas indexáveis (/ e /ai); os casos ficam fora', () => {
    expect(sitemapRoutes().map((r) => r.path)).toEqual(['/', '/ai'])
  })

  it('toda rota de caso tem / como canonical, e título e imagem do caso', () => {
    expect(caseRoutes().length).toBeGreaterThan(0)
    for (const route of caseRoutes()) {
      const project = findProject(route.path.slice('/projects/'.length))
      expect(route.canonical).toBe('/')
      expect(route.title).toBe(`${en(project.title)} — Walter Dalla`)
      expect(route.image).toBe(project.cover ?? DEFAULT_IMAGE)
    }
  })

  it('a página única não tem canonical próprio além do caminho', () => {
    expect(seoRoutes().find((r) => r.path === '/').canonical).toBeUndefined()
  })

  it('o HTML pré-renderizado de um caso é a página única com o caso aberto em modal', () => {
    const html = renderToHtml('/projects/goprint')
    expect(html).toContain('role="dialog"')
    expect(html).toContain('GoPrint')
    expect(html).toContain('inert')
  })

  it('o HTML pré-renderizado de / não tem diálogo', () => {
    expect(renderToHtml('/')).not.toContain('role="dialog"')
  })
})
