import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { company } from './content/profile.js'
import { renderApp } from './test/renderApp.jsx'

const block = () => document.querySelector('#contact .contact__company')

describe('bloco da empresa: só no Contato', () => {
  it('o Currículo não tem a empresa e o índice tem 3 links', () => {
    renderApp('/')
    const resume = document.getElementById('resume')
    expect(resume.textContent).not.toContain('CNPJ')
    expect(resume.querySelector('[id="empresa"]')).toBeNull()
    expect(document.getElementById('empresa')).toBeNull()
    const index = screen.getByRole('navigation', { name: 'Seções do currículo' })
    expect(within(index).getAllByRole('link')).toHaveLength(3)
  })

  it('o Contato tem o bloco inteiro, fora da grade de cartões', () => {
    renderApp('/')
    expect(block()).not.toBeNull()
    expect(block()).toHaveClass('card--accent')
    const b = within(block())
    expect(b.getByRole('heading', { level: 3, name: company.name })).toBeInTheDocument()
    expect(block()).toHaveAttribute('aria-labelledby', b.getByRole('heading', { level: 3 }).id)
    expect(b.getByText('empresa (PJ)')).toHaveClass('eyebrow')
    expect(b.getByText('62.427.598/0001-57')).toBeInTheDocument()
    expect(block().textContent).toContain('São Paulo-SP')
    expect(b.getByText(company.text.pt)).toBeInTheDocument()
    expect(b.getByText(company.activity.pt)).toBeInTheDocument()
    expect(document.querySelector('#contact .contact__grid').textContent).not.toContain('CNPJ')
  })

  it('em inglês, o texto da empresa vem em inglês', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/')
    const b = within(block())
    expect(b.getByText(company.text.en)).toBeInTheDocument()
    expect(b.getByText(company.activity.en)).toBeInTheDocument()
  })
})
