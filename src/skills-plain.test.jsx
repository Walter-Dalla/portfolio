import { describe, expect, it } from 'vitest'
import { skillGroups } from './content/experiences.js'
import { renderApp } from './test/renderApp.jsx'

// Todos os grupos de habilidades têm a mesma borda: nenhum ganha o contorno de acento.
describe('grupos de habilidades sem destaque', () => {
  it('nenhum grupo guarda a chave featured', () => {
    expect(skillGroups.filter((group) => 'featured' in group)).toEqual([])
  })

  it('nenhum grupo da seção de habilidades tem a borda de acento', () => {
    renderApp('/')
    const groups = document.querySelectorAll('#stack .skills__group')
    expect(groups).toHaveLength(skillGroups.length)
    groups.forEach((group) => expect(group).not.toHaveClass('card--accent'))
  })
})
