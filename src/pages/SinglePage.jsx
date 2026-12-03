import { SECTIONS } from '../components/sections.js'
import { usePageTitle } from '../components/usePageTitle.js'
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

// O site inteiro numa página: o Início e depois cada seção, com a âncora no `id`.
export function SinglePage() {
  const { t } = useI18n()
  // Único título da página: as seções não mexem em document.title.
  usePageTitle(t('homeTitle'))

  return (
    <>
      <Home />
      {SECTIONS.map(({ id }) => {
        const Section = SECTION_COMPONENTS[id]
        return (
          <section id={id} key={id}>
            <Section />
          </section>
        )
      })}
    </>
  )
}
