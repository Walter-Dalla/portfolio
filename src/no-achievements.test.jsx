import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { SECTIONS } from './components/sections.js'
import * as experiences from './content/experiences.js'
import { strings } from './i18n/strings.js'
import { renderApp } from './test/renderApp.jsx'

const GONE_KEYS = ['navAchievements', 'achievementsTitle', 'achievementsLead', 'seeProof', 'seePost', 'seeDiploma', 'aboutProject']

describe('sem a seção Conquistas', () => {
  it('SECTIONS tem só as seis seções, todas com item no menu menos as Recomendações', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(['about', 'resume', 'recommendations', 'projects', 'ai', 'contact'])
    expect(SECTIONS.filter((s) => s.menu !== true).map((s) => s.id)).toEqual(['recommendations'])
  })

  it('em / não há #achievements nem o título Conquistas acadêmicas', () => {
    renderApp('/')
    expect(document.getElementById('achievements')).toBeNull()
    expect(screen.queryByText(/Conquistas acadêmicas/)).toBeNull()
  })

  it('strings não tem mais as chaves de Conquistas', () => {
    for (const key of GONE_KEYS) expect(strings).not.toHaveProperty(key)
  })

  it('experiences.js não exporta certifications', () => {
    expect(experiences).not.toHaveProperty('certifications')
  })

  it('o link do TCC em #about leva à Formação', () => {
    renderApp('/')
    const about = within(document.getElementById('about'))
    expect(about.getByRole('link', { name: 'ver formação →' })).toHaveAttribute('href', '/#formacao')
  })

  it('llms.txt não cita achievements', () => {
    const llms = readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf8')
    expect(llms).not.toMatch(/achievements/i)
  })
})
