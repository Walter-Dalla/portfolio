import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { SECTIONS } from './components/sections.js'

const lines = readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf8').split('\n')

const EXPECTED = [
  '## Sections',
  '',
  '- [Home](https://walterdalla.uk/): introduction, companies and impact metrics',
  '- [About](https://walterdalla.uk/#about): how he works',
  '- [Resume](https://walterdalla.uk/#resume): experience timeline, stack and education',
  '- [Recommendations](https://walterdalla.uk/#recommendations): LinkedIn recommendations from colleagues',
  '- [Projects](https://walterdalla.uk/#projects): client, personal and research projects with case studies; systems he designed include an interactive architecture diagram, the stack by layer and the architecture decisions',
  '- [AI](https://walterdalla.uk/ai): how he works with AI agents',
  '- [Contact](https://walterdalla.uk/#contact): e-mail, LinkedIn and GitHub',
]

describe('llms.txt: seções da página única', () => {
  it('lista as seções na ordem da página, com a âncora ou a página própria', () => {
    const start = lines.indexOf('## Sections')
    expect(start).toBeGreaterThan(-1)
    expect(lines.slice(start, start + EXPECTED.length)).toEqual(EXPECTED)
  })

  // /ai voltou a ser página (própria); as outras seguem só como âncora.
  it('não cita mais os endereços das antigas páginas', () => {
    const old = ['walterdalla.uk/resume', '/projects)', '/about)', '/achievements)', '/contact)']
    expect(lines.filter((line) => old.some((path) => line.includes(path)))).toEqual([])
  })

  it('cada âncora citada é uma seção sem página própria', () => {
    const ids = SECTIONS.filter((s) => !s.page).map((s) => s.id)
    const anchors = [...lines.join('\n').matchAll(/walterdalla\.uk\/#([\w-]+)/g)].map((m) => m[1])
    expect(anchors.length).toBeGreaterThan(0)
    for (const anchor of anchors) expect(ids).toContain(anchor)
  })

  it('cada página própria de seção é citada pelo endereço dela', () => {
    const pages = SECTIONS.filter((s) => s.page).map((s) => s.page)
    expect(pages.length).toBeGreaterThan(0)
    for (const page of pages) expect(lines.some((line) => line.includes(`walterdalla.uk${page})`))).toBe(true)
  })
})
