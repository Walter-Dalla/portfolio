import { Link } from 'react-router'
import { metrics, profile, workedAt } from '../content/profile.js'
import { useI18n } from '../i18n/context.js'
import { StableText } from '../i18n/StableText.jsx'
import { CompanyLogo } from '../components/CompanyLogo.jsx'
import { DownloadIcon, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons.jsx'
import { Media } from '../components/Media.jsx'
import { availableResumes, resumeFileName, resumeHref } from '../components/resume.js'
import { sectionHref } from '../components/sections.js'
import './home.css'

export function Home() {
  const { t, l, lang } = useI18n()
  const [resume] = availableResumes(lang)
  const availability = l(profile.availability)
  const location = (
    <span className="hero__location mono">
      <span className="accent-dot" />
      {profile.location}
    </span>
  )

  return (
    <>
      <section className="container hero">
        <div className="hero__text">
          <h1 className="hero__title">{profile.name}</h1>
          <p className="hero__tagline">{l(profile.tagline)}</p>
          <p className="hero__pitch">{l(profile.pitch)}</p>
          {/* Sem foto não há aside: a localização sobe para o texto, logo acima da disponibilidade. */}
          {!profile.photo && location}
          {availability && (
            <p className="hero__availability mono">
              <span className="accent-dot" />
              {availability}
            </p>
          )}
          <div className="btn-row">
            <Link to={sectionHref('projects')} className="btn btn--primary">
              <StableText k="seeProjects" />
            </Link>
            <Link to={sectionHref('contact')} className="btn btn--secondary">
              <StableText k="heroContact" />
            </Link>
            {/* Só o PDF do idioma da interface (ou o que existir); o outro fica na página Currículo. */}
            {resume && (
              <a href={resumeHref(resume)} download={resumeFileName(resume)} className="btn btn--secondary">
                <DownloadIcon />
                <StableText k="downloadResume" /> <span className="btn__hint">{resume.toUpperCase()}</span>
              </a>
            )}
          </div>
          <div className="hero__social mono">
            <a href={profile.linkedin} className="link link--text" target="_blank" rel="noreferrer">
              <LinkedinIcon />
              linkedin ↗
            </a>
            <a href={profile.github} className="link link--text" target="_blank" rel="noreferrer">
              <GithubIcon />
              github ↗
            </a>
            <a href={`mailto:${profile.email}`} className="link link--text">
              <MailIcon />
              {t('email')} ↗
            </a>
          </div>
        </div>
        {profile.photo && (
          <div className="hero__aside">
            <Media
              src={profile.photo}
              alt={profile.name}
              ratio="4 / 5"
              className="hero__photo"
              label="WD"
              priority
            />
            {location}
          </div>
        )}
      </section>

      <div className="container worked">
        <span id="worked-label" className="worked__label mono">
          {t('workedAtLabel')}
        </span>
        <ul aria-labelledby="worked-label" className="worked__list">
          {workedAt.map((item) => (
            <li key={item.logo}>
              <CompanyLogo src={item.logo} size={48} loading="eager" />
              {l(item.name)}
            </li>
          ))}
        </ul>
      </div>

      <section aria-label={t('metricsLabel')} className="metrics">
        <div className="container">
          <div className="metrics__grid">
            {metrics.map((m, i) => (
              <div key={i} className="metric">
                <span className="metric__value">{l(m.value)}</span>
                <span className="metric__label">{l(m.label)}</span>
                <span className="metric__source">{m.source}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
