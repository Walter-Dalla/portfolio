import { screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { redirectRoutes, seoRoutes } from './seo.js'
import { renderApp } from './test/renderApp.jsx'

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

beforeEach(() => {
  scrollIntoView = vi.fn()
  Element.prototype.scrollIntoView = scrollIntoView
  window.matchMedia = vi.fn((query) => ({
    matches: false,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  }))
})

afterEach(() => {
  restore(Element.prototype, 'scrollIntoView', original.scrollIntoView)
  restore(window, 'matchMedia', original.matchMedia)
})

describe('caminhos antigos de Conquistas levam à Formação', () => {
  it.each(['/achievements', '/conquistas'])('%s chega à página única e rola até #formacao', (path) => {
    renderApp(path)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Walter Dalla Torre Neto')
    const formacao = document.getElementById('formacao')
    expect(formacao).not.toBeNull()
    expect(scrollIntoView.mock.contexts).toContain(formacao)
  })

  it('redirectRoutes leva /achievements a /#formacao e nada a /#achievements', () => {
    const routes = redirectRoutes()
    expect(routes).toContainEqual({ path: '/achievements', to: '/#formacao' })
    expect(routes.filter((r) => r.to === '/#achievements')).toEqual([])
  })

  it('seoRoutes não tem /achievements', () => {
    expect(seoRoutes().map((r) => r.path)).not.toContain('/achievements')
  })
})
