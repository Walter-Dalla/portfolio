// Ao trocar de idioma a página muda de altura (os textos têm tamanhos diferentes) e quem está no meio dela
// perderia o lugar. Antes da troca guarda-se um bloco que está na tela e onde ele estava; depois dela, a janela
// rola o quanto o bloco andou.

const CANDIDATES = 'main section[id], main h2, main h3, main article'

/**
 * Primeiro bloco, na ordem do documento, que ainda aparece abaixo do cabeçalho fixo, com a distância do topo
 * dele ao topo da janela: `{ el, top }`. `null` no topo da página ou sem bloco.
 */
export function pickAnchor() {
  if (window.scrollY === 0) return null
  const header = document.querySelector('.site-header')
  const headerHeight = header ? header.getBoundingClientRect().height : 0
  for (const el of document.querySelectorAll(CANDIDATES)) {
    const { top, bottom } = el.getBoundingClientRect()
    if (bottom > headerHeight) return { el, top }
  }
  return null
}

/** Rola a janela para o bloco guardado por `pickAnchor` voltar a ficar onde estava. */
export function restoreAnchor(anchor) {
  if (!anchor?.el.isConnected) return
  const delta = anchor.el.getBoundingClientRect().top - anchor.top
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, left: 0, behavior: 'instant' })
}
