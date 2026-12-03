import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

// jsdom não tem scrollIntoView nem matchMedia: os dois são postos aqui e retirados no fim.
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

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))
const toTop = (behavior) => ({ top: 0, left: 0, behavior })
const calledWithTop = () => window.scrollTo.mock.calls.some(([options]) => options?.top === 0)

beforeEach(() => {
  Element.prototype.scrollIntoView = vi.fn()
  mockMotion(false)
})

afterEach(() => {
  restore(Element.prototype, 'scrollIntoView', original.scrollIntoView)
  restore(window, 'matchMedia', original.matchMedia)
})

describe('Início e a marca levam ao topo da página única', () => {
  it('em /#projects, clicar em Início rola suave ao topo', async () => {
    renderApp('/#projects')
    window.scrollTo.mockClear()
    await userEvent.click(menu().getByRole('link', { name: 'Início' }))
    expect(window.scrollTo).toHaveBeenCalledWith(toTop('smooth'))
  })

  it('em /#projects, clicar na marca rola suave ao topo', async () => {
    renderApp('/#projects')
    window.scrollTo.mockClear()
    await userEvent.click(screen.getByRole('link', { name: 'Walter Dalla' }))
    expect(window.scrollTo).toHaveBeenCalledWith(toTop('smooth'))
  })

  it('com prefers-reduced-motion, Início pula direto ao topo', async () => {
    mockMotion(true)
    renderApp('/#projects')
    window.scrollTo.mockClear()
    await userEvent.click(menu().getByRole('link', { name: 'Início' }))
    expect(window.scrollTo).toHaveBeenCalledWith(toTop('instant'))
  })

  it('com prefers-reduced-motion, a marca pula direto ao topo', async () => {
    mockMotion(true)
    renderApp('/?cat=ai')
    window.scrollTo.mockClear()
    await userEvent.click(screen.getByRole('link', { name: 'Walter Dalla' }))
    expect(window.scrollTo).toHaveBeenCalledWith(toTop('instant'))
  })

  it('clicar em Projetos não leva ao topo', async () => {
    renderApp('/#resume')
    window.scrollTo.mockClear()
    await userEvent.click(menu().getByRole('link', { name: 'Projetos' }))
    expect(calledWithTop()).toBe(false)
  })
})
