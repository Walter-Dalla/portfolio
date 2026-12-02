import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { redirectRoutes, seoRoutes } from './seo.js'
import { renderApp } from './test/renderApp.jsx'

const navLinks = (name) => within(screen.getByRole('navigation', { name })).getAllByRole('link')

describe('rota /ai', () => {
  it('entra na navegação principal depois de Projetos, levando à seção #ai', () => {
    renderApp('/ai')
    const links = navLinks('Principal')
    expect(links.map((a) => a.textContent)).toEqual([
      'Início',
      'Currículo',
      'Projetos',
      'IA',
      'Sobre',
      'Contato',
    ])
    const ai = links.find((a) => a.textContent === 'IA')
    expect(ai).toHaveAttribute('href', '/#ai')
    expect(ai).not.toHaveAttribute('aria-current')
  })

  it('em inglês o link se chama AI', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/ai')
    expect(navLinks('Main').map((a) => a.textContent)).toContain('AI')
  })

  it('o link leva à seção a partir do Início', async () => {
    const user = userEvent.setup()
    renderApp('/')
    const ai = navLinks('Principal').find((a) => a.textContent === 'IA')
    await user.click(ai)
    const section = within(document.getElementById('ai'))
    expect(section.getByRole('heading', { level: 2, name: 'Como trabalho com IA' })).toBeInTheDocument()
  })

  // Na página única /ai não tem metadados próprios: o pré-render grava ai.html com o conteúdo de /.
  it('não é rota de SEO própria', () => {
    expect(seoRoutes().map((r) => r.path)).not.toContain('/ai')
  })

  it('é caminho antigo que leva à seção #ai', () => {
    expect(redirectRoutes()).toContainEqual({ path: '/ai', to: '/#ai' })
  })

  it('entra no llms.txt logo depois de Projects', () => {
    const lines = readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf8').split('\n')
    const line = '- [AI](https://walterdalla.uk/#ai): how he works with AI agents'
    expect(lines).toContain(line)
    expect(lines[lines.indexOf(line) - 1].startsWith('- [Projects]')).toBe(true)
  })
})
