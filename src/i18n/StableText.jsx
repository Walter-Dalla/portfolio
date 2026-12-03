import { LANGS, pick, useI18n } from './context.js'
import { strings } from './strings.js'

/**
 * Texto de interface (`strings[k]`) com a largura do idioma mais longo: o texto do outro idioma vai em `data-alt`
 * e o CSS (`.stable-text` em layout.css) o desenha invisível na mesma célula. Trocar de idioma não muda a largura,
 * e o DOM só tem o texto do idioma atual (nome acessível e buscas por texto ficam como estão).
 */
export function StableText({ k }) {
  const { lang } = useI18n()
  const other = LANGS.find((code) => code !== lang)
  return (
    <span className="stable-text" data-alt={pick(strings[k], other)}>
      {pick(strings[k], lang)}
    </span>
  )
}
