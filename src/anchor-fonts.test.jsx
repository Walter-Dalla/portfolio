import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

// Primeira visita: o clique no menu acontece com as fontes ainda carregando. A troca de fonte reflui o texto e a seção
// muda de lugar depois de a rolagem ter mirado nela; quando as fontes chegam, a rolagem alinha de novo.
describe('âncora com as fontes ainda carregando', () => {
  let scrolls
  let fontsLoaded
  beforeEach(() => {
    scrolls = []
    Element.prototype.scrollIntoView = function (options) {
      scrolls.push({ el: this, options })
    }
    const ready = new Promise((done) => {
      fontsLoaded = done
    })
    Object.defineProperty(document, 'fonts', { value: { status: 'loading', ready }, configurable: true })
  })
  afterEach(() => {
    delete Element.prototype.scrollIntoView
    delete document.fonts
    vi.restoreAllMocks()
  })

  const clickAbout = async () => {
    renderApp('/')
    const menu = within(screen.getByRole('navigation', { name: 'Principal' }))
    await userEvent.click(menu.getByRole('link', { name: 'Sobre' }))
    return document.getElementById('about')
  }

  it('a seção que saiu do lugar com a troca de fonte é alinhada de novo, sem animação', async () => {
    const about = await clickAbout()
    expect(scrolls.filter(({ el }) => el === about)).toHaveLength(1)
    // Depois da troca de fonte a seção está 325px acima do topo da janela.
    vi.spyOn(about, 'getBoundingClientRect').mockReturnValue({ top: -325 })
    await act(async () => fontsLoaded())
    const toAbout = scrolls.filter(({ el }) => el === about)
    expect(toAbout).toHaveLength(2)
    expect(toAbout[1].options).toMatchObject({ behavior: 'instant', block: 'start' })
  })

  it('a seção que não saiu do lugar não rola de novo', async () => {
    const about = await clickAbout()
    vi.spyOn(about, 'getBoundingClientRect').mockReturnValue({ top: 0 })
    await act(async () => fontsLoaded())
    expect(scrolls.filter(({ el }) => el === about)).toHaveLength(1)
  })
})
