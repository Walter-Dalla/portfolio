import { profile } from '../content/profile.js'
import { recommendations } from '../content/recommendations.js'
import { useI18n } from '../i18n/context.js'
import './recommendations.css'

// Recomendações do LinkedIn. Em português o texto é o original; em inglês é tradução, e cada cartão avisa.
// O cartão é um `article`: é nele que a troca de idioma reancora a leitura (src/i18n/anchor.js).
export function Recommendations() {
  const { t, l, lang } = useI18n()

  return (
    <div className="container page recommendations">
      <section className="page-intro">
        <h2 className="page-title">{t('recommendationsTitle')}</h2>
        <p className="lead">{t('recommendationsLead')}</p>
      </section>

      <div className="grid recommendations__grid">
        {recommendations.map((r) => (
          <article key={r.name} className="card recommendation">
            <blockquote className="recommendation__quote">
              {r.paragraphs.map((paragraph, i) => (
                <p key={i}>{l(paragraph)}</p>
              ))}
            </blockquote>
            {lang === 'en' && <p className="recommendation__note">{t('recommendationTranslated')}</p>}
            <div className="recommendation__by">
              <strong className="recommendation__name">{r.name}</strong>
              <span className="recommendation__headline mono">{r.headline}</span>
              <span className="recommendation__meta mono">
                {t('recommendationRelation')} · {r.date}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="link-row">
        <a href={profile.linkedin} className="link" target="_blank" rel="noreferrer">
          {t('recommendationsSource')}
        </a>
      </div>
    </div>
  )
}
