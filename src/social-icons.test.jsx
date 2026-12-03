import { within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { profile } from './content/profile.js'
import { renderApp } from './test/renderApp.jsx'

const icons = (el) => el.querySelectorAll('svg[aria-hidden="true"]')

describe('ícones nos links do hero e nos cartões do Contato', () => {
  it('no hero, linkedin, github e e-mail têm um ícone decorativo cada, sem mudar o nome acessível', () => {
    renderApp('/')
    const social = document.querySelector('.hero__social')
    for (const name of ['linkedin ↗', 'github ↗', 'e-mail ↗']) {
      expect(icons(within(social).getByRole('link', { name }))).toHaveLength(1)
    }
  })

  it('em Contato, os cartões de LinkedIn e GitHub têm um ícone e o de local não', () => {
    renderApp('/')
    const contact = document.getElementById('contact')
    const card = (href) => contact.querySelector(`a.contact__card[href="${href}"]`)
    expect(icons(card(profile.linkedin))).toHaveLength(1)
    expect(icons(card(profile.github))).toHaveLength(1)
    const location = within(contact).getByText(`${profile.location} · ${profile.timezone}`).closest('.contact__card')
    expect(icons(location)).toHaveLength(0)
  })
})
