import { Link } from 'react-router'
import { aiPage } from '../content/ai.js'
import { experiences } from '../content/experiences.js'
import { findProject, projects } from '../content/projects.js'
import { useI18n } from '../i18n/context.js'
import { Rich } from '../components/Rich.jsx'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { sectionHref } from '../components/sections.js'
import './ai.css'

const HARNESS_SLUG = 'wh-harness'

// Bullets do currículo marcados com `ai`, agrupados pelo cargo de onde vieram (entrada simples ou
// grupo de vínculos). Agrupa pelo cargo, não pelo texto da empresa, que muda com o idioma.
const aiWork = experiences
  .flatMap((entry) => entry.positions ?? [entry])
  .map((position) => ({ position, bullets: position.bullets.filter((b) => b.ai) }))
  .filter((group) => group.bullets.length > 0)

// Projetos com texto de IA, sem o wh-harness (que tem seção própria), na ordem de `aiPage.order`.
const rank = (slug) => {
  const i = aiPage.order.indexOf(slug)
  return i === -1 ? aiPage.order.length : i
}
const aiProjects = projects
  .filter((p) => p.ai && p.slug !== HARNESS_SLUG)
  .map((p, i) => ({ p, i }))
  .sort((a, b) => rank(a.p.slug) - rank(b.p.slug) || a.i - b.i)
  .map(({ p }) => p)

// `standalone`: desenhada na página própria (/ai), com o título em h1 e os de dentro um nível acima.
export function Ai({ standalone = false }) {
  const { t, l } = useI18n()
  const harness = findProject(HARNESS_SLUG)
  const Title = standalone ? 'h1' : 'h2'
  const part = standalone ? 'h2' : 'h3'
  const CardTitle = standalone ? 'h3' : 'h4'

  return (
    <div className="container page ai">
      <section className="ai__intro">
        <Title className="page-title">{t('aiTitle')}</Title>
        <p className="ai__lede">{l(aiPage.lede)}</p>
      </section>

      <section className="ai__section">
        <SectionHeading as={part} eyebrow={t('aiWorkEyebrow')} title={t('aiWorkTitle')} />
        <ul className="ai-work">
          {aiWork.map(({ position, bullets }, i) => (
            <li key={i} className="ai-work__item">
              <span className="ai-work__company mono">{l(position.company)}</span>
              <ul className="ai-work__bullets">
                {bullets.map((bullet, j) => (
                  <li key={j}>
                    <Rich text={l(bullet)} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <Link to={sectionHref('resume')} className="link">
          {t('aiSeeResume')}
        </Link>
      </section>

      {harness && (
        <section className="ai__section">
          <SectionHeading as={part} eyebrow={t('aiHarnessEyebrow')} title={t('aiHarnessTitle')} />
          <p className="ai__p">{l(harness.summary)}</p>
          {aiPage.harness.map((paragraph, i) => (
            <p key={i} className="ai__p">
              {l(paragraph)}
            </p>
          ))}
          <Link to={`/projects/${harness.slug}`} className="link">
            {t('aiSeeProject')}
          </Link>
        </section>
      )}

      {aiProjects.length > 0 && (
        <section className="ai__section">
          <SectionHeading as={part} eyebrow={t('aiProjectsEyebrow')} title={t('aiProjectsTitle')} />
          <div className="grid ai-projects">
            {aiProjects.map((project) => (
              <article key={project.slug} className="card">
                <div className="card__body">
                  <CardTitle className="card__title">{l(project.title)}</CardTitle>
                  <p className="card__text">{l(project.ai)}</p>
                  <div className="link-row card__links">
                    <Link to={`/projects/${project.slug}`} className="link">
                      {t('aiSeeProject')}
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
