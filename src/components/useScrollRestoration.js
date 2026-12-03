import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// Posição de rolagem de cada entrada do histórico (chave do react-router) guardada nesta carga da página.
const positions = new Map()
// As mesmas posições espelhadas na sessão da aba, para valerem depois de recarregar ou de voltar de outro site:
// `{ <chave do histórico>: <scrollY> }`.
const STORAGE_KEY = 'wd-scroll'
// Posições lidas da sessão na primeira consulta (de cargas anteriores da página); `null` = ainda não lidas.
let storedPositions = null
// Âncora da rota atual, para o realinhamento depois das fontes saber se a pessoa ainda está nela.
let currentHash = ''

// sessionStorage pode lançar (cookies bloqueados) ou trazer lixo: só um objeto simples com números finitos ≥ 0 vale.
function readStoredPositions() {
  const result = new Map()
  try {
    const parsed = JSON.parse(window.sessionStorage.getItem(STORAGE_KEY))
    if (parsed === null || typeof parsed !== 'object' || Object.getPrototypeOf(parsed) !== Object.prototype) return result
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === 'number' && Number.isFinite(value) && value >= 0) result.set(key, value)
    }
  } catch {
    /* sem posições da sessão */
  }
  return result
}

function sessionPositions() {
  storedPositions ??= readStoredPositions()
  return storedPositions
}

function savePosition(key, top) {
  if (positions.get(key) === top) return
  positions.set(key, top)
  const all = Object.fromEntries([...sessionPositions(), ...positions])
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(all))
  } catch {
    /* cota cheia ou armazenamento bloqueado: a posição vale só nesta carga */
  }
}

// A posição da sessão só vale quando esta carga do documento é recarregar ou voltar/avançar. Numa carga nova a
// primeira entrada tem sempre a chave `default`, e a posição guardada seria a de uma visita anterior na mesma aba.
function restoresFromSession() {
  try {
    const type = window.performance?.getEntriesByType?.('navigation')?.[0]?.type
    return type === 'reload' || type === 'back_forward'
  } catch {
    return false
  }
}

function savedPosition(key) {
  if (positions.has(key)) return positions.get(key)
  return restoresFromSession() ? sessionPositions().get(key) : undefined
}

// Esquece as posições guardadas, também as da sessão. Para testes: no MemoryRouter a primeira entrada tem sempre a
// chave `default`, e uma posição guardada num teste seria restaurada no seguinte.
export function clearScrollPositions() {
  positions.clear()
  storedPositions = null
  try {
    window.sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    /* nada a limpar */
  }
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
 * em que a pessoa estava, também depois de recarregar (posições na sessão da aba). Trocar só a query (?cat=…) não
 * mexe na rolagem.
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

  // O app restaura a rolagem sozinho: a restauração do navegador rodaria depois da dele e deslocaria a página (ao
  // fechar um caso no celular, por exemplo).
  useEffect(() => {
    const { history } = window
    const previous = history.scrollRestoration
    history.scrollRestoration = 'manual'
    return () => {
      history.scrollRestoration = previous
    }
  }, [])

  useEffect(() => {
    let frame = 0
    function onScroll() {
      const key = currentKey.current
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => savePosition(key, window.scrollY))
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
      const saved = savedPosition(location.key)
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
