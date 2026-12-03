import { render, screen, within } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App.jsx'
import { SECTIONS } from './components/sections.js'
import { renderApp } from './test/renderApp.jsx'

const ORDER = ['about', 'resume', 'recommendations', 'projects', 'ai', 'contact']
const TITLES = {
  resume: 'Currículo',
  recommendations: 'Recomendações',
  projects: 'Projetos',
  ai: 'Como trabalho com IA',
  about: 'Oi, eu sou o Walter.',
  contact: 'Vamos conversar.',
}

// Mostra o endereço atual do mesmo MemoryRouter do app.
function LocationProbe() {
  const { pathname, hash } = useLocation()
  return <output data-testid="location" data-pathname={pathname} data-hash={hash} />
}

describe('página única', () => {
  it('em / as seções vêm, na ordem, depois do Início', () => {
    renderApp('/')
    const ids = [...document.querySelectorAll('main > div > section[id]')].map((s) => s.id)
    expect(ids).toEqual(ORDER)
  })

  it('tem um só h1, o nome', () => {
    renderApp('/')
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0]).toHaveTextContent('Walter Dalla Torre Neto')
  })

  it.each(ORDER)('a seção #%s tem o título em h2', (id) => {
    renderApp('/')
    const section = within(document.getElementById(id))
    expect(section.getByRole('heading', { level: 2 })).toHaveTextContent(TITLES[id])
  })

  it('SECTIONS segue a ordem da página e só as Recomendações ficam sem item no menu', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(ORDER)
    expect(SECTIONS.filter((s) => !s.menu).map((s) => s.id)).toEqual(['recommendations'])
  })

  it('o menu leva ao Início, às âncoras das seções e à página própria da IA', () => {
    renderApp('/')
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }))
    expect(nav.getAllByRole('link').map((a) => a.getAttribute('href'))).toEqual([
      '/',
      '/#about',
      '/#resume',
      '/#projects',
      '/ai',
      '/#contact',
    ])
  })

  it.each(SECTIONS.flatMap(({ id, paths }) => paths.map((path) => [path, id])))(
    '%s redireciona para /#%s',
    (path, id) => {
      render(
        <MemoryRouter initialEntries={[path]}>
          <App />
          <LocationProbe />
        </MemoryRouter>,
      )
      const location = screen.getByTestId('location')
      expect(location).toHaveAttribute('data-pathname', '/')
      expect(location).toHaveAttribute('data-hash', `#${id}`)
    },
  )

  it('o título da aba é o do Início', () => {
    renderApp('/')
    expect(document.title).toBe('Início — Walter Dalla')
  })

  it('o conteúdo não tem comando de shell nem caminho ~/', () => {
    renderApp('/')
    expect(screen.getByRole('main').textContent).not.toMatch(/\$ |~\//)
  })
})
