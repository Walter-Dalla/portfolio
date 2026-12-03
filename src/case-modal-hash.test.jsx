import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { clearScrollPositions } from './components/useScrollRestoration.js'
import { renderApp } from './test/renderApp.jsx'

describe('estudo de caso em modal: link de âncora dentro do caso', () => {
  // jsdom não implementa scrollIntoView: guarda quem foi rolado para a tela.
  let scrolled
  beforeEach(() => {
    scrolled = []
    Element.prototype.scrollIntoView = function (options) {
      scrolled.push({ el: this, options })
    }
  })
  afterEach(() => {
    delete Element.prototype.scrollIntoView
    clearScrollPositions()
  })

  it('"#architecture" rola a folha até o bloco sem empilhar histórico, e "Fechar" fecha num clique só', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(within(document.getElementById('projects')).getByRole('link', { name: 'GoPrint' }))
    const dialog = screen.getByRole('dialog', { name: 'GoPrint' })
    const architecture = document.getElementById('architecture')
    expect(dialog).toContainElement(architecture)

    const link = document.createElement('a')
    link.href = '#architecture'
    link.textContent = 'ir para a arquitetura'
    dialog.querySelector('.case-modal__sheet').append(link)
    let prevented = null
    document.addEventListener('click', (e) => (prevented = e.defaultPrevented), { once: true })
    await user.click(link)

    expect(prevented).toBe(true)
    expect(scrolled).toContainEqual({ el: architecture, options: { block: 'start' } })
    link.remove()

    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
