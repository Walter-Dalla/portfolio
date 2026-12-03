import { Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { CaseModal } from './components/CaseModal.jsx'
import { Layout } from './components/Layout.jsx'
import { LEGACY_REDIRECTS, SECTIONS } from './components/sections.js'
import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import { AiPage } from './pages/AiPage.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { ProjectDetail } from './pages/ProjectDetail.jsx'
import { SinglePage } from './pages/SinglePage.jsx'
import { ThemeProvider } from './theme/ThemeProvider.jsx'

// Estudo de caso como modal sobre a página única; `false` devolve a página de projeto própria (ProjectDetail).
const CASE_AS_MODAL = true

const LEGACY_PROJECT_SLUGS = { 'analise-comportamental-insetos': 'insect-behavioral-analysis' }

function LegacyProjectRedirect() {
  const { slug } = useParams()
  return <Navigate to={`/projects/${LEGACY_PROJECT_SLUGS[slug] ?? slug}`} replace />
}

// Caminho de uma antiga página leva à âncora da seção sem perder a query (/projects?cat=research
// mantém o filtro).
function SectionRedirect({ id }) {
  const { search } = useLocation()
  return <Navigate to={{ pathname: '/', search, hash: `#${id}` }} replace />
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Routes>
          <Route element={<Layout caseAsModal={CASE_AS_MODAL} />}>
            {CASE_AS_MODAL ? (
              // O caso é filho da página única: ela segue montada (sem remontar) por trás do modal.
              <Route path="/" element={<SinglePage />}>
                <Route path="projects/:slug" element={<CaseModal />} />
              </Route>
            ) : (
              <Route index element={<SinglePage />} />
            )}
            {/* Página própria de "Como trabalho com IA"; na página única fica só a chamada. */}
            <Route path="ai" element={<AiPage />} />
            {/* Os caminhos das antigas páginas (links já compartilhados) levam à seção na página única. */}
            {SECTIONS.flatMap(({ id, paths }) =>
              paths.map((path) => (
                <Route key={path} path={path.slice(1)} element={<SectionRedirect id={id} />} />
              )),
            )}
            {LEGACY_REDIRECTS.flatMap(({ paths, hash }) =>
              paths.map((path) => (
                <Route key={path} path={path.slice(1)} element={<SectionRedirect id={hash} />} />
              )),
            )}
            {!CASE_AS_MODAL && <Route path="projects/:slug" element={<ProjectDetail />} />}
            <Route path="projetos/:slug" element={<LegacyProjectRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </ThemeProvider>
  )
}
