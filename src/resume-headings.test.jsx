import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { strings } from './i18n/strings.js'
import { renderApp } from './test/renderApp.jsx'

// Experiência, habilidades e formação não têm título próprio: o eyebrow é o título da seção.
const SECTIONS = [
  ['experiencia', '01 · experiência'],
  ['stack', '02 · habilidades'],
  ['formacao', '03 · formação'],
]

describe('seções do currículo com o eyebrow como título', () => {
  it.each(SECTIONS)('#%s tem o nome e o título de nível 3 "%s"', (id, name) => {
    renderApp('/')
    const section = document.getElementById(id)
    expect(screen.getByRole('region', { name })).toBe(section)
    const heading = within(section).getByRole('heading', { level: 3, name })
    expect(heading).toHaveTextContent(name)
    expect(section.getAttribute('aria-labelledby')).toBe(heading.id)
  })

  it('não mostra os títulos antigos dentro do currículo', () => {
    renderApp('/')
    const resume = within(document.getElementById('resume'))
    for (const name of ['Linha do tempo', 'Stack', 'Formação']) {
      expect(resume.queryByRole('heading', { name })).not.toBeInTheDocument()
    }
  })

  it('os textos dos títulos antigos saíram de strings', () => {
    for (const key of ['experienceTitle', 'skillsTitle', 'educationTitle']) {
      expect(strings).not.toHaveProperty(key)
    }
  })
})
