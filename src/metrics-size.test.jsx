import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { metrics } from './content/profile.js'
import { renderApp } from './test/renderApp.jsx'

const css = readFileSync(resolve(process.cwd(), 'src/pages/home.css'), 'utf8')

describe('Início: os quatro números das métricas num tamanho só', () => {
  it('o PIX vem curto, sem til nem espaços', () => {
    expect(metrics[0].value).toEqual({ pt: '7s→4,5s', en: '7s→4.5s' })
  })

  it('nenhuma métrica pede fonte menor', () => {
    expect(metrics.filter((m) => 'long' in m)).toEqual([])
  })

  it('os quatro valores têm só a classe metric__value', () => {
    renderApp('/')
    const values = [...document.querySelectorAll('.metrics .metric__value')]
    expect(values.map((v) => v.className)).toEqual(Array(4).fill('metric__value'))
  })

  it('home.css não tem a variante longa e o valor não quebra linha', () => {
    expect(css).not.toContain('metric__value--long')
    const rule = css.match(/\.metric__value \{[^}]*\}/)[0]
    expect(rule).toContain('white-space: nowrap')
  })
})
