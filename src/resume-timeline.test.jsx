import { describe, expect, it } from 'vitest'
import { experiences } from './content/experiences.js'
import { renderApp } from './test/renderApp.jsx'

// A linha lateral une só os cargos de um grupo: entrada com vínculos tem 1 linha, cargo solto tem 0.
const articles = () => [...document.getElementById('experiencia').querySelectorAll('article.xp')]

describe('linha lateral da linha do tempo', () => {
  it('só os grupos de vínculos têm linha, uma cada', () => {
    renderApp('/')
    const all = articles()
    expect(all).toHaveLength(experiences.length)
    all.forEach((article) => {
      const grouped = article.querySelector('.xp__position') !== null
      expect(article.querySelectorAll('.xp__line')).toHaveLength(grouped ? 1 : 0)
    })
    const lines = document.querySelectorAll('#experiencia .xp__line')
    expect(lines).toHaveLength(experiences.filter((xp) => xp.positions).length)
  })

  it('o espaço entre entradas não vem mais do corpo', () => {
    renderApp('/')
    expect(document.querySelectorAll('.xp__body--spaced')).toHaveLength(0)
  })

  it('a última entrada, um grupo, também tem linha', () => {
    renderApp('/')
    const all = articles()
    expect(all.at(-1).querySelector('.xp__line')).not.toBeNull()
  })
})
