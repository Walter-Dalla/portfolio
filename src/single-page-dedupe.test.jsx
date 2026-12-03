import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from './content/profile.js'
import { projects } from './content/projects.js'
import { strings } from './i18n/strings.js'
import { renderApp } from './test/renderApp.jsx'

const css = readFileSync(resolve(process.cwd(), 'src/pages/home.css'), 'utf8')
const titleOf = (project) => (typeof project.title === 'string' ? project.title : project.title.pt)
const TITLES = projects.map(titleOf)
const REMOVED = ['featuredEyebrow', 'featuredTitle', 'seeAllProjects', 'homeContactEyebrow']

describe('página única: o Início não repete o que as seções já mostram', () => {
  it('em / não há projetos em destaque nem cartão da PJ', () => {
    renderApp('/')
    expect(document.querySelector('.home-projects')).toBeNull()
    expect(document.querySelector('.home-company')).toBeNull()
  })

  it.each(TITLES)('"%s" tem exatamente um título em #projects', (title) => {
    renderApp('/')
    const section = within(document.getElementById('projects'))
    expect(section.getAllByRole('heading', { name: title })).toHaveLength(1)
  })

  it('fora de #projects e de #ai nenhum título de projeto aparece como heading', () => {
    renderApp('/')
    const allowed = [document.getElementById('projects'), document.getElementById('ai')]
    const outside = screen
      .getAllByRole('heading')
      .filter((h) => !allowed.some((section) => section.contains(h)))
      .map((h) => h.textContent)
    expect(outside.filter((text) => TITLES.includes(text))).toEqual([])
  })

  it('o link mailto: do e-mail só existe em #contact e no hero', () => {
    renderApp('/')
    const links = [...document.querySelectorAll(`a[href="mailto:${profile.email}"]`)]
    expect(links.length).toBeGreaterThan(0)
    const contact = document.getElementById('contact')
    const hero = document.querySelector('main .hero')
    expect(links.filter((a) => !contact.contains(a) && !hero.contains(a))).toEqual([])
  })

  it('o rodapé não tem "Fale comigo" em / e tem em /nao-existe', () => {
    const { unmount } = renderApp('/')
    expect(within(screen.getByRole('contentinfo')).queryByRole('heading', { name: 'Fale comigo' })).toBeNull()
    unmount()
    renderApp('/nao-existe')
    expect(within(screen.getByRole('contentinfo')).getByRole('heading', { name: 'Fale comigo' })).toBeInTheDocument()
  })

  it('nenhum projeto guarda a chave featured', () => {
    expect(projects.filter((p) => 'featured' in p).map((p) => p.slug)).toEqual([])
  })

  it('strings não tem mais os textos das seções retiradas', () => {
    expect(REMOVED.filter((key) => key in strings)).toEqual([])
  })

  it('home.css não guarda as regras das seções retiradas', () => {
    expect(css).not.toContain('.home-company')
    expect(css).not.toContain('.home-projects')
  })
})
