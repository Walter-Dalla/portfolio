import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { credentials } from './content/experiences.js'
import { renderApp } from './test/renderApp.jsx'

// Os 4 primeiros cursos à vista e o resto atrás do "ver mais", todos no DOM.
const FIRST_URLS = [
  'https://www.credly.com/badges/497599f5-1abb-416e-9050-32d2bdccdf16/linked_in_profile',
  'https://www.credly.com/badges/eba990b8-a930-4ada-81da-261e4ede07be/print',
  'https://fullcycle.com.br/certificado/1cf6c31d-a05a-4cc0-8977-53ea750e014a',
  'https://fullcycle.com.br/certificado/a0576640-7559-471d-93c2-726f318d807a',
]

const items = () => [...document.querySelectorAll('#formacao .credentials__item')]
const hiddenCount = () => items().filter((li) => li.hidden).length

describe('dados dos cursos completos', () => {
  it('tem os 23 cursos do LinkedIn, com os 4 de antes na frente', () => {
    expect(credentials).toHaveLength(23)
    const count = (issuer) => credentials.filter((c) => c.issuer === issuer).length
    expect([count('AWS'), count('Full Cycle'), count('Alura')]).toEqual([2, 2, 19])
    expect(credentials.slice(0, 4).map((c) => c.url)).toEqual(FIRST_URLS)
  })

  it('todo curso tem link https único e data AAAA-MM', () => {
    credentials.forEach((c) => {
      expect(c.url).toMatch(/^https:\/\//)
      expect(c.issued).toMatch(/^\d{4}-\d{2}$/)
    })
    expect(new Set(credentials.map((c) => c.url)).size).toBe(23)
  })
})

describe('ver mais nos cursos', () => {
  it('começa com 4 cursos à vista e 19 escondidos', () => {
    renderApp('/')
    expect(items()).toHaveLength(23)
    expect(items().slice(0, 4).every((li) => !li.hidden)).toBe(true)
    expect(hiddenCount()).toBe(19)
    const button = screen.getByRole('button', { name: 'ver mais (19)' })
    expect(button).toHaveTextContent(/^ver mais \(19\)$/)
    expect(button).toHaveAttribute('type', 'button')
    expect(button).toHaveAttribute('aria-expanded', 'false')
    const list = document.querySelector('#formacao .credentials__list')
    expect(list.id).not.toBe('')
    expect(button).toHaveAttribute('aria-controls', list.id)
  })

  it('abre a lista toda, troca o texto e mantém o foco no botão; o segundo clique volta', () => {
    renderApp('/')
    const button = screen.getByRole('button', { name: 'ver mais (19)' })
    fireEvent.click(button)
    expect(hiddenCount()).toBe(0)
    expect(button).toHaveTextContent(/^ver menos$/)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(document.activeElement).toBe(button)

    fireEvent.click(button)
    expect(hiddenCount()).toBe(19)
    expect(button).toHaveTextContent(/^ver mais \(19\)$/)
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(document.activeElement).toBe(button)
  })

  it('em inglês, o botão diz show more (19) e show less', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/')
    const button = screen.getByRole('button', { name: 'show more (19)' })
    expect(button).toHaveTextContent(/^show more \(19\)$/)
    fireEvent.click(button)
    expect(button).toHaveTextContent(/^show less$/)
  })
})
