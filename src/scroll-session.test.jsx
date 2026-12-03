import { act } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearScrollPositions } from './components/useScrollRestoration.js'
import { renderApp } from './test/renderApp.jsx'

// jsdom não tem scrollIntoView nem o tipo de navegação da carga: os dois são postos aqui e retirados no fim.
const original = {
  scrollIntoView: Object.getOwnPropertyDescriptor(Element.prototype, 'scrollIntoView'),
  getEntriesByType: Object.getOwnPropertyDescriptor(window.performance, 'getEntriesByType'),
  scrollRestoration: window.history.scrollRestoration,
}

function restore(target, name, descriptor) {
  if (descriptor) Object.defineProperty(target, name, descriptor)
  else delete target[name]
}

/** Carga do documento como `reload`, `back_forward` ou `navigate`. */
function navigationType(type) {
  Object.defineProperty(window.performance, 'getEntriesByType', {
    configurable: true,
    value: (kind) => (kind === 'navigation' ? [{ type }] : []),
  })
}

const topCalls = () => window.scrollTo.mock.calls.map(([options]) => options?.top)

let scrolled
beforeEach(() => {
  clearScrollPositions()
  scrolled = []
  Element.prototype.scrollIntoView = function () {
    scrolled.push(this)
  }
  window.scrollTo.mockClear()
})

afterEach(() => {
  restore(Element.prototype, 'scrollIntoView', original.scrollIntoView)
  restore(window.performance, 'getEntriesByType', original.getEntriesByType)
  delete window.scrollY
  window.history.scrollRestoration = original.scrollRestoration
  clearScrollPositions()
})

describe('restauração de rolagem com as posições na sessão', () => {
  it('montar o app desliga a restauração do navegador', () => {
    renderApp('/')
    expect(window.history.scrollRestoration).toBe('manual')
  })

  it('rolar grava a posição da entrada em wd-scroll', async () => {
    renderApp('/')
    Object.defineProperty(window, 'scrollY', { configurable: true, value: 1234 })
    act(() => {
      window.dispatchEvent(new Event('scroll'))
    })
    await vi.waitFor(() => {
      expect(JSON.parse(sessionStorage.getItem('wd-scroll'))).toEqual({ default: 1234 })
    })
  })

  it('ao recarregar, a primeira carga volta à posição guardada na sessão', () => {
    sessionStorage.setItem('wd-scroll', '{"default": 900}')
    navigationType('reload')
    renderApp('/')
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 900, left: 0, behavior: 'instant' })
  })

  it('ao voltar de outro site, a primeira carga também volta à posição guardada', () => {
    sessionStorage.setItem('wd-scroll', '{"default": 900}')
    navigationType('back_forward')
    renderApp('/')
    expect(topCalls()).toContain(900)
  })

  it('numa carga nova vale a âncora, não a posição de uma visita anterior', () => {
    sessionStorage.setItem('wd-scroll', '{"default": 900}')
    navigationType('navigate')
    renderApp('/#resume')
    expect(topCalls()).not.toContain(900)
    expect(scrolled).toContain(document.getElementById('resume'))
  })

  it.each(['"x"', '{"default":"NaN"}', '{"default":-5}', '[1]', '{"default":', 'null'])(
    'com wd-scroll inválido (%s), nada quebra e nada é restaurado',
    (value) => {
      sessionStorage.setItem('wd-scroll', value)
      navigationType('reload')
      expect(() => renderApp('/')).not.toThrow()
      // Primeira carga em / sem âncora e sem posição válida: nenhuma rolagem acontece.
      expect(window.scrollTo).not.toHaveBeenCalled()
    },
  )

  it('uma posição válida 0 na sessão é restaurada', () => {
    sessionStorage.setItem('wd-scroll', '{"default": 0}')
    navigationType('reload')
    renderApp('/')
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: 'instant' })
  })
})
