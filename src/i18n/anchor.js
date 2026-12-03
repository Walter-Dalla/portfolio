// Ao trocar de idioma a página muda de altura (os textos têm tamanhos diferentes) e quem está no meio dela
// perderia o lugar. Antes da troca guarda-se um bloco que está na tela e onde ele estava; depois dela, a janela
// rola o quanto o bloco andou.

const CANDIDATES = 'main section[id], main h2, main h3, main article'

/**
 * Bloco na linha de leitura (logo abaixo do cabeçalho fixo), com a distância do topo dele ao topo da janela:
 * `{ el, top }`. É o primeiro bloco, na ordem do documento, que começa nessa linha ou abaixo dela, ainda dentro
 * da janela; sem ele, o mais interno que atravessa a linha (a seção em volta, por último). A seção em volta não
 * basta quando há um bloco dentro dela na tela: o texto dentro da seção também muda de altura com o idioma.
 * `null` no topo da página ou sem bloco.
 */
export function pickAnchor() {
  if (window.scrollY === 0) return null
  const header = document.querySelector('.site-header')
  const line = header ? header.getBoundingClientRect().height : 0
  let crossing = null
  const candidates = document.querySelectorAll(CANDIDATES)
  for (let index = 0; index < candidates.length; index++) {
    const el = candidates[index]
    const { top, bottom } = el.getBoundingClientRect()
    if (top >= line && top < window.innerHeight) return { el, top, index }
    // Na ordem do documento, um bloco aninhado vem depois do que o contém: o último que atravessa é o mais interno.
    if (top < line && bottom > line) crossing = { el, top, index }
  }
  return crossing
}

/**
 * Rola a janela para o bloco guardado por `pickAnchor` voltar a ficar onde estava. Um bloco cuja `key` depende
 * do idioma é outro elemento depois da troca: o da mesma posição entre os blocos o substitui.
 */
export function restoreAnchor(anchor) {
  if (!anchor) return
  const el = anchor.el.isConnected ? anchor.el : document.querySelectorAll(CANDIDATES)[anchor.index]
  if (!el) return
  const delta = el.getBoundingClientRect().top - anchor.top
  if (Math.abs(delta) > 1) window.scrollBy({ top: delta, left: 0, behavior: 'instant' })
}
