import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { experiences } from './content/experiences.js'
import { renderApp } from './test/renderApp.jsx'

const timeline = () => document.getElementById('experiencia')
const entry = (title) => within(timeline()).getByRole('heading', { level: 3, name: title }).closest('article')

describe('linha do tempo por vínculo', () => {
  it('mostra 5 entradas', () => {
    renderApp('/resume')
    const articles = within(timeline()).getAllByRole('article')
    expect(articles).toHaveLength(5)
    expect(articles).toHaveLength(experiences.length)
  })

  it('agrupa AgileEngine e Qyon sob a empresa PJ', () => {
    renderApp('/resume')
    const group = within(entry('Consultor independente'))
    group.getByRole('heading', { level: 4, name: 'Desenvolvedor Fullstack Sênior Orientado a IA' })
    group.getByRole('heading', { level: 4, name: 'Arquiteto de Sistemas & DevOps' })
    group.getByText('09/2025 — atual')
    group.getByText(
      'Pela minha empresa, a Walter Serviços de Arquitetura de Software LTDA, atendi a Qyon e atendo a AgileEngine e a Andelph Group.',
    )
    group.getByText('AgileEngine (EUA) · Remoto · 07/2026 — atual')
    group.getByText('Qyon · Remoto · 09/2025 — 05/2026')
  })

  it('agrupa BTG e Act Digital em dois cargos, como no LinkedIn', () => {
    renderApp('/resume')
    const group = within(entry('BTG Pactual e Act Digital'))
    const roles = group.getAllByRole('heading', { level: 4 })
    expect(roles).toHaveLength(2)
    expect(roles[0]).toHaveTextContent('Arquiteto de Sistemas de TI')
    expect(roles[1]).toHaveTextContent('Desenvolvedor Backend Pleno')
    group.getByText('Comecei como terceiro pela Act Digital e depois fui contratado diretamente pelo banco.')
    group.getByText('BTG Pactual (Banco de Investimentos) · São Paulo-SP · 03/2025 — 08/2025')
    group.getByText('Act Digital (alocado no BTG Pactual) · São Paulo-SP · 11/2023 — 03/2025')
    expect(group.getAllByRole('listitem')).toHaveLength(8)
  })

  it('agrupa Linx e Ez.Devs com o período de cada vínculo', () => {
    renderApp('/resume')
    const group = within(entry('Linx (Grupo Stone) e Ez.Devs'))
    group.getByText('09/2020 — 11/2023')
    group.getByText('Comecei alocado na Linx pela Ez.Devs e depois fui contratado diretamente.')
    group.getByText(
      'Linx (Grupo Stone) - Software para Varejo e Food Service · Remoto/Bauru-SP/São Paulo-SP · 10/2021 — 11/2023',
    )
    group.getByText('Ez.Devs (Outsourcing de Software) · Remoto · 09/2020 — 10/2021')
    expect(group.getAllByRole('listitem')).toHaveLength(9)
  })

  it('mostra os freelas como cargo simples', () => {
    renderApp('/resume')
    const single = within(entry('Desenvolvedor Freelancer'))
    expect(single.queryAllByRole('heading', { level: 4 })).toHaveLength(0)
    single.getByText('Autônomo · Brasil')
  })

  it('agrupa os dois estágios da Assertiva', () => {
    renderApp('/resume')
    const group = within(entry('Assertiva'))
    group.getByRole('heading', { level: 4, name: 'Estagiário Backend - N3' })
    group.getByRole('heading', { level: 4, name: 'Estagiário Backend' })
    group.getByText('Assertiva · Campinas-SP · 06/2019 — 09/2019')
    group.getByText('Assertiva · Campinas-SP · 10/2018 — 05/2019')
    expect(group.getAllByRole('listitem')).toHaveLength(7)
  })

  it('traduz títulos e notas dos grupos', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/resume')
    entry('Independent consultant')
    entry('BTG Pactual and Act Digital')
    entry('Linx (Stone Group) and Ez.Devs')
    const tl = within(timeline())
    tl.getByText(
      'Through my own company, Walter Serviços de Arquitetura de Software LTDA, I served Qyon and now serve AgileEngine and Andelph Group.',
    )
    tl.getByText('Started as a contractor through Act Digital, then was hired directly by the bank.')
    tl.getByText('Started embedded at Linx through Ez.Devs, then was hired directly.')
    tl.getByText('09/2025 — present')
  })

  it('conta cargos, não entradas, na Home', () => {
    renderApp('/')
    screen.getByText(
      '9 cargos desde 2018 — de estágio a arquiteto, passando por BTG Pactual e Linx (Grupo Stone).',
    )
  })
})

describe('formação', () => {
  it('segue o CV em português', () => {
    renderApp('/resume')
    screen.getByRole('heading', {
      level: 3,
      name: 'Bacharelado em Sistemas de Informação (equivalente a Ciência da Computação)',
    })
    screen.getByText('COTIL / UNICAMP (Universidade Estadual de Campinas) · Limeira-SP')
  })

  it('segue o CV em inglês', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/resume')
    screen.getByRole('heading', {
      level: 3,
      name: "Bachelor's Degree in Information Systems (Computer Science-equivalent)",
    })
  })
})
