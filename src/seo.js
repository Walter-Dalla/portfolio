// Metadados de SEO por rota: título, descrição e imagem usados no pré-render (scripts/prerender.mjs),
// no sitemap.xml e nas tags Open Graph. O HTML pré-renderizado é em inglês (idioma padrão do site).
// O site é uma página só (`/`, com as seções por âncora), mais a página própria `/ai` (Como trabalho com IA); os
// estudos de caso têm rota própria, que abre o caso como modal sobre a página única. Só `/` e `/ai` são indexáveis
// (as rotas do sitemap); o caso tem `/` como canonical e guarda título, descrição e imagem próprios para a prévia
// do link compartilhado.
import { LEGACY_REDIRECTS, SECTIONS, sectionHref } from './components/sections.js'
import { aiPage } from './content/ai.js'
import { profile } from './content/profile.js'
import { projects, unlistedProjects } from './content/projects.js'
import { strings } from './i18n/strings.js'

export const SITE_URL = 'https://walterdalla.uk'
export const SITE_NAME = 'Walter Dalla'
export const DEFAULT_IMAGE = '/og.png'

const en = (content) => (content && typeof content === 'object' ? content.en : content)

// Buscadores cortam descrições longas; corta na última frase inteira que cabe em ~160 caracteres.
export function shortDescription(text, max = 160) {
  if (!text || text.length <= max) return text
  const cut = text.slice(0, max + 1)
  const end = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('! '), cut.lastIndexOf('? '))
  return end > 40 ? cut.slice(0, end + 1) : cut.slice(0, cut.lastIndexOf(' ')) + '…'
}

const STATIC_ROUTES = [
  {
    path: '/',
    title: `${profile.name} — ${en(profile.tagline)}`,
    description: `${en(profile.pitch)} Portfolio of ${profile.name}: resume, projects and contact.`,
  },
  // Página própria, canônica de si mesma.
  { path: '/ai', title: `${en(strings.aiTitle)} — ${SITE_NAME}`, description: en(aiPage.lede) },
]

// Rota de um estudo de caso: o canonical aponta para a página única, onde o caso abre como modal.
const projectRoute = (p) => ({
  path: `/projects/${p.slug}`,
  canonical: '/',
  title: `${en(p.title)} — ${SITE_NAME}`,
  description: en(p.summary),
  image: p.cover ?? DEFAULT_IMAGE,
})

/**
 * Todas as rotas pré-renderizadas do site, com título, descrição e imagem (en); as de caso trazem `canonical: '/'`.
 * Os projetos fora da lista (`unlistedProjects`) entram também com `noindex: true`: têm página para o link direto,
 * mas ficam fora dos buscadores.
 */
export function seoRoutes() {
  const projectRoutes = projects.map(projectRoute)
  const unlistedRoutes = unlistedProjects.map((p) => ({ ...projectRoute(p), noindex: true }))
  const routes = [...STATIC_ROUTES.map((r) => ({ image: DEFAULT_IMAGE, ...r })), ...projectRoutes, ...unlistedRoutes]
  return routes.map((r) => ({
    ...r,
    description: shortDescription(r.description),
  }))
}

/**
 * Caminhos em inglês das antigas páginas (o primeiro de cada seção que tem caminho antigo e depois o de cada
 * LEGACY_REDIRECTS), com o destino na página única. O pré-render grava um .html para cada um com o conteúdo de `/`,
 * para links antigos (CV, LinkedIn) não caírem no 404.html.
 */
export const redirectRoutes = () => [
  ...SECTIONS.filter(({ paths }) => paths.length > 0).map(({ id, paths }) => ({ path: paths[0], to: sectionHref(id) })),
  ...LEGACY_REDIRECTS.map(({ paths, hash }) => ({ path: paths[0], to: sectionHref(hash) })),
]

const STATIC_PATHS = new Set(STATIC_ROUTES.map((r) => r.path))

/** Rotas do sitemap.xml: a página única (`/`) e as páginas próprias (`/ai`); os estudos de caso têm `/` como canonical. */
export const sitemapRoutes = () => seoRoutes().filter((r) => STATIC_PATHS.has(r.path))

export const absoluteUrl = (path) => `${SITE_URL}${path === '/' ? '/' : path}`
