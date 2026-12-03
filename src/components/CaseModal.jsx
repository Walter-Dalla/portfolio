import { useEffect, useLayoutEffect, useRef } from 'react'
import { useOutletContext, useParams } from 'react-router'
import { findProject } from '../content/projects.js'
import { useI18n } from '../i18n/context.js'
import { Project } from '../pages/ProjectDetail.jsx'
import './case-modal.css'

const TITLE_ID = 'case-modal-title'

/**
 * Estudo de caso aberto como modal (folha de tela cheia) sobre a página única, na rota `/projects/:slug`.
 * O fechar recebe o foco ao abrir e o devolve a quem abriu ao fechar; Esc fecha; a página de trás não rola.
 * `closeCase` vem da página única (Outlet), que sabe se fechar é voltar no histórico ou ir à seção Projetos.
 */
export function CaseModal() {
  const { slug } = useParams()
  const { closeCase, openerRef } = useOutletContext()
  const { t } = useI18n()
  const closeRef = useRef(null)
  const sheetRef = useRef(null)
  const project = findProject(slug)

  // O `closeCase` muda com o caminho (anterior/próximo); os efeitos de montagem leem o atual por aqui, sem rodar
  // de novo (o foco voltaria para o fechar e quem abriu o caso se perderia).
  const closeCaseRef = useRef(closeCase)
  useLayoutEffect(() => {
    closeCaseRef.current = closeCase
  })

  // A página de trás não rola enquanto o caso está aberto. Efeito de layout: ao fechar, o `overflow` volta antes de o
  // Layout restaurar a posição da página (a barra de rolagem de volta muda a largura e a altura do texto).
  useLayoutEffect(() => {
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
    }
  }, [])

  useEffect(() => {
    // Quem abriu vem da página única (guardado antes de ela ficar inerte); `document.activeElement` já é o body aqui.
    const opener = openerRef?.current
    closeRef.current?.focus()
    function onKey(e) {
      // Com o visualizador de imagens aberto dentro do caso, o Esc é dele: fecha só a imagem.
      if (e.key === 'Escape' && !sheetRef.current?.querySelector('.lightbox')) closeCaseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      // Sem rolar: ao voltar, a posição de antes já foi restaurada.
      if (opener?.isConnected) opener.focus({ preventScroll: true })
    }
  }, [openerRef])

  // Anterior/próximo trocam o caso sem mexer na janela: a folha volta ao topo. Efeito de layout, antes do da
  // rolagem no Layout, para que uma âncora do caso (#architecture) ainda role a folha depois disto.
  useLayoutEffect(() => {
    if (sheetRef.current) sheetRef.current.scrollTop = 0
  }, [slug])

  return (
    <div ref={sheetRef} className="case-modal" role="dialog" aria-modal="true" aria-labelledby={TITLE_ID}>
      <button ref={closeRef} type="button" className="case-modal__close" onClick={closeCase} aria-label={t('lightboxClose')}>
        ×
      </button>
      {project ? (
        // `key` zera o estado (visualizador, índice) ao trocar de caso.
        <Project key={project.slug} project={project} titleId={TITLE_ID} onClose={closeCase} />
      ) : (
        <div className="container page">
          <p id={TITLE_ID} className="lead">
            {t('projectNotFound')}
          </p>
        </div>
      )}
    </div>
  )
}
