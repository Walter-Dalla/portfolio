import { Link, useLocation } from 'react-router'
import { profile } from '../content/profile.js'
import { findProject } from '../content/projects.js'
import { useI18n } from '../i18n/context.js'
import { CopyButton } from './CopyButton.jsx'

// `caseOpen`: um estudo de caso está aberto como modal sobre a página única; o rodapé fica inerte por trás.
export function Footer({ caseOpen = false }) {
  const { t } = useI18n()
  // Na página única (também por trás de um caso aberto) a seção Contato já traz os mesmos contatos logo acima.
  const showContact = useLocation().pathname !== '/' && !caseOpen
  return (
    <footer className="site-footer" inert={caseOpen} aria-hidden={caseOpen ? 'true' : undefined}>
      <div className="container site-footer__inner">
        {showContact && (
          <section className="site-footer__contact" aria-labelledby="footer-contact-title">
            <h2 id="footer-contact-title" className="site-footer__title">
              {t('footerContactTitle')}
            </h2>
            <ul className="site-footer__contact-list">
              <li className="site-footer__contact-item">
                <span className="mono site-footer__label">{t('email')}</span>
                <span className="site-footer__value">
                  <a href={`mailto:${profile.email}`} className="link link--text site-footer__address">
                    {profile.email}
                  </a>
                  <CopyButton text={profile.email} label={t('copyEmail')} className="link link--muted copy-link" />
                </span>
              </li>
              <li className="site-footer__contact-item">
                <span className="mono site-footer__label">linkedin</span>
                <span className="site-footer__value">
                  <a href={profile.linkedin} className="link link--text site-footer__address" target="_blank" rel="noreferrer">
                    {profile.linkedinHandle}
                  </a>
                </span>
              </li>
              <li className="site-footer__contact-item">
                <span className="mono site-footer__label">github</span>
                <span className="site-footer__value">
                  <a href={profile.github} className="link link--text site-footer__address" target="_blank" rel="noreferrer">
                    {profile.githubHandle}
                  </a>
                </span>
              </li>
            </ul>
          </section>
        )}
        <span>
          {profile.name} · {t('footerRights')}
        </span>
        <p className="site-footer__colophon">
          <Link to="/projects/portfolio" className="link link--muted">
            {t('footerColophon')}
          </Link>
          <a href={findProject('portfolio').repo} className="link link--muted" target="_blank" rel="noreferrer">
            {t('footerSource')}
          </a>
        </p>
      </div>
    </footer>
  )
}
