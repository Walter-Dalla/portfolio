import { usePageTitle } from '../components/usePageTitle.js'
import { useI18n } from '../i18n/context.js'
import { Ai } from './Ai.jsx'

// Página própria de "Como trabalho com IA" (/ai): o conteúdo inteiro, com o título em h1. A página única mostra
// no lugar só a chamada (AiTeaser).
export function AiPage() {
  const { t } = useI18n()
  usePageTitle(t('aiTitle'))
  return (
    <section id="ai">
      <Ai standalone />
    </section>
  )
}
