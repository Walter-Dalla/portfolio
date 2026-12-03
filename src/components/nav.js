import { SECTIONS, sectionHref } from './sections.js'

// Itens da navegação principal (cabeçalho): o Início e as seções com item de menu, que levam à âncora
// na página única. `key` é o texto em strings.js.
export const NAV_ITEMS = [
  { to: '/', key: 'navHome' },
  ...SECTIONS.filter((s) => s.menu).map((s) => ({ to: sectionHref(s.id), key: s.key })),
]
