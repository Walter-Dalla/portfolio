import { cleanup } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { projects, unlistedProjects } from './content/projects.js'
import { renderApp } from './test/renderApp.jsx'

describe('um pager por projeto', () => {
  it.each([...projects, ...unlistedProjects].map((project) => project.slug))(
    '/projects/%s tem exatamente uma navegação entre projetos',
    (slug) => {
      renderApp(`/projects/${slug}`)
      expect(document.querySelectorAll('nav.project__pager')).toHaveLength(1)
      cleanup()
    },
  )
})

const NUMBERED = /^(\d\d) · /

describe('rótulos numerados das seções da página única', () => {
  it.each(['resume', 'ai', 'about'])('#%s numera os rótulos em sequência a partir de 01', (id) => {
    renderApp('/')
    const section = document.getElementById(id)
    expect(section).not.toBeNull()
    const numbers = [...section.querySelectorAll('.eyebrow')]
      .map((element) => NUMBERED.exec(element.textContent.trim())?.[1])
      .filter(Boolean)
    const expected = numbers.map((_, index) => String(index + 1).padStart(2, '0'))
    expect(numbers).toEqual(expected)
  })
})
