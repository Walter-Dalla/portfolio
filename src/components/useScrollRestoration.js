import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Posição de rolagem de cada entrada do histórico (chave do react-router), só nesta sessão.
const positions = new Map()
// Âncora da rota atual, para o realinhamento depois das fontes saber se a pessoa ainda está nela.
let currentHash = ''

// Esquece as posições guardadas. Para testes: no MemoryRouter a primeira entrada tem sempre a chave `default`, e uma
// posição guardada num teste seria restaurada no seguinte.
export function clearScrollPositions() {
  positions.clear()
}

// Rola até o elemento da âncora (#secao). O router não faz isso sozinho ao navegar para /pagina#secao.
function scrollToHash(hash, behavior) {
  const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
  target?.scrollIntoView?.({ behavior, block: 'start' })
  // Na primeira visita as fontes podem ainda estar carregando: a troca de fonte reflui o texto acima e a seção muda de
  // lugar depois de a rolagem ter mirado nela. Quando as fontes chegam, e de novo quando a rolagem termina, alinha
  // outra vez se a seção saiu do lugar e a âncora ainda é a mesma.
  if (target && document.fonts?.status === 'loading') {
    const realign = () => document.fonts.ready.then(() => realignToHash(target, hash))
    realign()
    window.addEventListener('scrollend', realign, { once: true })
  }
  return Boolean(target)
}

function realignToHash(target, hash) {
  if (currentHash !== hash || !target.isConnected) return
  const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0
  if (Math.abs(target.getBoundingClientRect().top - margin) > 2) target.scrollIntoView({ behavior: 'instant', block: 'start' })
}

// Quem pede menos movimento no sistema não ganha rolagem animada.
function prefersReducedMotion() {
  return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches)
}

// Leva a janela ao topo da página; suave, salvo `prefers-reduced-motion`. Para o Início e a marca do cabeçalho: em /
// o caminho não muda (só a âncora ou a query), então a rolagem não pode depender da troca de rota.
export function scrollToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
}

/**
 * Página nova abre no topo, ou na âncora (#secao) quando o link traz uma; "voltar"/"avançar" restaura a posição
 * em que a pessoa estava. Trocar só a query (?cat=…) não mexe na rolagem.
 * Clique num link para uma âncora da página em que a pessoa já está (o menu da página única) rola suave até a
 * seção, salvo `prefers-reduced-motion`; primeira carga, voltar/avançar e chegada de outra página pulam direto.
 * `overlay`: a rota atual abre por cima da página (estudo de caso em modal). Aí o caminho novo sem âncora não leva a
 * janela ao topo: a página de trás fica onde estava, e o modal cuida da rolagem da própria folha. Uma âncora do caso
 * (#architecture) está dentro da folha, e `scrollIntoView` rola a folha.
 */
export function useScrollRestoration({ overlay = false } = {}) {
  const location = useLocation()
  const navigationType = useNavigationType()
  const lastPath = useRef(location.pathname)
  // Entrada atual do histórico, trocada já no commit da navegação: a rolagem que o navegador faz sozinho logo depois
  // (ex.: a barra de rolagem some com o caso aberto e o texto reflui) não sobrescreve a posição da entrada anterior.
  const currentKey = useRef(location.key)
  useLayoutEffect(() => {
    currentKey.current = location.key
  }, [location.key])

  useEffect(() => {
    let frame = 0
    function onScroll() {
      const key = currentKey.current
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => positions.set(key, window.scrollY))
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useLayoutEffect(() => {
    currentHash = location.hash
    const pathChanged = lastPath.current !== location.pathname
    lastPath.current = location.pathname
    if (navigationType === 'POP') {
      const saved = positions.get(location.key)
      if (saved != null) window.scrollTo?.({ top: saved, left: 0, behavior: 'instant' })
      // Primeira carga já com âncora: a seção só existe depois que a página é desenhada.
      else scrollToHash(location.hash, 'instant')
      return
    }
    const smooth = !pathChanged && !prefersReducedMotion()
    if (scrollToHash(location.hash, smooth ? 'smooth' : 'instant')) return
    // Pulo imediato: a rolagem suave (html) é só para o botão de voltar ao topo.
    if (pathChanged && !overlay) window.scrollTo?.({ top: 0, left: 0, behavior: 'instant' })
  }, [location.key, location.pathname, location.hash, navigationType, overlay])
}
