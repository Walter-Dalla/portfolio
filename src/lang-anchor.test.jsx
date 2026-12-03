import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { clearScrollPositions } from './components/useScrollRestoration.js'
import { renderApp } from './test/renderApp.jsx'

describe('trocar de idioma mantém na tela o bloco que a pessoa lia', () => {
  const rectDescriptor = Object.getOwnPropertyDescriptor(Element.prototype, 'getBoundingClientRect')
  const originalScrollBy = window.scrollBy
  // Medidas simuladas: o bloco-âncora (#projects) começa a 120px do topo da janela e, depois da troca, a 300px;
  // o cabeçalho tem 64px; todo o resto está acima da janela.
  let anchorTops
  beforeEach(() => {
    window.scrollBy = vi.fn()
    anchorTops = [120, 300]
    Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
      configurable: true,
      value() {
        if (this.classList.contains('site-header')) return { top: 0, bottom: 64, height: 64 }
        if (this.id === 'projects') {
          const top = anchorTops.length > 1 ? anchorTops.shift() : anchorTops[0]
          return { top, bottom: top + 800, height: 800 }
        }
        return { top: -1000, bottom: -900, height: 100 }
      },
    })
  })
  afterEach(() => {
    Object.defineProperty(Element.prototype, 'getBoundingClientRect', rectDescriptor)
    window.scrollBy = originalScrollBy
    delete window.scrollY
    clearScrollPositions()
  })

  const scrollTo = (y) => Object.defineProperty(window, 'scrollY', { value: y, configurable: true })

  it('no meio da página, PT → EN rola o quanto o bloco andou', async () => {
    const user = userEvent.setup()
    renderApp('/')
    scrollTo(2000)
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.scrollBy).toHaveBeenCalledTimes(1)
    expect(window.scrollBy).toHaveBeenCalledWith({ top: 180, left: 0, behavior: 'instant' })
  })

  it('no topo da página, a troca não rola', async () => {
    const user = userEvent.setup()
    renderApp('/')
    scrollTo(0)
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('button', { name: 'EN' })).toHaveAttribute('aria-pressed', 'true')
    expect(window.scrollBy).not.toHaveBeenCalled()
  })

  it('escolher o idioma que já está ativo não rola', async () => {
    const user = userEvent.setup()
    renderApp('/')
    scrollTo(2000)
    await user.click(screen.getByRole('button', { name: 'PT' }))
    expect(window.scrollBy).not.toHaveBeenCalled()
  })
})
