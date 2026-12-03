import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './styles/global.css'
import { App } from './App.jsx'
import { detectLang } from './i18n/detect.js'
import { canHydrate } from './hydrate.js'
import { initialTheme } from './theme/initial.js'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// O build pré-renderiza cada rota em inglês e tema escuro (scripts/prerender.mjs) e marca a rota em
// data-route. Só hidrata quando o HTML pronto bate com a página pedida, o idioma inicial é inglês
// (escolha salva ou, sem ela, navegador fora do português) e o tema inicial é escuro (escolha salva
// ou, sem ela, sistema fora do tema claro); nos outros casos descarta o HTML e renderiza do zero,
// como uma SPA comum.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
const hydrate = canHydrate({
  hasMarkup: root.hasChildNodes(),
  route: root.dataset.route,
  path,
  lang: detectLang(),
  theme: initialTheme(),
})

if (hydrate) {
  hydrateRoot(root, app)
} else {
  root.replaceChildren()
  createRoot(root).render(app)
}
