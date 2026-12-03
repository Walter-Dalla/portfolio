import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App.jsx'
import { aiPage } from './content/ai.js'
import { experiences } from './content/experiences.js'
import { findProject } from './content/projects.js'
import { renderApp } from './test/renderApp.jsx'

const TITLE = 'Como trabalho com IA'
const LINK_PT = 'ver como trabalho com IA →'
const flaggedCount = experiences
  .flatMap((entry) => entry.positions ?? [entry])
  .flatMap((p) => p.bullets.filter((b) => b.ai)).length

// Mostra o caminho atual do mesmo MemoryRouter do app.
function LocationProbe() {
  const { pathname } = useLocation()
  return <output data-testid="location" data-pathname={pathname} />
}

describe('página própria /ai', () => {
  it('não desenha o Início e tem um só h1, o título da página', () => {
    renderApp('/ai')
    expect(document.querySelector('.hero')).toBeNull()
    const h1s = screen.getAllByRole('heading', { level: 1 })
    expect(h1s).toHaveLength(1)
    expect(h1s[0].textContent).toBe(TITLE)
    expect(document.title).toContain(TITLE)
  })

  it('traz em #ai os bullets de IA do currículo e o bloco do wh-harness', () => {
    renderApp('/ai')
    const section = document.getElementById('ai')
    expect(section.querySelectorAll('.ai-work__bullets > li')).toHaveLength(flaggedCount)
    const ai = within(section)
    expect(ai.getByText(findProject('wh-harness').summary.pt)).toBeInTheDocument()
    expect(ai.getByText(aiPage.harness[0].pt)).toBeInTheDocument()
    expect(ai.getByRole('heading', { level: 2, name: 'wh-harness' })).toBeInTheDocument()
  })

  it('numera os rótulos das partes em sequência a partir de 01', () => {
    renderApp('/ai')
    const numbers = [...document.getElementById('ai').querySelectorAll('.eyebrow')].map(
      (el) => /^(\d\d) · /.exec(el.textContent.trim())?.[1],
    )
    expect(numbers).toEqual(['01', '02', '03'])
  })
})

describe('chamada de IA na página única', () => {
  it('em / #ai tem o título, a frase de abertura e o link para /ai, sem o conteúdo da página', () => {
    renderApp('/')
    const section = document.getElementById('ai')
    const ai = within(section)
    expect(ai.getByRole('heading', { level: 2 }).textContent).toBe(TITLE)
    expect(ai.getByText(aiPage.lede.pt)).toBeInTheDocument()
    const link = ai.getByRole('link')
    expect(link.textContent).toBe(LINK_PT)
    expect(link).toHaveAttribute('href', '/ai')
    expect(section.querySelector('.ai-work')).toBeNull()
  })

  it('o link leva a /ai e rola ao topo', async () => {
    const user = userEvent.setup()
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
        <LocationProbe />
      </MemoryRouter>,
    )
    window.scrollTo.mockClear()
    await user.click(within(document.getElementById('ai')).getByRole('link', { name: LINK_PT }))
    expect(screen.getByTestId('location')).toHaveAttribute('data-pathname', '/ai')
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(TITLE)
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
  })

  it('em inglês o link se chama "see how I work with AI →"', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/')
    const link = within(document.getElementById('ai')).getByRole('link')
    expect(link.textContent).toBe('see how I work with AI →')
    expect(link).toHaveAttribute('href', '/ai')
  })
})
