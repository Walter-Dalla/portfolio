import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

const css = readFileSync(resolve(process.cwd(), 'src/pages/home.css'), 'utf8')

describe('Início: hero sem "$ whoami" e pitch numa linha no desktop', () => {
  it('o hero abre direto no nome, sem eyebrow', () => {
    renderApp('/')
    expect(document.querySelector('.hero .eyebrow')).toBeNull()
    expect(document.body.textContent).not.toContain('whoami')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^Walter Dalla Torre Neto$/)
  })

  it('o pitch não tem max-width e não quebra a partir de 1024px', () => {
    const rule = css.match(/\.hero__pitch \{[^}]*\}/)[0]
    expect(rule).not.toContain('max-width')
    expect(css).toMatch(/@media \(min-width: 1024px\) \{\s*\.hero__pitch \{\s*white-space: nowrap;/)
  })
})
