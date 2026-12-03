/**
 * O HTML pré-renderizado (inglês, tema escuro, uma rota) só serve para hidratar quando a página
 * pedida, o idioma inicial e o tema inicial batem com ele.
 */
export function canHydrate({ hasMarkup, route, path, lang, theme }) {
  return hasMarkup && route === path && lang === 'en' && theme === 'dark'
}
