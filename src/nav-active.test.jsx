import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

// IntersectionObserver falso: guarda o callback e os elementos observados de cada instância.
let observers = []
class FakeIntersectionObserver {
  constructor(callback, options) {
    this.callback = callback
    this.options = options
    this.elements = new Set()
    this.connected = true
    observers.push(this)
  }
  observe(el) {
    this.elements.add(el)
  }
  unobserve(el) {
    this.elements.delete(el)
  }
  disconnect() {
    this.elements.clear()
    this.connected = false
  }
}

/** Dispara a interseção de `#id` nos observadores ativos que o observam; devolve quantos eram. */
function intersect(id, isIntersecting = true) {
  const target = document.getElementById(id)
  const watching = observers.filter((o) => o.connected && o.elements.has(target))
  act(() => watching.forEach((o) => o.callback([{ target, isIntersecting }])))
  return watching.length
}

const menu = () => within(screen.getByRole('navigation', { name: 'Principal' }))
const marked = () => menu().getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'true').map((a) => a.textContent)

beforeEach(() => {
  observers = []
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)
})

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('menu marca a seção que está na tela', () => {
  it('em /, sem interseção, só Início fica marcado', () => {
    renderApp('/')
    expect(marked()).toEqual(['Início'])
  })

  it('a interseção de #projects marca só Projetos, com a classe active', () => {
    renderApp('/')
    expect(intersect('projects')).toBeGreaterThan(0)
    expect(marked()).toEqual(['Projetos'])
    expect(menu().getByRole('link', { name: 'Projetos' })).toHaveClass('active')
    expect(menu().getByRole('link', { name: 'Início' })).not.toHaveClass('active')
  })

  it('quando #projects sai da faixa sem outra seção entrar (volta ao topo), o Início fica marcado de novo', () => {
    renderApp('/')
    intersect('projects')
    expect(marked()).toEqual(['Projetos'])
    intersect('projects', false)
    expect(marked()).toEqual(['Início'])
    expect(menu().getByRole('link', { name: 'Projetos' })).not.toHaveClass('active')
  })

  it('a saída de uma seção que não é a ativa não desmarca a ativa', () => {
    renderApp('/')
    intersect('projects')
    intersect('resume', false)
    expect(marked()).toEqual(['Projetos'])
  })

  it('em #achievements (sem item no menu) nenhum item fica marcado, nem o Início', () => {
    renderApp('/')
    intersect('about')
    expect(marked()).toEqual(['Sobre'])
    // Sobre sai da faixa e Conquistas entra, no meio da página.
    const about = document.getElementById('about')
    const achievements = document.getElementById('achievements')
    const header = observers.filter((o) => o.connected && o.elements.has(about))
    expect(header.some((o) => o.elements.has(achievements))).toBe(true)
    act(() =>
      header.forEach((o) =>
        o.callback([
          { target: about, isIntersecting: false },
          { target: achievements, isIntersecting: true },
        ]),
      ),
    )
    expect(marked()).toEqual([])
    expect(menu().getAllByRole('link').filter((a) => a.classList.contains('active'))).toEqual([])
  })

  it('Conquistas saindo da faixa sem outra seção entrar devolve o Início', () => {
    renderApp('/')
    intersect('achievements')
    expect(marked()).toEqual([])
    intersect('achievements', false)
    expect(marked()).toEqual(['Início'])
  })

  it('em /nao-existe nenhum item tem aria-current', () => {
    renderApp('/nao-existe')
    expect(marked()).toEqual([])
    expect(menu().getAllByRole('link').filter((a) => a.classList.contains('active'))).toEqual([])
  })

  it('de /nao-existe, ao voltar para / pela marca, o cabeçalho volta a observar as seções', async () => {
    renderApp('/nao-existe')
    await userEvent.click(within(screen.getByRole('banner')).getByRole('link', { name: 'Walter Dalla' }))
    expect(marked()).toEqual(['Início'])
    expect(intersect('projects')).toBeGreaterThan(0)
    expect(marked()).toEqual(['Projetos'])
  })

  it('o índice do currículo segue marcando #experiencia', () => {
    renderApp('/')
    const index = within(screen.getByRole('navigation', { name: 'Seções do currículo' }))
    expect(index.getAllByRole('link').filter((a) => a.hasAttribute('aria-current'))).toEqual([])
    expect(intersect('experiencia')).toBeGreaterThan(0)
    const current = index.getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'true')
    expect(current.map((a) => a.getAttribute('href'))).toEqual(['#experiencia'])
    // #experiencia não é item do menu: o cabeçalho segue no Início.
    expect(marked()).toEqual(['Início'])
  })

  it('o índice do currículo mantém #experiencia marcada quando ela sai da faixa', () => {
    renderApp('/')
    const index = within(screen.getByRole('navigation', { name: 'Seções do currículo' }))
    intersect('experiencia')
    intersect('experiencia', false)
    const current = index.getAllByRole('link').filter((a) => a.getAttribute('aria-current') === 'true')
    expect(current.map((a) => a.getAttribute('href'))).toEqual(['#experiencia'])
  })
})
