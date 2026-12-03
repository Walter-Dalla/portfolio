import { useCallback, useEffect, useRef } from 'react'
import { Outlet, useMatch, useNavigate } from 'react-router'
import { SECTIONS, sectionHref } from '../components/sections.js'
import { usePageTitle } from '../components/usePageTitle.js'
import { findProject } from '../content/projects.js'
import { useI18n } from '../i18n/context.js'
import { About } from './About.jsx'
import { Achievements } from './Achievements.jsx'
import { Ai } from './Ai.jsx'
import { Contact } from './Contact.jsx'
import { Home } from './Home.jsx'
import { Projects } from './Projects.jsx'
import { Resume } from './Resume.jsx'

// Componente de cada seção, pelo `id` de SECTIONS.
const SECTION_COMPONENTS = { resume: Resume, projects: Projects, ai: Ai, about: About, achievements: Achievements, contact: Contact }

// O site inteiro numa página: o Início e depois cada seção, com a âncora no `id`. Com um estudo de caso aberto
// (rota filha `/projects/:slug`), o caso vem no `Outlet` como modal e a página fica por trás, inerte.
export function SinglePage() {
  const { t, l } = useI18n()
  const navigate = useNavigate()
  const slug = useMatch('/projects/:slug')?.params.slug
  const caseOpen = slug != null
  const project = caseOpen ? findProject(slug) : null
  // Único título da página: as seções e o caso não mexem em document.title (dois títulos brigariam).
  usePageTitle(!caseOpen ? t('homeTitle') : project ? l(project.title) : t('notFoundTitle'))

  // A página já apareceu sem caso nesta sessão: o caso foi aberto a partir dela, e fechar volta no histórico
  // (com a posição e o filtro de antes). Aberto por link direto, fechar leva à seção Projetos.
  const seenWithoutCase = useRef(false)
  useEffect(() => {
    if (!caseOpen) seenWithoutCase.current = true
  }, [caseOpen])
  const closeCase = useCallback(() => {
    if (seenWithoutCase.current) navigate(-1)
    else navigate(sectionHref('projects'))
  }, [navigate])

  // Último elemento da página que recebeu foco fora do caso (o link que o abriu). Guardado antes de abrir: no mesmo
  // commit em que o caso monta a página fica inerte e o navegador tira o foco dele, então o modal não o acharia em
  // `document.activeElement`. Ao fechar, o modal devolve o foco a ele.
  const openerRef = useRef(null)
  useEffect(() => {
    function onFocusIn(e) {
      if (!e.target.closest?.('.case-modal')) openerRef.current = e.target
    }
    document.addEventListener('focusin', onFocusIn)
    return () => document.removeEventListener('focusin', onFocusIn)
  }, [])

  return (
    <>
      <div inert={caseOpen} aria-hidden={caseOpen ? 'true' : undefined}>
        <Home />
        {SECTIONS.map(({ id }) => {
          const Section = SECTION_COMPONENTS[id]
          return (
            <section id={id} key={id}>
              <Section />
            </section>
          )
        })}
      </div>
      <Outlet context={{ closeCase, openerRef }} />
    </>
  )
}
