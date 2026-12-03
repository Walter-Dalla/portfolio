import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { App } from './App.jsx'
import { renderApp } from './test/renderApp.jsx'

// IntersectionObserver falso, no molde de nav-active.test.jsx.
let observers = []
class FakeIntersectionObserver {
  constructor(callback) {
    this.callback = callback
    this.elements = new Set()
    this.connected = true
    observers.push(this)
  }
  observe(el) {
    this.elements.add(el)
  }
  unobserve(el) {
    this.elements.delete(el)
  }
  disconnect() {
    this.elements.clear()
    this.connected = false
  }
}

function intersect(id, isIntersecting = true) {
  const target = document.getElementById(id)
  const watching = observers.filter((o) => o.connected && o.elements.has(target))
  act(() => watching.forEach((o) => o.callback([{ target, isIntersecting }])))
  return watching.length
}

// Mostra o endereço atual do mesmo MemoryRouter do app.
function LocationProbe() {
  const { pathname, hash } = useLocation()
  return <output data-testid="location" data-pathname={pathname} data-hash={hash} />
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))
const aiLink = () => menu().getByRole('link', { name: 'IA' })
const withCurrent = () => menu().getAllByRole('link').filter((a) => a.hasAttribute('aria-current'))

beforeEach(() => {
  observers = []
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('item IA do menu', () => {
  it('em / leva a /ai e não fica marcado', () => {
    renderApp('/')
    expect(aiLink()).toHaveAttribute('href', '/ai')
    expect(aiLink()).not.toHaveAttribute('aria-current')
  })

  it('em /ai é o único item marcado, com aria-current="page" e a classe active', () => {
    renderApp('/ai')
    expect(aiLink()).toHaveAttribute('aria-current', 'page')
    expect(aiLink()).toHaveClass('active')
    expect(withCurrent()).toEqual([aiLink()])
    expect(menu().getAllByRole('link').filter((a) => a.classList.contains('active'))).toEqual([aiLink()])
  })

  it('a ordem dos itens segue Início, Sobre, Currículo, Projetos, IA, Contato', () => {
    renderApp('/ai')
    expect(menu().getAllByRole('link').map((a) => a.textContent)).toEqual([
      'Início',
      'Sobre',
      'Currículo',
      'Projetos',
      'IA',
      'Contato',
    ])
  })

  it('em /, com a chamada #ai na faixa, nenhum item fica marcado', () => {
    renderApp('/')
    expect(intersect('ai')).toBeGreaterThan(0)
    expect(withCurrent()).toEqual([])
  })

  it('em /, as outras seções seguem marcando o item com aria-current="true"', () => {
    renderApp('/')
    intersect('projects')
    expect(menu().getByRole('link', { name: 'Projetos' })).toHaveAttribute('aria-current', 'true')
  })

  it('em /ai, clicar em Currículo leva a /#resume', async () => {
    render(
      <MemoryRouter initialEntries={['/ai']}>
        <App />
        <LocationProbe />
      </MemoryRouter>,
    )
    await userEvent.click(menu().getByRole('link', { name: 'Currículo' }))
    const location = screen.getByTestId('location')
    expect(location).toHaveAttribute('data-pathname', '/')
    expect(location).toHaveAttribute('data-hash', '#resume')
  })

  it('o clique em IA fecha o menu do celular', async () => {
    const user = userEvent.setup()
    renderApp('/')
    const toggle = screen.getByRole('button', { name: 'Abrir menu' })
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(aiLink())
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false')
  })
})
