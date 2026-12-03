import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp, renderSection } from './test/renderApp.jsx'

// O site não imita mais um terminal: nada de `$ comando` nem `~/caminho`.
const TERMINAL = /\$ |~\//

describe('site sem fantasia de terminal', () => {
  it.each(['/', '/projects', '/about', '/nao-existe'])('em %s a marca do cabeçalho é o nome com link para o início', async (path) => {
    renderApp(path)
    await screen.findByRole('heading', { level: 1 })
    const header = within(screen.getByRole('banner'))
    const brand = header.getByRole('link', { name: 'Walter Dalla' })
    expect(brand).toHaveAttribute('href', '/')
    expect(brand).toHaveClass('site-header__brand')
  })

  it.each(['/projects', '/ai', '/about', '/achievements', '/contact', '/nao-existe'])(
    'em %s o conteúdo não tem comando de shell nem caminho ~/',
    async (path) => {
      renderApp(path)
      await screen.findByRole('heading', { level: 1 })
      expect(screen.getByRole('main').textContent).not.toMatch(TERMINAL)
    },
  )

  it('em /nao-existe o rótulo acima do título é 404', async () => {
    renderApp('/nao-existe')
    const h1 = await screen.findByRole('heading', { level: 1 })
    const above = h1.previousElementSibling
    expect(above).toHaveClass('eyebrow')
    expect(above.textContent).toBe('404')
  })

  // Na página única cada antiga página é uma seção, com o título em h2.
  it.each([
    ['/about', 'about', 'Sobre'],
    ['/contact', 'contact', 'Contato'],
  ])('em %s o rótulo acima do título da seção #%s é %s', (path, id, eyebrow) => {
    const section = renderSection(id, path)
    const above = section.getByRole('heading', { level: 2 }).previousElementSibling
    expect(above).toHaveClass('eyebrow')
    expect(above.textContent).toBe(eyebrow)
  })

  it.each([
    ['/projects', 'projects'],
    ['/ai', 'ai'],
    ['/achievements', 'achievements'],
  ])('em %s o bloco do título da seção #%s não tem rótulo', (path, id) => {
    const section = renderSection(id, path)
    const intro = section.getByRole('heading', { level: 2 }).closest('.page-intro, .ai__intro')
    expect(intro).not.toBeNull()
    expect(intro.querySelector('.eyebrow')).toBeNull()
  })
})
