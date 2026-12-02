import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { SECTIONS } from './components/sections.js'

const lines = readFileSync(resolve(process.cwd(), 'public/llms.txt'), 'utf8').split('\n')

const EXPECTED = [
  '## Sections',
  '',
  '- [Home](https://walterdalla.uk/): introduction, companies and impact metrics',
  '- [Resume](https://walterdalla.uk/#resume): experience timeline, stack and education',
  '- [Projects](https://walterdalla.uk/#projects): client, personal and research projects with case studies; systems he designed include an interactive architecture diagram, the stack by layer and the architecture decisions',
  '- [AI](https://walterdalla.uk/#ai): how he works with AI agents',
  '- [About](https://walterdalla.uk/#about): how he works and how he got here',
  '- [Achievements](https://walterdalla.uk/#achievements): education, research and courses',
  '- [Contact](https://walterdalla.uk/#contact): e-mail, LinkedIn and GitHub',
]

describe('llms.txt: seções da página única', () => {
  it('lista as seções na ordem da página, com a âncora', () => {
    const start = lines.indexOf('## Sections')
    expect(start).toBeGreaterThan(-1)
    expect(lines.slice(start, start + EXPECTED.length)).toEqual(EXPECTED)
  })

  it('não cita mais os endereços das antigas páginas', () => {
    const old = ['walterdalla.uk/resume', '/projects)', '/ai)', '/about)', '/achievements)', '/contact)']
    expect(lines.filter((line) => old.some((path) => line.includes(path)))).toEqual([])
  })

  it('cada âncora citada é uma seção', () => {
    const ids = SECTIONS.map((s) => s.id)
    const anchors = [...lines.join('\n').matchAll(/walterdalla\.uk\/#([\w-]+)/g)].map((m) => m[1])
    expect(anchors.length).toBeGreaterThan(0)
    for (const anchor of anchors) expect(ids).toContain(anchor)
  })
})
