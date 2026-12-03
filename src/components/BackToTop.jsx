import { useEffect, useState } from 'react'
import { useI18n } from '../i18n/context.js'

/** Botão "↑" que aparece depois de rolar uma tela. `inert`: um estudo de caso está aberto como modal por cima. */
export function BackToTop({ inert = false }) {
  const { t } = useI18n()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null
  return (
    <button
      type="button"
      className="back-to-top"
      inert={inert}
      aria-hidden={inert ? 'true' : undefined}
      aria-label={t('backToTop')}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  )
}
