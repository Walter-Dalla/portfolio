import { SECTIONS, sectionHref } from './sections.js'

// Itens da navegação principal (cabeçalho): o Início e as seções com item de menu, que levam à âncora
// na página única, ou à página própria da seção quando ela tem `page`. `key` é o texto em strings.js.
export const NAV_ITEMS = [
  { to: '/', key: 'navHome' },
  ...SECTIONS.filter((s) => s.menu).map((s) => ({ to: s.page ?? sectionHref(s.id), key: s.key })),
]
