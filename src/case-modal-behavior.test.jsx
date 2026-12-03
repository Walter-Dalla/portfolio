import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useLayoutEffect } from 'react'
import { MemoryRouter, useLocation } from 'react-router'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from './App.jsx'
import { SECTIONS } from './components/sections.js'
import { clearScrollPositions } from './components/useScrollRestoration.js'
import { renderApp } from './test/renderApp.jsx'

const INSECTS = 'Ferramenta para Análise Comportamental de Insetos'
const toTop = () => window.scrollTo.mock.calls.filter(([options]) => options?.top === 0)

describe('estudo de caso em modal: Esc, rolagem e âncora', () => {
  // jsdom não implementa scrollIntoView: guarda quem foi rolado para a tela, e com que comportamento.
  let scrolled
  beforeEach(() => {
    scrolled = []
    window.scrollTo.mockClear()
    document.body.style.overflow = ''
    Element.prototype.scrollIntoView = function (options) {
      scrolled.push({ el: this, options })
    }
  })
  afterEach(() => {
    delete Element.prototype.scrollIntoView
    // Mesmo com um teste vermelho no meio, o próximo não herda o scrollY falso nem as posições guardadas.
    delete window.scrollY
    clearScrollPositions()
  })

  it('com a galeria aberta, Esc fecha só a imagem ampliada; o segundo Esc fecha o caso', async () => {
    const user = userEvent.setup()
    renderApp('/projects/insect-behavioral-analysis')
    await user.click(screen.getAllByRole('button', { name: 'Ampliar imagem' })[0])
    expect(screen.getByRole('dialog', { name: 'Imagem ampliada' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Imagem ampliada' })).toBeNull()
    expect(screen.getByRole('dialog', { name: INSECTS })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('de /, abrir um caso e fechar não leva a janela ao topo nem rola até uma seção', async () => {
    const user = userEvent.setup()
    renderApp('/')
    window.scrollTo.mockClear()
    await user.click(within(document.getElementById('projects')).getByRole('link', { name: 'GoPrint' }))
    expect(screen.getByRole('dialog', { name: 'GoPrint' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()

    expect(toTop()).toEqual([])
    const sections = SECTIONS.map(({ id }) => document.getElementById(id))
    expect(scrolled.filter(({ el }) => sections.includes(el))).toEqual([])
  })

  // Com o caso aberto a barra de rolagem some, o texto reflui e o navegador ajusta a rolagem da janela sozinho:
  // essa rolagem pertence ao caso, não à página de trás, que ao fechar volta à posição de antes.
  it('a rolagem que acontece com o caso aberto não muda a posição guardada da página', async () => {
    const user = userEvent.setup()
    const scrollWindow = (y) => {
      Object.defineProperty(window, 'scrollY', { value: y, configurable: true })
      window.dispatchEvent(new Event('scroll'))
    }
    const nextFrame = () => new Promise((done) => requestAnimationFrame(done))
    // O navegador rola logo depois do commit da navegação, antes dos efeitos passivos: simulado num efeito de layout.
    function ReflowScroll() {
      const { pathname } = useLocation()
      useLayoutEffect(() => {
        if (pathname.startsWith('/projects/')) scrollWindow(4500)
      }, [pathname])
      return null
    }
    // Chave própria: as posições guardadas valem para a sessão inteira, e a chave padrão é a de todo teste.
    render(
      <MemoryRouter initialEntries={[{ pathname: '/', key: 'rolagem-guardada' }]}>
        <App />
        <ReflowScroll />
      </MemoryRouter>,
    )
    scrollWindow(5000)
    await nextFrame()
    await user.click(within(document.getElementById('projects')).getByRole('link', { name: 'GoPrint' }))
    await nextFrame()
    window.scrollTo.mockClear()
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 5000 }))
  })

  it('trocar de caso pelo "próximo" não mexe na janela', async () => {
    const user = userEvent.setup()
    renderApp('/projects/goprint')
    window.scrollTo.mockClear()
    await user.click(screen.getByRole('link', { name: /^próximo:/ }))
    expect(screen.queryByRole('dialog', { name: 'GoPrint' })).toBeNull()
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('caminho novo sem âncora abre no topo: de /nao-existe, o link de voltar ao início', async () => {
    const user = userEvent.setup()
    renderApp('/nao-existe')
    window.scrollTo.mockClear()
    await user.click(screen.getByRole('link', { name: '← voltar ao início' }))
    expect(window.scrollTo).toHaveBeenCalledWith(expect.objectContaining({ top: 0 }))
  })

  it('aberto por link direto, fechar pula direto até #projects', async () => {
    const user = userEvent.setup()
    renderApp('/projects/goprint')
    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    const projects = document.getElementById('projects')
    expect(scrolled).toContainEqual({ el: projects, options: expect.objectContaining({ behavior: 'instant' }) })
  })

  it('a página de trás não rola com o caso aberto, também depois de abrir e fechar a galeria', async () => {
    const user = userEvent.setup()
    document.body.style.overflow = 'clip'
    renderApp('/projects/insect-behavioral-analysis')
    expect(document.body.style.overflow).toBe('hidden')

    await user.click(screen.getAllByRole('button', { name: 'Ampliar imagem' })[0])
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Imagem ampliada' })).toBeNull()
    expect(document.body.style.overflow).toBe('hidden')

    await user.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.body.style.overflow).toBe('clip')
  })

  it('/projects/goprint#architecture rola até a arquitetura, dentro do diálogo', () => {
    renderApp('/projects/goprint#architecture')
    const arch = document.getElementById('architecture')
    expect(arch).not.toBeNull()
    expect(screen.getByRole('dialog', { name: 'GoPrint' })).toContainElement(arch)
    expect(scrolled.map(({ el }) => el)).toContain(arch)
  })
})
