import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

describe('logos das empresas: carga', () => {
  it('na faixa "Onde atuei", logo abaixo do hero, as logos carregam sem lazy', () => {
    renderApp('/')
    const list = screen.getByRole('list', { name: 'Onde atuei' })
    const imgs = [...list.querySelectorAll('img.company-logo')]
    expect(imgs.length).toBeGreaterThan(0)
    for (const img of imgs) expect(img).toHaveAttribute('loading', 'eager')
  })

  it('na linha do tempo do Currículo as logos seguem lazy', () => {
    renderApp('/')
    const imgs = [...document.querySelectorAll('.timeline img.company-logo')]
    expect(imgs.length).toBeGreaterThan(0)
    for (const img of imgs) expect(img).toHaveAttribute('loading', 'lazy')
  })
})
