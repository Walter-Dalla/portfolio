import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp } from './test/renderApp.jsx'

describe('estudo de caso em modal: folha sobre fundo escurecido', () => {
  it('o diálogo traz a folha, e o título do caso fica dentro dela', () => {
    renderApp('/projects/goprint')
    const dialog = screen.getByRole('dialog', { name: 'GoPrint' })
    const sheet = dialog.querySelector('.case-modal__sheet')
    expect(sheet).not.toBeNull()
    expect(sheet).toContainElement(within(dialog).getByRole('heading', { level: 1, name: 'GoPrint' }))
  })

  it('clicar no fundo, fora da folha, fecha o caso', async () => {
    const user = userEvent.setup()
    renderApp('/projects/goprint')
    await user.click(screen.getByRole('dialog', { name: 'GoPrint' }))
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('clicar dentro da folha não fecha o caso', async () => {
    const user = userEvent.setup()
    renderApp('/projects/goprint')
    await user.click(screen.getByRole('heading', { level: 1, name: 'GoPrint' }))
    expect(screen.getByRole('dialog', { name: 'GoPrint' })).toBeInTheDocument()
  })

  it('a entrada é animada em 200ms', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/components/case-modal.css'), 'utf8')
    expect(css).toContain('@keyframes')
    expect(css).toContain('200ms')
  })
})
