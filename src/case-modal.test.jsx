import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { App } from './App.jsx'
import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import { ProjectDetail } from './pages/ProjectDetail.jsx'
import { renderApp } from './test/renderApp.jsx'

// Mostra o endereço atual do mesmo MemoryRouter do app.
function LocationProbe() {
  const { pathname, search, hash } = useLocation()
  return <output data-testid="location" data-pathname={pathname} data-search={search} data-hash={hash} />
}

function renderWithLocation(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <LocationProbe />
    </MemoryRouter>,
  )
  return () => screen.getByTestId('location').dataset
}

// Bloco das seções da página única (o Início e as seções), que fica por trás do caso aberto.
const sectionsBlock = () => document.getElementById('resume').parentElement

describe('estudo de caso em modal', () => {
  it('/projects/goprint abre o caso num diálogo modal, com a página de trás inerte', () => {
    renderApp('/projects/goprint')
    const dialog = screen.getByRole('dialog', { name: 'GoPrint' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(within(dialog).getByRole('heading', { level: 1 })).toHaveTextContent('GoPrint')
    for (const el of [
      screen.getByRole('banner', { hidden: true }),
      screen.getByRole('contentinfo', { hidden: true }),
      sectionsBlock(),
    ]) {
      expect(el).toHaveAttribute('aria-hidden', 'true')
      expect(el).toHaveAttribute('inert')
    }
    // Com a página de trás fora da árvore de acessibilidade, as buscas por papel só veem o modal.
    expect(screen.queryByRole('banner')).toBeNull()
    expect(screen.queryByRole('navigation', { name: 'Principal' })).toBeNull()
  })

  // O Tab que sai da última peça da folha volta ao começo do documento: nada fora do diálogo pode receber foco.
  it('com o caso aberto, nenhum elemento focável fora do diálogo fica fora de um bloco inerte', () => {
    renderApp('/projects/goprint')
    const dialog = screen.getByRole('dialog', { name: 'GoPrint' })
    const focusable = [...document.querySelectorAll('a[href], button, input, select, textarea, iframe, [tabindex]')]
    const leaking = focusable.filter((el) => !dialog.contains(el) && el.tabIndex >= 0 && !el.closest('[inert]'))
    expect(leaking.map((el) => el.outerHTML.slice(0, 80))).toEqual([])
  })

  it('em / não há diálogo e nada fica inerte', () => {
    renderApp('/')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.querySelector('[inert]')).toBeNull()
    expect(document.querySelector('[aria-hidden="true"][inert]')).toBeNull()
  })

  it('o fechar recebe o foco ao abrir', () => {
    renderApp('/projects/goprint')
    expect(screen.getByRole('button', { name: 'Fechar' })).toHaveFocus()
  })

  it('o título da aba é o do caso aberto e volta ao do Início ao fechar', async () => {
    renderApp('/projects/goprint')
    expect(document.title).toBe('GoPrint — Walter Dalla')
    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(document.title).toBe('Início — Walter Dalla')
  })

  it('abrir um caso a partir de Projetos e fechar volta a / sem remontar a página', async () => {
    const location = renderWithLocation('/')
    const resume = document.getElementById('resume')
    const projectsSection = within(document.getElementById('projects'))
    await userEvent.click(projectsSection.getByRole('link', { name: 'GoPrint' }))

    expect(screen.getByRole('dialog', { name: 'GoPrint' })).toBeInTheDocument()
    expect(location().pathname).toBe('/projects/goprint')
    expect(document.getElementById('resume')).toBe(resume)

    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(location().pathname).toBe('/')
    expect(document.getElementById('resume')).toBe(resume)
  })

  it('o filtro de Projetos volta ao fechar um caso aberto a partir da lista filtrada', async () => {
    const location = renderWithLocation('/?cat=research#projects')
    const projectsSection = within(document.getElementById('projects'))
    expect(projectsSection.getByRole('button', { name: 'pesquisa' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(projectsSection.getByRole('link', { name: 'Ferramenta para Análise Comportamental de Insetos' }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(location()).toMatchObject({ pathname: '/', search: '?cat=research', hash: '#projects' })
    const again = within(document.getElementById('projects'))
    expect(again.getByRole('button', { name: 'pesquisa' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('com o caso aberto o rodapé não repete o "Fale comigo" da seção Contato', () => {
    renderApp('/projects/goprint')
    const footer = screen.getByRole('contentinfo', { hidden: true })
    expect(within(footer).queryByRole('heading', { name: 'Fale comigo', hidden: true })).toBeNull()
  })

  it('aberto por link direto, fechar leva à seção Projetos da página única', async () => {
    const location = renderWithLocation('/projects/goprint')
    await userEvent.click(screen.getByRole('button', { name: 'Fechar' }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(location()).toMatchObject({ pathname: '/', hash: '#projects' })
  })

  it.each(['← projetos', '← todos os projetos'])('"%s" fecha o caso', async (name) => {
    const location = renderWithLocation('/projects/goprint')
    await userEvent.click(screen.getByRole('link', { name }))
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(location()).toMatchObject({ pathname: '/', hash: '#projects' })
  })

  it('Esc fecha o caso', async () => {
    const location = renderWithLocation('/projects/goprint')
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(location().pathname).toBe('/')
  })

  it('/projects/nao-existe mostra "Projeto não encontrado." dentro do diálogo', () => {
    renderApp('/projects/nao-existe')
    const dialog = screen.getByRole('dialog', { name: 'Projeto não encontrado.' })
    expect(within(dialog).getByText('Projeto não encontrado.')).toBeInTheDocument()
    expect(within(dialog).getByRole('button', { name: 'Fechar' })).toBeInTheDocument()
    expect(document.title).toBe('Página não encontrada — Walter Dalla')
  })

  it('a página de projeto (ProjectDetail) continua viva fora do modal', () => {
    render(
      <LanguageProvider>
        <MemoryRouter initialEntries={['/projects/goprint']}>
          <Routes>
            <Route path="projects/:slug" element={<ProjectDetail />} />
          </Routes>
        </MemoryRouter>
      </LanguageProvider>,
    )
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('GoPrint')
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})
