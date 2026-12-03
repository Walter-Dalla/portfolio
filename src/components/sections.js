// Seções da página única, na ordem em que aparecem depois do Início. Fonte única para a página
// (SinglePage), o menu (nav.js), os redirecionamentos dos caminhos antigos (App) e o SEO (seo.js).
// `key` é o rótulo em strings.js; `menu` diz se a seção tem item no menu; `paths` são os caminhos
// antigos que levam à âncora (o primeiro, em inglês, também ganha um .html no pré-render). `page` é a rota
// própria de uma seção que tem página só dela: a página única mostra ali só uma chamada com link para `page`.
export const SECTIONS = [
  { id: 'about', key: 'navAbout', menu: true, paths: ['/about', '/sobre'] },
  { id: 'resume', key: 'navResume', menu: true, paths: ['/resume', '/curriculo'] },
  { id: 'recommendations', key: 'recommendationsTitle', menu: false, paths: [] },
  { id: 'projects', key: 'navProjects', menu: true, paths: ['/projects', '/projetos'] },
  { id: 'ai', key: 'navAi', menu: true, page: '/ai', paths: [] },
  { id: 'contact', key: 'navContact', menu: true, paths: ['/contact', '/contato'] },
]

// Caminhos antigos que levam a uma âncora que não é seção (redirecionamentos em App e no SEO). `hash` é o
// `id` do destino na página única; `paths` são os caminhos antigos (o primeiro, em inglês, também ganha um
// .html no pré-render).
export const LEGACY_REDIRECTS = [{ paths: ['/achievements', '/conquistas'], hash: 'formacao' }]

/** Endereço da seção na página única: `/#<id>`. */
export const sectionHref = (id) => `/#${id}`
