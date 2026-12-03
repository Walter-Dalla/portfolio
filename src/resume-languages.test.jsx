import { within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

// Idiomas numa linha própria, sem cartão, e o cartão de cursos sozinho: nenhum dos dois numa grade `.skills`.
describe('idiomas e cursos na formação', () => {
  it('os idiomas ficam num bloco próprio dentro da formação, fora da grade de cartões', () => {
    renderApp('/')
    const languages = document.querySelector('#formacao .resume__languages')
    expect(languages).not.toBeNull()
    expect(languages.closest('.skills')).toBeNull()
    const block = within(languages)
    expect(block.getByText('idiomas')).toHaveClass('eyebrow')
    const items = block.getAllByRole('listitem')
    expect(items).toHaveLength(2)
    expect(items[0]).toHaveTextContent('Português · Nativo')
    expect(items[1]).toHaveTextContent('Inglês · Avançado (proficiência profissional)')
  })

  it('o cartão de cursos fica sozinho, fora da grade de cartões', () => {
    renderApp('/')
    const courses = document.querySelector('#formacao .credentials')
    expect(courses).not.toBeNull()
    expect(courses).toHaveClass('skills__group')
    expect(courses.closest('.skills')).toBeNull()
  })
})
