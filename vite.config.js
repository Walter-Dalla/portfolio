import { defineConfig } from 'vite'
import { configDefaults } from 'vitest/config'
import react from '@vitejs/plugin-react'

// Publicado no GitHub Pages com domínio próprio (walterdalla.uk), servido na raiz.
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: { port: 3000 },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.js'],
    css: false,
    // As worktrees dos agentes moram em .claude/ e trazem cópias dos testes.
    exclude: [...configDefaults.exclude, '.claude/**'],
    // Com a máquina carregada (lanes em paralelo), os 5 s padrão estouram em testes de página inteira.
    testTimeout: 15000,
  },
})
