import { render, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { App } from '../App.jsx'

export function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

/**
 * Abre o app em `path` e devolve as consultas restritas à seção `id` da página única (texto que se
 * repete em outra seção não conta), junto com o elemento da seção e o resultado de `render`.
 */
export function renderSection(id, path = '/') {
  const result = renderApp(path)
  const section = document.getElementById(id)
  if (!section) throw new Error(`seção #${id} não encontrada em ${path}`)
  return { ...within(section), section, result }
}
