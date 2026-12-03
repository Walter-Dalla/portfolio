import { Outlet, useMatch } from 'react-router'
import { useI18n } from '../i18n/context.js'
import { BackToTop } from './BackToTop.jsx'
import { Footer } from './Footer.jsx'
import { Header } from './Header.jsx'
import { useScrollRestoration } from './useScrollRestoration.js'
import './layout.css'

/**
 * Moldura do site. `caseAsModal` (constante de App.jsx) diz se o estudo de caso abre como modal sobre a página
 * única; com ele aberto, cabeçalho, rodapé e "voltar ao topo" ficam inertes e fora da árvore de acessibilidade.
 * Decidido pela rota, sem efeito de DOM, para valer também no HTML pré-renderizado.
 */
export function Layout({ caseAsModal = false }) {
  const { t } = useI18n()
  const caseMatch = useMatch('/projects/:slug')
  const caseOpen = caseAsModal && caseMatch != null
  // Rota nova abre no topo (salvo o caso aberto por cima da página); "voltar" restaura a posição anterior.
  useScrollRestoration({ overlay: caseOpen })

  return (
    <div className="site">
      {/* Com o caso aberto, o atalho também fica por trás da folha: o Tab não pode sair do modal para ele. */}
      <a href="#conteudo" className="skip-link" inert={caseOpen} aria-hidden={caseOpen ? 'true' : undefined}>
        {t('skipToContent')}
      </a>
      <Header inert={caseOpen} />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer caseOpen={caseOpen} />
      <BackToTop inert={caseOpen} />
    </div>
  )
}
