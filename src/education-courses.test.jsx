import { within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { education } from './content/experiences.js'
import { renderApp } from './test/renderApp.jsx'

const HANDLE = 'https://hdl.handle.net/11449/258670'
const POST =
  'https://www.linkedin.com/posts/walter-dalla_nessa-ultima-sexta-eu-tive-o-prazer-inenarr%C3%A1vel-share-6584492874379874304-sEfv/'
const COURSE_PT =
  'Ministrei um minicurso de Spring Boot no COTIL (Colégio Técnico de Limeira, UNICAMP) para 12 participantes, entre eles a minha professora Tania Basso, idealizadora do projeto.'

const items = () => [...document.querySelectorAll('#formacao article.education__item')]

describe('Formação: minicurso e links da graduação', () => {
  it('education tem 3 itens, todos com noteLinks em lista (sem noteLink)', () => {
    expect(education).toHaveLength(3)
    for (const ed of education) expect(ed).not.toHaveProperty('noteLink')
  })

  it('em /, #formacao mostra a graduação, o técnico e o minicurso, nesta ordem', () => {
    renderApp('/')
    const titles = items().map((article) => article.querySelector('h4').textContent)
    expect(titles).toEqual([
      'Bacharelado em Sistemas de Informação (equivalente a Ciência da Computação)',
      'Curso Técnico em Informática (Software)',
      'Minicurso de Spring Boot no COTIL',
    ])
  })

  it('a graduação liga o artigo (outra aba) e o projeto dos insetos (mesma aba)', () => {
    renderApp('/')
    const degree = within(items()[0])
    const paper = degree.getByRole('link', { name: 'Ver artigo ↗' })
    expect(paper).toHaveAttribute('href', HANDLE)
    expect(paper).toHaveAttribute('target', '_blank')
    const project = degree.getByRole('link', { name: 'Ver projeto →' })
    expect(project).toHaveAttribute('href', '/projects/insect-behavioral-analysis')
    expect(project).not.toHaveAttribute('target')
  })

  it('o minicurso traz o texto inteiro e a publicação do LinkedIn', () => {
    renderApp('/')
    const course = within(items()[2])
    course.getByText(COURSE_PT, { exact: false })
    const post = course.getByRole('link', { name: 'Ver publicação ↗' })
    expect(post).toHaveAttribute('href', POST)
    expect(post).toHaveAttribute('target', '_blank')
    expect(post).toHaveAttribute('rel', 'noreferrer')
  })

  it('em inglês o link do minicurso é View post', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/')
    const course = within(items()[2])
    expect(course.getByRole('link', { name: 'View post ↗' })).toHaveAttribute('href', POST)
  })
})
