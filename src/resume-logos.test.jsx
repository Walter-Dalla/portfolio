import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { companyLogos } from './content/companies.js'
import { skillGroups } from './content/experiences.js'
import { pick } from './i18n/context.js'
import { renderApp } from './test/renderApp.jsx'

describe('Currículo: logos das empresas, sem "$ cat resume.md" e grupos sem barra', () => {
  it('a linha do tempo tem uma logo por empresa, na ordem dos cargos', () => {
    renderApp('/resume')
    const imgs = [...document.querySelectorAll('.timeline img.company-logo')]
    expect(imgs.map((img) => img.getAttribute('src'))).toEqual([
      companyLogos.agileengine,
      companyLogos.qyon,
      companyLogos.btg,
      companyLogos.actDigital,
      companyLogos.linx,
      companyLogos.ezDevs,
      companyLogos.assertiva,
    ])
  })

  it('o freela fica sem logo', () => {
    renderApp('/resume')
    const freela = screen.getByText('Desenvolvedor Freelancer').closest('article.xp')
    expect(freela.querySelector('img')).toBeNull()
  })

  it('a página não tem mais o "$ cat resume.md"', () => {
    renderApp('/resume')
    expect(document.body.textContent).not.toContain('cat resume.md')
  })

  it('os rótulos dos grupos de habilidades não terminam em barra', () => {
    expect(skillGroups.map((g) => pick(g.label, 'pt'))).toEqual([
      'ia & agentes',
      'linguagens & frameworks',
      'cloud & devops',
      'mensageria & cache',
      'bancos de dados',
      'observabilidade',
      'arquitetura',
    ])
    expect(skillGroups.map((g) => pick(g.label, 'en'))).toEqual([
      'ai & agents',
      'languages & frameworks',
      'cloud & devops',
      'messaging & cache',
      'databases',
      'observability',
      'architecture',
    ])
  })
})
