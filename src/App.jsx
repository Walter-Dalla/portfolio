import { Navigate, Route, Routes, useLocation, useParams } from 'react-router'
import { Layout } from './components/Layout.jsx'
import { SECTIONS } from './components/sections.js'
import { LanguageProvider } from './i18n/LanguageProvider.jsx'
import { NotFound } from './pages/NotFound.jsx'
import { ProjectDetail } from './pages/ProjectDetail.jsx'
import { SinglePage } from './pages/SinglePage.jsx'
import { ThemeProvider } from './theme/ThemeProvider.jsx'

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
          <Route element={<Layout />}>
            <Route index element={<SinglePage />} />
            {/* Os caminhos das antigas páginas (links já compartilhados) levam à seção na página única. */}
            {SECTIONS.flatMap(({ id, paths }) =>
              paths.map((path) => (
                <Route key={path} path={path.slice(1)} element={<SectionRedirect id={id} />} />
              )),
            )}
            <Route path="projects/:slug" element={<ProjectDetail />} />
            <Route path="projetos/:slug" element={<LegacyProjectRedirect />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </ThemeProvider>
  )
}
