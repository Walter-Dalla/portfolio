import { describe, expect, it } from 'vitest'
import { renderSection } from './test/renderApp.jsx'

describe('currículo sem o bloco final de PDFs', () => {
  it('não mostra o convite nem os botões repetidos em português', () => {
    const resume = renderSection('resume', '/resume')
    expect(resume.queryByText('Quer levar o currículo com você?')).not.toBeInTheDocument()
    expect(resume.queryByRole('link', { name: 'Baixar PDF · PT' })).not.toBeInTheDocument()
    expect(resume.queryByRole('link', { name: 'Download PDF · EN' })).not.toBeInTheDocument()
  })

  it('não mostra o convite em inglês', () => {
    localStorage.setItem('wd-lang', 'en')
    const resume = renderSection('resume', '/resume')
    expect(resume.queryByText('Want to take the resume with you?')).not.toBeInTheDocument()
    expect(resume.queryByRole('link', { name: 'Download PDF · PT' })).not.toBeInTheDocument()
  })

  it('mantém os PDFs no topo', () => {
    const resume = renderSection('resume', '/resume')
    expect(resume.getByRole('link', { name: /Baixar em português/ })).toBeInTheDocument()
    expect(resume.getByRole('link', { name: /Download in English/ })).toBeInTheDocument()
  })
})
