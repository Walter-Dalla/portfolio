import { Link } from 'react-router'
import { aiPage } from '../content/ai.js'
import { useI18n } from '../i18n/context.js'
import './ai.css'

// Chamada de "Como trabalho com IA" na página única: título, a frase de abertura e o link para a página própria.
export function AiTeaser() {
  const { t, l } = useI18n()
  return (
    <div className="container page ai-teaser">
      <h2 className="page-title">{t('aiTitle')}</h2>
      <p className="ai__lede">{l(aiPage.lede)}</p>
      <Link to="/ai" className="link">
        {t('aiTeaserLink')}
      </Link>
    </div>
  )
}
