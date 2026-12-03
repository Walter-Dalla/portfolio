import { useEffect, useState } from 'react'

/**
 * Id da seção que ocupa o topo da tela (uma faixa entre 20% e 30% da altura), entre os `ids` dados;
 * `null` antes da primeira interseção ou sem `IntersectionObserver`. Usado pelo índice do currículo e
 * pelo menu do cabeçalho.
 *
 * `watch` (opcional): quando muda, o observador é desligado, o ativo volta a `null` e os elementos que
 * existirem são observados de novo. O cabeçalho passa o `pathname`: ele não remonta ao trocar de rota,
 * e sem isso ficaria preso a elementos que já saíram da página.
 *
 * `clearOnLeave` (opcional): quando a seção ativa sai da faixa sem outra entrar (de volta ao topo da página),
 * o ativo volta a `null`. O cabeçalho usa, para o Início voltar a ficar marcado; o índice do currículo não,
 * e mantém a última seção vista.
 */
export function useActiveSection(ids, watch, { clearOnLeave = false } = {}) {
  // A lista vira texto para o efeito não recriar o observador quando o chamador monta um array novo
  // com os mesmos ids a cada render.
  const key = ids.join(' ')
  const [state, setState] = useState({ watch, id: null })

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((e) => e.isIntersecting)
        if (hit) {
          setState({ watch, id: hit.target.id })
          return
        }
        if (!clearOnLeave) return
        const left = new Set(entries.map((e) => e.target.id))
        setState((current) => (current.watch === watch && left.has(current.id) ? { watch, id: null } : current))
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    key.split(' ').forEach((id) => {
      const el = id ? document.getElementById(id) : null
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [key, watch, clearOnLeave])

  // O ativo vale só para o `watch` em que foi visto: trocar de `watch` zera sem esperar o efeito.
  return state.watch === watch ? state.id : null
}
