import { Navigate, Route, Routes, useParams } from 'react-router'
import { Layout } from './components/Layout.jsx'
import { SECTIONS, sectionHref } from './components/sections.js'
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
                <Route key={path} path={path.slice(1)} element={<Navigate to={sectionHref(id)} replace />} />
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
