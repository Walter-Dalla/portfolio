import { useEffect, useLayoutEffect, useRef } from 'react'
import { Link, useOutletContext, useParams } from 'react-router'
import { findProject } from '../content/projects.js'
import { useI18n } from '../i18n/context.js'
import { Project } from '../pages/ProjectDetail.jsx'
import './case-modal.css'

const TITLE_ID = 'case-modal-title'

/**
 * Estudo de caso aberto como modal (folha sobre um fundo escurecido) sobre a página única, na rota `/projects/:slug`.
 * O fechar recebe o foco ao abrir (a página única o devolve a quem abriu ao fechar); Esc fecha; a página de trás
 * não rola.
 * `closeCase` vem da página única (Outlet), que sabe se fechar é voltar no histórico ou ir à seção Projetos.
 */
export function CaseModal() {
  const { slug } = useParams()
  const { closeCase } = useOutletContext()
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

  // O foco vai ao fechar ao abrir; a volta a quem abriu fica com a página única (SinglePage), depois de ela deixar de
  // ser inerte.
  useEffect(() => {
    closeRef.current?.focus()
    function onKey(e) {
      // Com o visualizador de imagens aberto dentro do caso, o Esc é dele: fecha só a imagem.
      if (e.key === 'Escape' && !sheetRef.current?.querySelector('.lightbox')) closeCaseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  // Anterior/próximo trocam o caso sem mexer na janela: a folha volta ao topo. Efeito de layout, antes do da
  // rolagem no Layout, para que uma âncora do caso (#architecture) ainda role a folha depois disto.
  useLayoutEffect(() => {
    if (sheetRef.current) sheetRef.current.scrollTop = 0
  }, [slug])

  // O diálogo é também o fundo escurecido: clicar nele, fora da folha, fecha o caso.
  const onBackdropClick = (e) => {
    if (e.target === e.currentTarget) closeCase()
  }

  // Um link de âncora da página (`#algo`) só rola a folha até o alvo: empilhar uma entrada no histórico faria o
  // fechar (que volta no histórico) cair de novo no caso aberto.
  const onSheetClick = (e) => {
    const link = e.target.closest?.('a[href^="#"]')
    if (!link) return
    e.preventDefault()
    const target = document.getElementById(link.getAttribute('href').slice(1))
    if (target && sheetRef.current?.contains(target)) target.scrollIntoView({ block: 'start' })
  }

  // A volta para a lista fecha o caso em vez de navegar.
  const closeLink = (e) => {
    e.preventDefault()
    closeCase()
  }

  return (
    <div
      ref={sheetRef}
      className="case-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={TITLE_ID}
      onClick={onBackdropClick}
    >
      <div className="case-modal__sheet" onClick={onSheetClick}>
        <div className="case-modal__bar">
          <Link to="/projects" className="link link--text case-modal__back" onClick={closeLink}>
            {t('backToProjects')}
          </Link>
          <button ref={closeRef} type="button" className="case-modal__close" onClick={closeCase}>
            {t('lightboxClose')} <span aria-hidden="true">×</span>
          </button>
        </div>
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
    </div>
  )
}
