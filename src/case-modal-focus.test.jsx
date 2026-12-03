import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useLayoutEffect } from 'react'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App.jsx'

// No navegador, a página fica inerte no mesmo commit em que o caso monta e o link que abriu perde o foco antes dos
// efeitos do modal. O jsdom não aplica `inert`: o mesmo efeito é simulado tirando o foco num efeito de layout.
function BlurWhenCaseOpens() {
  const { pathname } = useLocation()
  useLayoutEffect(() => {
    if (pathname.startsWith('/projects/')) document.activeElement?.blur?.()
  }, [pathname])
  return null
}

function renderPage() {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
      <BlurWhenCaseOpens />
    </MemoryRouter>,
  )
  return within(document.getElementById('projects')).getByRole('link', { name: 'GoPrint' })
}

describe('estudo de caso em modal: foco de volta a quem abriu', () => {
  it('pelo teclado: Enter no cartão abre, Esc fecha e o foco volta ao link do cartão', async () => {
    const user = userEvent.setup()
    const card = renderPage()
    card.focus()
    await user.keyboard('{Enter}')
    expect(screen.getByRole('button', { name: 'Fechar' })).toHaveFocus()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    await waitFor(() => expect(card).toHaveFocus())
  })

  it('pelo mouse: clicar no cartão abre, o fechar fecha e o foco volta ao link do cartão', async () => {
    const user = userEvent.setup()
    const card = renderPage()
    await user.click(card)
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    await waitFor(() => expect(card).toHaveFocus())
  })
})
