import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App.jsx'

function LocationProbe() {
  const { pathname, hash } = useLocation()
  return <output data-testid="location" data-pathname={pathname} data-hash={hash} />
}

function renderCase(path = '/projects/goprint') {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <LocationProbe />
    </MemoryRouter>,
  )
  const dialog = screen.getByRole('dialog')
  const bar = dialog.querySelector('.case-modal__bar')
  return { dialog, bar, location: () => screen.getByTestId('location').dataset }
}

describe('estudo de caso em modal: barra do topo', () => {
  it('a barra traz "← projetos" e o "Fechar" com rótulo visível, e o fechar recebe o foco', () => {
    const { dialog, bar } = renderCase()
    expect(bar).not.toBeNull()
    expect(within(bar).getByRole('link', { name: '← projetos' })).toHaveTextContent(/^← projetos$/)
    const close = within(bar).getByRole('button', { name: 'Fechar' })
    expect(close).toHaveTextContent('Fechar')
    expect(within(dialog).getAllByRole('link', { name: '← projetos' })).toHaveLength(1)
    expect(document.activeElement).toBe(close)
  })

  it('clicar em "← projetos" fecha o caso e leva à seção Projetos', async () => {
    const user = userEvent.setup()
    const { bar, location } = renderCase()
    await user.click(within(bar).getByRole('link', { name: '← projetos' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(location()).toMatchObject({ pathname: '/', hash: '#projects' })
  })

  it('o caso não encontrado também tem a barra', () => {
    const { bar } = renderCase('/projects/nao-existe')
    expect(within(bar).getByRole('link', { name: '← projetos' })).toBeInTheDocument()
    expect(within(bar).getByRole('button', { name: 'Fechar' })).toBeInTheDocument()
  })

  it('em inglês, "← projects" e "Close"', () => {
    localStorage.setItem('wd-lang', 'en')
    const { bar } = renderCase()
    expect(within(bar).getByRole('link', { name: '← projects' })).toBeInTheDocument()
    const close = within(bar).getByRole('button', { name: 'Close' })
    expect(close).toHaveTextContent('Close')
    expect(document.activeElement).toBe(close)
  })
})
