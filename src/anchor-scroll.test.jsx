import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App.jsx'
import { renderApp } from './test/renderApp.jsx'

const OLD_PATHS = ['/resume', '/projects', '/ai', '/about', '/achievements', '/contact']

// jsdom não tem scrollIntoView nem matchMedia: os dois são postos aqui e retirados no fim.
let scrollIntoView
const original = {
  scrollIntoView: Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView'),
  matchMedia: Object.getOwnPropertyDescriptor(window, 'matchMedia'),
}

function restore(target, name, descriptor) {
  if (descriptor) Object.defineProperty(target, name, descriptor)
  else delete target[name]
}

/** `prefers-reduced-motion: reduce` responde `reduced`; as outras consultas, não. */
function mockMotion(reduced) {
  window.matchMedia = vi.fn((query) => ({
    matches: reduced && query === '(prefers-reduced-motion: reduce)',
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
}

/** Elemento e opções da última chamada de scrollIntoView. */
function lastScroll() {
  const { calls, contexts } = scrollIntoView.mock
  return { element: contexts.at(-1), options: calls.at(-1)?.[0] }
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))

// Mostra o endereço atual do mesmo MemoryRouter do app.
function LocationProbe() {
  const { pathname, search, hash } = useLocation()
  return <output data-testid="location" data-pathname={pathname} data-search={search} data-hash={hash} />
}

function renderWithProbe(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <LocationProbe />
    </MemoryRouter>,
  )
  return screen.getByTestId('location')
}

beforeEach(() => {
  scrollIntoView = vi.fn()
  Element.prototype.scrollIntoView = scrollIntoView
  mockMotion(false)
})

afterEach(() => {
  restore(Element.prototype, 'scrollIntoView', original.scrollIntoView)
  restore(window, 'matchMedia', original.matchMedia)
})

describe('rolagem até a seção', () => {
  it('em /, clicar em Projetos no menu rola suave até #projects', async () => {
    renderApp('/')
    scrollIntoView.mockClear()
    await userEvent.click(menu().getByRole('link', { name: 'Projetos' }))
    const { element, options } = lastScroll()
    expect(element).toBe(document.getElementById('projects'))
    expect(options).toEqual({ behavior: 'smooth', block: 'start' })
  })

  it('com prefers-reduced-motion, o mesmo clique pula direto', async () => {
    mockMotion(true)
    renderApp('/')
    scrollIntoView.mockClear()
    await userEvent.click(menu().getByRole('link', { name: 'Projetos' }))
    const { element, options } = lastScroll()
    expect(element).toBe(document.getElementById('projects'))
    expect(options.behavior).toBe('instant')
  })

  it('abrir /#resume direto (primeira carga) pula direto', () => {
    renderApp('/#resume')
    const { element, options } = lastScroll()
    expect(element).toBe(document.getElementById('resume'))
    expect(options.behavior).toBe('instant')
  })

  it('de /nao-existe, clicar em "Contato →" pula direto até #contact', async () => {
    renderApp('/nao-existe')
    await userEvent.click(screen.getByRole('link', { name: 'Contato →' }))
    const { element, options } = lastScroll()
    expect(element).toBe(document.getElementById('contact'))
    expect(options.behavior).toBe('instant')
  })

  it('nenhum link interno de / passa pelos caminhos antigos', () => {
    renderApp('/')
    const hrefs = [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))
    expect(hrefs.filter((href) => OLD_PATHS.includes(href))).toEqual([])
  })
})

describe('caminho antigo com query', () => {
  it('/projects?cat=research chega em /?cat=research#projects com o filtro pesquisa ligado', () => {
    const location = renderWithProbe('/projects?cat=research')
    expect(location).toHaveAttribute('data-pathname', '/')
    expect(location).toHaveAttribute('data-search', '?cat=research')
    expect(location).toHaveAttribute('data-hash', '#projects')
    const projects = within(document.getElementById('projects'))
    expect(projects.getByRole('button', { name: 'pesquisa' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('/resume sem query chega em /#resume sem search', () => {
    const location = renderWithProbe('/resume')
    expect(location).toHaveAttribute('data-pathname', '/')
    expect(location).toHaveAttribute('data-search', '')
    expect(location).toHaveAttribute('data-hash', '#resume')
  })
})
