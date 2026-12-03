import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

describe('Início: "Onde atuei" com sete empresas e destaque', () => {
  it('a lista tem as sete empresas, na ordem, cada logo com 48px', () => {
    renderApp('/')
    const list = screen.getByRole('list', { name: 'Onde atuei' })
    const items = within(list).getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual([
      'BTG Pactual',
      'Linx (Grupo Stone)',
      'AgileEngine',
      'Qyon',
      'Act Digital',
      'Ez.Devs',
      'Assertiva',
    ])
    const imgs = [...list.querySelectorAll('img')]
    expect(imgs).toHaveLength(7)
    for (const img of imgs) expect(img).toHaveAttribute('width', '48')
  })

  it('os nomes usam a cor de texto principal', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/pages/home.css'), 'utf8')
    const block = css.match(/\n\.worked__list \{[^}]*\}/)
    expect(block).not.toBeNull()
    expect(block[0]).toContain('color: var(--text)')
  })
})
