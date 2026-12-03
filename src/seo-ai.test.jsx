import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { redirectRoutes, seoRoutes, sitemapRoutes } from './seo.js'

const LLMS_LINE = '- [AI](https://walterdalla.uk/ai): how he works with AI agents'

describe('SEO da página /ai', () => {
  it('é rota pré-renderizada com título e descrição próprios, canônica de si mesma e indexável', () => {
    const route = seoRoutes().find((r) => r.path === '/ai')
    expect(route).toBeDefined()
    expect(route.title).toBe('How I work with AI — Walter Dalla')
    expect(route.description.length).toBeGreaterThan(0)
    expect(route).not.toHaveProperty('canonical')
    expect(route).not.toHaveProperty('noindex')
  })

  it('o sitemap tem exatamente / e /ai', () => {
    expect(sitemapRoutes().map((r) => r.path)).toEqual(['/', '/ai'])
  })

  it('não há redirecionamento de /ai nem caminho indefinido', () => {
    const paths = redirectRoutes().map((r) => r.path)
    expect(paths).not.toContain('/ai')
    expect(paths).not.toContain(undefined)
  })

  it('o llms.txt cita a página /ai e não a âncora #ai', () => {
    const text = readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf8')
    expect(text.split('\n')).toContain(LLMS_LINE)
    expect(text).not.toContain('/#ai')
  })
})
