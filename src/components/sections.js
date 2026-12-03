// Seções da página única, na ordem em que aparecem depois do Início. Fonte única para a página
// (SinglePage), o menu (nav.js), os redirecionamentos dos caminhos antigos (App) e o SEO (seo.js).
// `key` é o rótulo em strings.js; `menu` diz se a seção tem item no menu; `paths` são os caminhos
// antigos que levam à âncora (o primeiro, em inglês, também ganha um .html no pré-render).
export const SECTIONS = [
  { id: 'about', key: 'navAbout', menu: true, paths: ['/about', '/sobre'] },
  { id: 'resume', key: 'navResume', menu: true, paths: ['/resume', '/curriculo'] },
  { id: 'projects', key: 'navProjects', menu: true, paths: ['/projects', '/projetos'] },
  { id: 'ai', key: 'navAi', menu: true, paths: ['/ai'] },
  { id: 'achievements', key: 'navAchievements', menu: false, paths: ['/achievements', '/conquistas'] },
  { id: 'contact', key: 'navContact', menu: true, paths: ['/contact', '/contato'] },
]

/** Endereço da seção na página única: `/#<id>`. */
export const sectionHref = (id) => `/#${id}`
