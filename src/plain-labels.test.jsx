import { describe, expect, it } from 'vitest'
import { strings } from './i18n/strings.js'

// Rótulos de interface em texto simples, sem `//`, barra no fim ou `~/`.
const EXPECTED = {
  backToProjects: { pt: '← projetos', en: '← projects' },
  factSheet: { pt: 'ficha', en: 'fact sheet' },
  stackEyebrow: { pt: 'stack por camada', en: 'stack by layer' },
  decisionsEyebrow: { pt: 'decisões de arquitetura', en: 'architecture decisions' },
  resumePdfEyebrow: { pt: 'currículo completo em PDF', en: 'full resume as PDF' },
  languagesLabel: { pt: 'idiomas', en: 'languages' },
  certificationsLabel: { pt: 'cursos', en: 'courses' },
  quickFacts: { pt: 'fatos rápidos', en: 'quick facts' },
  galleryTitle: { pt: 'Fora do trabalho', en: 'Outside work' },
}

const TERMINAL_LABEL = /^\/\/|\/$|~\//

describe('textos de interface sem rótulos de terminal', () => {
  it.each(Object.keys(EXPECTED))('%s tem o texto simples nos dois idiomas', (key) => {
    expect(strings[key]).toEqual(EXPECTED[key])
  })

  it('nenhum texto de interface começa com //, termina com / ou tem ~/', () => {
    const bad = Object.entries(strings).flatMap(([key, value]) =>
      ['pt', 'en'].filter((lang) => TERMINAL_LABEL.test(String(value[lang]))).map((lang) => `${key}.${lang}`),
    )
    expect(bad).toEqual([])
  })
})
