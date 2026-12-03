import { useId, useRef, useState } from 'react'
import { Link } from 'react-router'
import { credentials, education, experiences, languages, skillGroups } from '../content/experiences.js'
import { company, resumePdf } from '../content/profile.js'
import { useI18n } from '../i18n/context.js'
import { CompanyLogo } from '../components/CompanyLogo.jsx'
import { DownloadIcon } from '../components/Icons.jsx'
import { Zoom } from '../components/Lightbox.jsx'
import { useLightbox } from '../components/useLightbox.jsx'
import { Media } from '../components/Media.jsx'
import { Rich } from '../components/Rich.jsx'
import { useActiveSection } from '../components/useActiveSection.js'
import { SectionHeading } from '../components/SectionHeading.jsx'
import { Tags } from '../components/Tags.jsx'
import { availableResumes, resumeFileName, resumeHref } from '../components/resume.js'
import './resume.css'

const PDF_LABEL = { pt: 'resumePdfPt', en: 'resumePdfEn' }

/** 'AAAA-MM' → 'MM/AAAA', o formato de data do resto do currículo. */
function formatIssued(issued) {
  const [year, month] = issued.split('-')
  return `${month}/${year}`
}

// Cursos à vista antes do "ver mais"; os outros ficam no DOM, escondidos com `hidden`.
const CREDENTIALS_SHOWN = 4

// Cartão de cursos: lista completa, recolhida nos primeiros CREDENTIALS_SHOWN, e o botão que abre e fecha.
function Credentials() {
  const { t } = useI18n()
  const [open, setOpen] = useState(false)
  const button = useRef(null)
  const listId = useId()
  const rest = credentials.length - CREDENTIALS_SHOWN
  const toggle = () => {
    setOpen((value) => !value)
    // O botão fica no mesmo lugar: o foco continua nele ao abrir e ao fechar (inclusive onde o clique não foca).
    button.current?.focus()
  }
  return (
    <div className="skills__group credentials">
      <span className="eyebrow">{t('certificationsLabel')}</span>
      <ul className="credentials__list" id={listId}>
        {credentials.map((item, i) => (
          <li key={item.url} className="credentials__item" hidden={!open && i >= CREDENTIALS_SHOWN}>
            <span className="credentials__title">{item.title}</span>
            <span className="credentials__meta">
              <span className="mono">{formatIssued(item.issued)}</span>
              <a href={item.url} className="link" target="_blank" rel="noreferrer">
                {t('seeCredential')}
              </a>
            </span>
          </li>
        ))}
      </ul>
      {rest > 0 && (
        <button
          ref={button}
          type="button"
          className="link credentials__more"
          aria-expanded={open}
          aria-controls={listId}
          onClick={toggle}
        >
          {open ? t('showLess') : `${t('showMore')} (${rest})`}
        </button>
      )}
    </div>
  )
}

function ExperienceExtra({ extra }) {
  const { l } = useI18n()
  const photos = extra?.photos ?? []
  const text = l(extra?.text)
  const { open, lightbox } = useLightbox(photos)
  if (!photos.length && !text) return null
  return (
    <div className="xp__extra">
      {photos.length > 0 && (
        <div className="xp__photos">
          {photos.map((photo, i) => (
            <Zoom key={photo.src} onClick={() => open(i)} className="xp__photo">
              <Media src={photo.src} alt={photo.alt} ratio="4 / 3" />
            </Zoom>
          ))}
        </div>
      )}
      {text && <p className="xp__extra-text">{text}</p>}
      {lightbox}
    </div>
  )
}

// Seções do currículo: âncora, texto do eyebrow ("01 · experiência") e se existe nesta página.
const SECTIONS = [
  { id: 'experiencia', key: 'experienceEyebrow' },
  { id: 'stack', key: 'skillsEyebrow' },
  { id: 'formacao', key: 'educationEyebrow' },
  { id: 'empresa', key: 'companyEyebrow', when: () => Boolean(company) },
]

function ResumeIndex() {
  const { t } = useI18n()
  const sections = SECTIONS.filter((s) => !s.when || s.when())
  const active = useActiveSection(sections.map((s) => s.id))
  return (
    <nav aria-label={t('resumeIndexLabel')} className="page-nav mono">
      {sections.map((s) => {
        const [num, label] = t(s.key).split(' · ')
        return (
          <a key={s.id} href={`#${s.id}`} className="page-nav__link" aria-current={active === s.id ? 'true' : undefined}>
            <b>{num}</b> {label}
          </a>
        )
      })}
    </nav>
  )
}

// Cabeçalho com a logo da empresa à esquerda, quando há `logo`; sem ela, o conteúdo segue sozinho.
function WithLogo({ logo, children }) {
  if (!logo) return children
  return (
    <div className="xp__head">
      <CompanyLogo src={logo} />
      <div className="xp__head-text">{children}</div>
    </div>
  )
}

// Um cargo: logo, título, empresa (com local e, num grupo, o período), nota, bullets, tags e extras.
function Position({ xp, as: Heading = 'h4', showPeriod = false }) {
  const { l } = useI18n()
  const place = l(xp.place)
  const bullets = xp.bullets.filter((b) => !b.aiOnly)
  return (
    <>
      <WithLogo logo={xp.logo}>
        <Heading className="xp__role">{l(xp.role)}</Heading>
        <span className="xp__company">
          {l(xp.company)}
          {place && ` · ${place}`}
          {showPeriod && ` · ${l(xp.period)}`}
        </span>
      </WithLogo>
      {xp.note && <span className="xp__note">{l(xp.note)}</span>}
      {bullets.length > 0 && (
        <ul className="xp__bullets">
          {bullets.map((b, i) => (
            <li key={i}>
              <Rich text={l(b)} />
            </li>
          ))}
        </ul>
      )}
      <Tags items={xp.tags} />
      <ExperienceExtra extra={xp.extra} />
    </>
  )
}

