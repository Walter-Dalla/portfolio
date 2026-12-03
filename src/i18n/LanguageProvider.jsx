import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { pickAnchor, restoreAnchor } from './anchor.js'
import { LANG_KEY, LANGS, LanguageContext, pick } from './context.js'
import { detectLang } from './detect.js'
import { strings } from './strings.js'
import { writeStored } from '../storage.js'

export { LANG_KEY }

// A escolha salva ou, sem ela, o idioma do navegador (português ou inglês).
function initialLang() {
  return detectLang()
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
  }, [lang])

  // A troca de idioma mantém na tela o bloco que a pessoa lia: guardado antes da troca, reposto depois dela,
  // antes da pintura.
  const langRef = useRef(lang)
  const anchorRef = useRef(null)
  useLayoutEffect(() => {
    langRef.current = lang
    restoreAnchor(anchorRef.current)
    anchorRef.current = null
  }, [lang])

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return
    writeStored(LANG_KEY, next)
    if (next === langRef.current) return
    anchorRef.current = pickAnchor()
    setLangState(next)
  }, [])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: (key) => pick(strings[key], lang) ?? key,
      l: (content) => pick(content, lang),
    }),
    [lang, setLang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
