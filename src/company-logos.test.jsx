import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { companyLogos } from './content/companies.js'
import { workedAt } from './content/profile.js'
import { renderApp } from './test/renderApp.jsx'

describe('logos das empresas', () => {
  it('as 7 logos apontam para arquivos de public/', () => {
    const paths = Object.values(companyLogos)
    expect(paths).toHaveLength(7)
    expect(paths.filter((p) => !existsSync(resolve(process.cwd(), 'public' + p)))).toEqual([])
  })

  it('"Onde atuei" usa as logos de BTG, Linx, AgileEngine, Qyon, Act Digital, Ez.Devs e Assertiva, nessa ordem', () => {
    expect(workedAt.map((w) => w.logo)).toEqual([
      companyLogos.btg,
      companyLogos.linx,
      companyLogos.agileengine,
      companyLogos.qyon,
      companyLogos.actDigital,
      companyLogos.ezDevs,
      companyLogos.assertiva,
    ])
  })

  it('no Início cada empresa da faixa tem a logo decorativa de 48px, sem link', () => {
    renderApp('/')
    const list = screen.getByRole('list', { name: 'Onde atuei' })
    const imgs = [...list.querySelectorAll('img.company-logo')]
    expect(imgs.map((img) => img.getAttribute('src'))).toEqual(workedAt.map((w) => w.logo))
    for (const img of imgs) {
      expect(img).toHaveAttribute('alt', '')
      expect(img).toHaveAttribute('width', '48')
    }
    expect(within(list).queryAllByRole('link')).toHaveLength(0)
  })
})
