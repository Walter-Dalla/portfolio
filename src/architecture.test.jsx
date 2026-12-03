import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { diagrams } from './content/diagrams.js'
import { projects } from './content/projects.js'
import { render as renderToHtml } from './entry-server.jsx'
import { seoRoutes } from './seo.js'
import { renderApp } from './test/renderApp.jsx'

const navLinks = (name) => within(screen.getByRole('navigation', { name })).getAllByRole('link')
// Os sistemas são os projetos que têm diagrama.
const systems = Object.keys(diagrams)
const arch = () => document.getElementById('architecture')

describe('arquitetura dentro de cada projeto', () => {
  it('cada diagrama é de um projeto da lista', () => {
    const slugs = projects.map((p) => p.slug)
    expect(systems.length).toBeGreaterThan(0)
    expect(systems.filter((slug) => !slugs.includes(slug))).toEqual([])
  })

  it('não há página de arquitetura: fora do cabeçalho e do rodapé, e o endereço cai no 404', () => {
    renderApp('/architecture')
    expect(navLinks('Principal').map((a) => a.textContent)).toEqual([
      'Início',
      'Currículo',
      'Projetos',
      'IA',
      'Sobre',
      'Contato',
    ])
    // O rodapé não tem navegação, só os contatos.
    expect(within(screen.getByRole('contentinfo')).queryByRole('link', { name: 'Arquitetura' })).toBeNull()
    expect(screen.getByRole('navigation', { name: 'Talvez você procure:' })).toBeInTheDocument()
  })

  it.each(systems)('%s tem a arquitetura na própria página, com o painel ao lado do diagrama', (slug) => {
    renderApp(`/projects/${slug}`)
    expect(arch().querySelector('.arch-explorer--side')).not.toBeNull()
    expect(document.querySelectorAll('.arch-explorer')).toHaveLength(1)
    expect(document.querySelector('.stack-list')).not.toBeNull()
    expect(document.querySelector('.decisions')).not.toBeNull()
  })

  it('fica fora do SEO como página, e o projeto já sai pré-renderizado com a arquitetura', () => {
    expect(seoRoutes().map((r) => r.path)).not.toContain('/architecture')
    expect(readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf8')).not.toContain('/architecture')
    const html = renderToHtml('/projects/goprint')
    expect(html).toMatch(/id="architecture"/)
    expect(html).toMatch(/arch-diagram__svg/)
    expect(html).toMatch(/arch-panel__title/)
    expect(html).toMatch(/stack-list/)
  })
})

describe('sem página de arquitetura', () => {
  it('Projetos não tem link para uma página de arquitetura', () => {
    renderApp('/projects')
    expect(document.querySelector('a[href^="/architecture"]')).toBeNull()
  })
})

describe('âncora da arquitetura', () => {
  // jsdom não implementa scrollIntoView: guarda quem foi rolado para a tela.
  let scrolled
  beforeEach(() => {
    scrolled = []
    Element.prototype.scrollIntoView = function () {
      scrolled.push(this)
    }
  })
  afterEach(() => {
    delete Element.prototype.scrollIntoView
  })

  it('abrir o endereço direto também rola até a arquitetura (no Homelab, o diagrama da capa)', () => {
    renderApp('/projects/homelab#architecture')
    expect(arch()).toBe(document.querySelector('.project__diagram--cover'))
    expect(scrolled).toContain(arch())
  })

  // O caso abre como modal, com o cabeçalho inerte por trás: a saída é o fechar, que (link direto) leva a
  // `/#projects`. A regra "caminho novo sem âncora abre no topo" tem caso próprio em case-modal-behavior.test.jsx.
  it('fechar um caso aberto por endereço com âncora leva à seção Projetos', async () => {
    const user = userEvent.setup()
    renderApp('/projects/portfolio#architecture')
    expect(arch()).toBeNull()
    scrolled = []
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(scrolled).toContain(document.getElementById('projects'))
  })
})
