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
  // Medidas de um teste para elementos próprios: devolve o retângulo ou `undefined` para seguir as de cima.
  let rectOf
  beforeEach(() => {
    window.scrollBy = vi.fn()
    anchorTops = [120, 300]
    rectOf = () => undefined
    Object.defineProperty(Element.prototype, 'getBoundingClientRect', {
      configurable: true,
      value() {
        const own = rectOf(this)
        if (own) return own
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

  // No meio de Currículo, a seção começa acima da janela e a 4ª experiência está na tela: o texto lido é o dela,
  // que muda de lugar dentro da seção com o idioma.
  it('no meio de uma seção, guarda o bloco de dentro que está na tela, não a seção em volta', async () => {
    const user = userEvent.setup()
    renderApp('/')
    const resume = document.getElementById('resume')
    // A 4ª experiência de agora: a `key` dela pode mudar com o idioma, e o elemento ser outro depois da troca.
    const fourthXp = () => document.getElementById('resume').querySelectorAll('article.xp')[3]
    expect(fourthXp()).toBeDefined()
    const xpTops = [300, 428]
    rectOf = (el) => {
      if (el === resume) return { top: -500, bottom: 3000, height: 3500 }
      if (el.id === 'projects') return { top: -1000, bottom: -900, height: 100 }
      if (el === fourthXp()) {
        const top = xpTops.length > 1 ? xpTops.shift() : xpTops[0]
        return { top, bottom: top + 400, height: 400 }
      }
      return undefined
    }
    scrollTo(4000)
    await user.click(screen.getByRole('button', { name: 'EN' }))
    expect(window.scrollBy).toHaveBeenCalledTimes(1)
    expect(window.scrollBy).toHaveBeenCalledWith({ top: 128, left: 0, behavior: 'instant' })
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
