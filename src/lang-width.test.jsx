import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { NAV_ITEMS } from './components/nav.js'
import { strings } from './i18n/strings.js'
import { renderApp } from './test/renderApp.jsx'

const nav = () => within(screen.getByRole('navigation', { name: strings.navLabel[localStorage.getItem('wd-lang')] }))

describe('itens do menu e botões do hero com a largura do idioma mais longo', () => {
  it('em português, o item Projetos traz o texto em inglês só em data-alt', () => {
    renderApp('/')
    const text = nav().getByRole('link', { name: 'Projetos' }).querySelector('.stable-text')
    expect(text).toHaveAttribute('data-alt', 'Projects')
    expect(text.textContent).toBe('Projetos')
  })

  it('em inglês, o inverso', () => {
    localStorage.setItem('wd-lang', 'en')
    renderApp('/')
    const text = nav().getByRole('link', { name: 'Projects' }).querySelector('.stable-text')
    expect(text).toHaveAttribute('data-alt', 'Projetos')
    expect(text.textContent).toBe('Projects')
  })

  it('os botões do hero levam o texto do outro idioma em data-alt', () => {
    renderApp('/')
    const hero = within(document.querySelector('.hero'))
    expect(hero.getByRole('link', { name: 'ver projetos →' }).querySelector('.stable-text')).toHaveAttribute(
      'data-alt',
      'see projects →',
    )
    expect(hero.getByRole('link', { name: 'fale comigo →' }).querySelector('.stable-text')).toHaveAttribute(
      'data-alt',
      'get in touch →',
    )
    expect(hero.getByRole('link', { name: /^Baixar currículo/ }).querySelector('.stable-text')).toHaveAttribute(
      'data-alt',
      'Download resume',
    )
  })

  it.each(['pt', 'en'])('em %s, os nomes acessíveis dos itens do menu são os de strings', (lang) => {
    localStorage.setItem('wd-lang', lang)
    renderApp('/')
    const names = nav()
      .getAllByRole('link')
      .map((link) => link.textContent)
    expect(names).toEqual(NAV_ITEMS.map((item) => strings[item.key][lang]))
    for (const item of NAV_ITEMS) {
      expect(nav().getByRole('link', { name: strings[item.key][lang] })).toBeInTheDocument()
    }
  })

  it('o CSS desenha o texto do outro idioma por ::after, invisível', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/components/layout.css'), 'utf8')
    expect(css).toContain('.stable-text::after')
    expect(css).toContain('attr(data-alt)')
  })
})
