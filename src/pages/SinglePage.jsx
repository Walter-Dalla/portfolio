import { useCallback, useEffect, useRef } from 'react'
import { Outlet, useMatch, useNavigate } from 'react-router'
import { SECTIONS, sectionHref } from '../components/sections.js'
import { usePageTitle } from '../components/usePageTitle.js'
import { findProject } from '../content/projects.js'
import { useI18n } from '../i18n/context.js'
import { About } from './About.jsx'
import { AiTeaser } from './AiTeaser.jsx'
import { Contact } from './Contact.jsx'
import { Home } from './Home.jsx'
import { Projects } from './Projects.jsx'
import { Recommendations } from './Recommendations.jsx'
import { Resume } from './Resume.jsx'

// Componente de cada seção, pelo `id` de SECTIONS; seção com página própria (`page`) desenha só a chamada.
const SECTION_COMPONENTS = {
  resume: Resume,
  recommendations: Recommendations,
  projects: Projects,
  ai: AiTeaser,
  about: About,
  contact: Contact,
}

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
  // `document.activeElement`.
  const openerRef = useRef(null)
  useEffect(() => {
    function onFocusIn(e) {
      if (!e.target.closest?.('.case-modal')) openerRef.current = e.target
    }
    document.addEventListener('focusin', onFocusIn)
    return () => document.removeEventListener('focusin', onFocusIn)
  }, [])

  // Ao fechar o caso, o foco volta a quem o abriu. Só depois de a página deixar de ser inerte: focado antes (na
  // limpeza do modal), o navegador derruba o foco no mesmo instante. Num quadro de animação, com uma nova tentativa
  // no quadro seguinte se o foco não pegou.
  const wasCaseOpen = useRef(caseOpen)
  useEffect(() => {
    const closed = wasCaseOpen.current && !caseOpen
    wasCaseOpen.current = caseOpen
    const opener = openerRef.current
    if (!closed || !opener?.isConnected) return undefined
    const focusOpener = (retry) => {
      opener.focus({ preventScroll: true })
      if (retry && document.activeElement !== opener) frame = requestAnimationFrame(() => focusOpener(false))
    }
    let frame = requestAnimationFrame(() => focusOpener(true))
    return () => cancelAnimationFrame(frame)
  }, [caseOpen])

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
      <Outlet context={{ closeCase }} />
    </>
  )
}
