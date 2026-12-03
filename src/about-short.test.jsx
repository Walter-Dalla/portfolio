import { describe, expect, it } from 'vitest'
import { about } from './content/about.js'
import { strings } from './i18n/strings.js'
import { renderSection } from './test/renderApp.jsx'

describe('Sobre curto, sem "Como cheguei aqui"', () => {
  it('o conteúdo e os textos não têm mais a história', () => {
    expect(about).not.toHaveProperty('story')
    expect(strings).not.toHaveProperty('storyEyebrow')
    expect(strings).not.toHaveProperty('storyTitle')
  })

  it('#about tem título, os 5 parágrafos e os fatos rápidos, sem a história', () => {
    const { section, getByRole, getByText } = renderSection('about')
    expect(section.querySelector('.story')).toBeNull()
    expect(section.textContent).not.toContain('Como cheguei aqui')
    expect(getByRole('heading', { level: 2, name: 'Oi, eu sou o Walter.' })).toBeInTheDocument()
    expect(about.paragraphs).toHaveLength(5)
    const shown = [...section.querySelectorAll('.about__p')].map((p) => p.textContent)
    expect(shown).toEqual(about.paragraphs.map((p) => p.text.pt))
    expect(getByRole('complementary', { name: 'Fatos rápidos' })).toBeInTheDocument()
    expect(getByText('fatos rápidos')).toBeInTheDocument()
  })
})
