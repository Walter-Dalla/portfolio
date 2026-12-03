import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

describe('coleta de testes do Vitest', () => {
  it('ignora as cópias do repositório dentro de .claude/', () => {
    const config = readFileSync(resolve(process.cwd(), 'vite.config.js'), 'utf8')
    expect(config).toContain('configDefaults.exclude')
    expect(config).toContain("'.claude/**'")
  })
})
