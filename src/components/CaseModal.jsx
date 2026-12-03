import { useEffect, useRef } from 'react'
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
  const { closeCase } = useOutletContext()
  const { t } = useI18n()
  const closeRef = useRef(null)
  const project = findProject(slug)

  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    function onKey(e) {
      if (e.key === 'Escape') closeCase()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      // Sem rolar: ao voltar, a posição de antes já foi restaurada.
      opener?.focus?.({ preventScroll: true })
    }
  }, [closeCase])

  return (
    <div className="case-modal" role="dialog" aria-modal="true" aria-labelledby={TITLE_ID}>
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
