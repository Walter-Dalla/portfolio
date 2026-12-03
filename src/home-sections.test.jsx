import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { strings } from './i18n/strings.js'
import { renderApp } from './test/renderApp.jsx'

const css = readFileSync(resolve(process.cwd(), 'src/pages/home.css'), 'utf8')

const REMOVED = [
  'homeArchEyebrow',
  'homeArchTitle',
  'homeArchSystemsLabel',
  'exploreEyebrow',
  'exploreTitle',
  'exploreResume',
  'exploreContact',
]

describe('Início: só projetos em destaque e contato depois das métricas', () => {
  it('as seções numeradas são "01 · projetos em destaque" e "02 · contato"', () => {
    renderApp('/')
    const eyebrows = [...document.querySelectorAll('main .home-section .eyebrow')].map((e) => e.textContent)
    expect(eyebrows).toEqual(['01 · projetos em destaque', '02 · contato'])
  })

  it('não tem a chamada de arquitetura nem "Mais sobre mim"', () => {
    renderApp('/')
    expect(screen.queryByText('Como eu desenho sistemas')).toBeNull()
    expect(screen.queryByText('Mais sobre mim')).toBeNull()
  })

  it('os textos das seções retiradas saem de strings, inclusive a antiga descrição de /about', () => {
    expect(REMOVED.filter((key) => key in strings)).toEqual([])
    expect('exploreAbout' in strings).toBe(false)
  })

  it('architecture.js só exporta o id do bloco de arquitetura', async () => {
    expect(Object.keys(await import('./content/architecture.js'))).toEqual(['ARCHITECTURE_ID'])
  })

  it('home.css não guarda as regras das seções retiradas', () => {
    expect(css).not.toContain('.home-arch')
    expect(css).not.toContain('.explore')
  })
})
