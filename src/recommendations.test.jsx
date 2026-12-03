import { screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import { profile } from './content/profile.js'
import { recommendations } from './content/recommendations.js'
import { renderSection } from './test/renderApp.jsx'

afterEach(() => {
  localStorage.clear()
})

const follows = (a, b) => Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING)

describe('seção Recomendações', () => {
  it('fica entre o Currículo e os Projetos, com o título em h2', () => {
    const { section, getByRole } = renderSection('recommendations')
    expect(follows(document.getElementById('resume'), section)).toBe(true)
    expect(follows(section, document.getElementById('projects'))).toBe(true)
    expect(getByRole('heading', { level: 2 })).toHaveTextContent('Recomendações')
  })

  it('mostra um cartão por recomendação, com o texto original em português', () => {
    const { getAllByRole } = renderSection('recommendations')
    const cards = getAllByRole('article')
    expect(cards).toHaveLength(2)
    cards.forEach((card, i) => {
      const paragraphs = [...card.querySelectorAll('blockquote p')].map((p) => p.textContent)
      expect(paragraphs).toEqual(recommendations[i].paragraphs.map((p) => p.pt))
      expect(paragraphs).toHaveLength(2)
    })
  })

  it('cada cartão diz quem recomendou, a linha de cargo, a relação e o mês', () => {
    const { getAllByRole } = renderSection('recommendations')
    const cards = getAllByRole('article')
    const expected = [
      ['Matheus Roque Petrachin', 'Developer C#/.NET | Angular', 'trabalhou com Walter no mesmo time · 12/2026'],
      [
        'Joana Nunes Wiedenhoft',
        'Analista de Testes e Qualidade de Software | QA | CTFL | Automação de testes | SDET',
        'trabalhou com Walter no mesmo time · 11/2024',
      ],
    ]
    cards.forEach((card, i) => {
      const footer = card.querySelector('.recommendation__by')
      expect([...footer.children].map((el) => el.textContent)).toEqual(expected[i])
    })
  })

  it('em português não há aviso de tradução', () => {
    const { section } = renderSection('recommendations')
    expect(section.textContent).not.toContain('Traduzido do português.')
    expect(section.textContent).not.toContain('Translated from Portuguese.')
  })

  it('em inglês mostra a tradução, com o aviso em cada cartão', () => {
    localStorage.setItem('wd-lang', 'en')
    const { getAllByRole, getAllByText, getByRole } = renderSection('recommendations')
    expect(getByRole('heading', { level: 2 })).toHaveTextContent('Recommendations')
    const cards = getAllByRole('article')
    cards.forEach((card, i) => {
      const paragraphs = [...card.querySelectorAll('blockquote p')].map((p) => p.textContent)
      expect(paragraphs).toEqual(recommendations[i].paragraphs.map((p) => p.en))
      expect(card.querySelector('.recommendation__by').lastElementChild.textContent).toBe(
        `worked with Walter on the same team · ${recommendations[i].date}`,
      )
    })
    expect(getAllByText('Translated from Portuguese.')).toHaveLength(2)
  })

  it('o link do fim leva ao LinkedIn do dono, em nova aba', () => {
    const { getByRole } = renderSection('recommendations')
    const link = getByRole('link', { name: 'ver no LinkedIn ↗' })
    expect(link).toHaveAttribute('href', profile.linkedin)
    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })

  it('o menu principal segue com seis itens, sem Recomendações', () => {
    renderSection('recommendations')
    const nav = within(screen.getByRole('navigation', { name: 'Principal' }))
    const labels = nav.getAllByRole('link').map((a) => a.textContent.trim())
    expect(labels).toHaveLength(6)
    expect(labels).not.toContain('Recomendações')
  })
})