// Entrada da linha do tempo. Num grupo de vínculos, a linha lateral desce do ponto até o fim do grupo;
// a entrada de um cargo só fica com o ponto.
function Experience({ xp }) {
  const { l } = useI18n()
  return (
    <article className="xp">
      <div className="xp__rail">
        <span className={`xp__dot xp__dot--${xp.stage ?? 'past'}`} />
        {xp.positions && <span className="xp__line" />}
      </div>
      <div className="xp__body">
        <span className={`xp__period mono${xp.stage ? ' xp__period--accent' : ''}`}>{l(xp.period)}</span>
        {xp.positions ? (
          <>
            <WithLogo logo={xp.logo}>
              <h4 className="xp__group-title">{l(xp.company)}</h4>
            </WithLogo>
            {xp.note && <span className="xp__note">{l(xp.note)}</span>}
            {xp.positions.map((pos, i) => (
              <div key={`${l(pos.company)}-${i}`} className="xp__position">
                <Position xp={pos} as="h5" showPeriod={xp.positions.length > 1} />
              </div>
            ))}
          </>
        ) : (
          <Position xp={xp} />
        )}
      </div>
    </article>
  )
}

export function Resume() {
  const { t, l, lang } = useI18n()
  const resumes = availableResumes(lang)

  return (
    <div className="container page resume">
      <section className="resume__intro">
        <div className="page-intro resume__intro-text">
          <h2 className="page-title">{t('resumeTitle')}</h2>
          <p className="lead">{t('resumeLead')}</p>
        </div>
        {resumes.length > 0 && (
          <div className="resume__pdf">
            <span className="mono resume__pdf-eyebrow">{t('resumePdfEyebrow')}</span>
            {resumes.map((code, i) => (
              <a
                key={code}
                href={resumeHref(code)}
                download={resumeFileName(code)}
                className={`btn btn--block ${i === 0 ? 'btn--primary' : 'btn--secondary'}`}
              >
                <span>{t(PDF_LABEL[code])}</span>
                <DownloadIcon />
              </a>
            ))}
            {resumePdf.updated && (
              <span className="mono resume__pdf-date">
                {t('resumePdfUpdated')} {l(resumePdf.updated)}
              </span>
            )}
          </div>
        )}
      </section>

      <ResumeIndex />

      <section id="experiencia" className="resume__section" aria-labelledby="experiencia-titulo">
        <SectionHeading as="h3" id="experiencia-titulo" eyebrow={t('experienceEyebrow')} />
        <div className="timeline">
          {experiences.map((xp, i) => (
            <Experience key={`${l(xp.company)}-${i}`} xp={xp} />
          ))}
        </div>
      </section>

      <section id="stack" className="resume__section" aria-labelledby="stack-titulo">
        <SectionHeading as="h3" id="stack-titulo" eyebrow={t('skillsEyebrow')} />
        <div className="skills">
          {skillGroups.map((group) => (
            <div key={l(group.label)} className="skills__group">
              <span className="eyebrow">{l(group.label)}</span>
              <Tags items={group.items} className="skills__tags" />
            </div>
          ))}
        </div>
      </section>

      <section id="formacao" className="resume__section" aria-labelledby="formacao-titulo">
        <SectionHeading as="h3" id="formacao-titulo" eyebrow={t('educationEyebrow')} />
        <div className="education">
          {education.map((ed) => (
            <article key={l(ed.title)} className="education__item">
              <span className="xp__period mono">{ed.period}</span>
              <h4 className="xp__role">{l(ed.title)}</h4>
              <span className="xp__company">
                {l(ed.school)}
                {ed.place && ` · ${ed.place}`}
              </span>
              {ed.note && (
                <span className="xp__note">
                  {l(ed.note)}
                  {ed.noteLink && (
                    <>
                      {' '}
                      {ed.noteLink.to ? (
                        <Link to={ed.noteLink.to} className="link link--text">
                          {l(ed.noteLink.label)} →
                        </Link>
                      ) : (
                        <a href={ed.noteLink.href} className="link link--text" target="_blank" rel="noreferrer">
                          {l(ed.noteLink.label)} ↗
                        </a>
                      )}
                    </>
                  )}
                </span>
              )}
            </article>
          ))}
        </div>
        {languages.length > 0 && (
          <div className="resume__languages">
            <span className="eyebrow">{t('languagesLabel')}</span>
            <ul className="resume__list">
              {languages.map((lang) => (
                <li key={l(lang.name)}>
                  {l(lang.name)} <span className="resume__list-meta">· {l(lang.level)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        {credentials.length > 0 && <Credentials />}
      </section>

      {company && (
        <section id="empresa" className="resume__section" aria-labelledby="empresa-titulo">
          <SectionHeading as="h3" id="empresa-titulo" eyebrow={t('companyEyebrow')} title={t('companyTitle')} />
          <div className="company card--accent">
            <h4 className="xp__role">{company.name}</h4>
            <span className="xp__company">
              CNPJ <span className="mono">{company.cnpj}</span> · {company.location}
            </span>
            <p className="company__text">{l(company.text)}</p>
            <span className="xp__note">{l(company.activity)}</span>
          </div>
        </section>
      )}
    </div>
  )
}
