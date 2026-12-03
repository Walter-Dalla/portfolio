import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SECTIONS } from './components/sections.js'
import { renderApp } from './test/renderApp.jsx'

describe('ordem das seções: Sobre antes do Currículo', () => {
  it('SECTIONS segue a ordem nova', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(['about', 'resume', 'recommendations', 'projects', 'ai', 'contact'])
  })

  it('o menu principal segue a mesma ordem', () => {
    renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Principal' })
    const labels = within(nav)
      .getAllByRole('link')
      .map((link) => link.textContent.trim())
    expect(labels).toEqual(['Início', 'Sobre', 'Currículo', 'Projetos', 'IA', 'Contato'])
  })

  it('#about vem antes de #resume no documento', () => {
    renderApp('/')
    const about = document.getElementById('about')
    const resume = document.getElementById('resume')
    expect(about.compareDocumentPosition(resume) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
})
