import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { canHydrate } from './hydrate.js'
import { initialTheme } from './theme/initial.js'

function systemTheme(light) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query) => ({
      matches: light && query === '(prefers-color-scheme: light)',
      media: query,
      addEventListener() {},
      removeEventListener() {},
    })),
  )
}

const page = { hasMarkup: true, route: '/', path: '/', lang: 'en' }

describe('hidratar o HTML pré-renderizado', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('sem tema salvo e sistema claro, o tema inicial é claro e não hidrata', () => {
    localStorage.removeItem('wd-theme')
    systemTheme(true)
    expect(initialTheme()).toBe('light')
    expect(canHydrate({ ...page, theme: initialTheme() })).toBe(false)
  })

  it('sem tema salvo e sistema escuro, hidrata', () => {
    localStorage.removeItem('wd-theme')
    systemTheme(false)
    expect(initialTheme()).toBe('dark')
    expect(canHydrate({ ...page, theme: initialTheme() })).toBe(true)
  })

  it('com o tema claro salvo, não hidrata', () => {
    localStorage.setItem('wd-theme', 'light')
    systemTheme(false)
    expect(initialTheme()).toBe('light')
    expect(canHydrate({ ...page, theme: initialTheme() })).toBe(false)
  })

  it('com a rota pré-renderizada diferente da pedida, não hidrata', () => {
    expect(canHydrate({ ...page, route: '/projects/x', theme: 'dark' })).toBe(false)
  })

  it('com o idioma inicial em português, não hidrata', () => {
    expect(canHydrate({ ...page, lang: 'pt', theme: 'dark' })).toBe(false)
  })

  it('sem HTML pronto, não hidrata', () => {
    expect(canHydrate({ ...page, hasMarkup: false, theme: 'dark' })).toBe(false)
  })

  it('a entrada decide com canHydrate e o tema inicial', () => {
    const main = readFileSync(resolve(process.cwd(), 'src/main.jsx'), 'utf8')
    expect(main).toContain('canHydrate(')
    expect(main).toContain('initialTheme(')
  })
})
