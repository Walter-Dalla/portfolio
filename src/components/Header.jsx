import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { useI18n } from '../i18n/context.js'
import { StableText } from '../i18n/StableText.jsx'
import { useTheme } from '../theme/context.js'
import { MenuIcon, MoonIcon, SunIcon, XIcon } from './Icons.jsx'
import { NAV_ITEMS } from './nav.js'
import { SECTIONS, sectionHref } from './sections.js'
import { useActiveSection } from './useActiveSection.js'
import { scrollToTop } from './useScrollRestoration.js'

// Todas as seções são observadas, inclusive as sem item no menu (Conquistas): enquanto uma delas está na
// tela nenhum item fica marcado, e o Início só volta no topo da página. Constantes de módulo: as listas
// não mudam entre renders, então o observador só é refeito quando a rota muda.
const SECTION_IDS = SECTIONS.map((s) => s.id)
const MENU_SECTION_IDS = new Set(SECTIONS.filter((s) => s.menu).map((s) => s.id))

// `inert`: um estudo de caso está aberto como modal por cima; o cabeçalho sai do Tab e da árvore de acessibilidade.
export function Header({ inert = false }) {
  const { t, lang, setLang } = useI18n()
  const { theme, toggleTheme } = useTheme()
  const { pathname } = useLocation()
  // O item da seção que está na tela fica marcado; no topo da página única, o Início; numa seção sem item,
  // nenhum. Fora de / (404, página de projeto) nenhum. O `pathname` faz o cabeçalho, que não remonta,
  // observar a página nova.
  const activeSection = useActiveSection(SECTION_IDS, pathname, { clearOnLeave: true })
  let currentTo = null
  if (pathname === '/') {
    if (!activeSection) currentTo = '/'
    else if (MENU_SECTION_IDS.has(activeSection)) currentTo = sectionHref(activeSection)
  }
  // No celular a navegação fica num menu; no desktop ela está sempre visível (CSS).
  // O menu guarda a rota em que foi aberto: trocar de página fecha sem precisar de efeito. Os itens levam a
  // âncoras da mesma página (o caminho não muda), então o clique num item também fecha.
  const [openAt, setOpenAt] = useState(null)
  const menuOpen = openAt === pathname
  const toggleMenu = () => setOpenAt(menuOpen ? null : pathname)

  useEffect(() => {
    if (!menuOpen) return undefined
    function onKey(e) {
      if (e.key === 'Escape') setOpenAt(null)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header
      className={`site-header${menuOpen ? ' site-header--open' : ''}`}
      inert={inert}
      aria-hidden={inert ? 'true' : undefined}
    >
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" onClick={scrollToTop}>
          {t('siteName')}
        </Link>
        <div className="site-header__tools">
          <nav id="site-nav" aria-label={t('navLabel')} className="site-nav">
            {NAV_ITEMS.map((item) => {
              // aria-current "true" e não "page": os itens são partes da mesma página, como no índice do currículo.
              const current = item.to === currentTo
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={current ? 'site-nav__link active' : 'site-nav__link'}
                  aria-current={current ? 'true' : undefined}
                  onClick={() => {
                    setOpenAt(null)
                    if (item.to === '/') scrollToTop()
                  }}
                >
                  <StableText k={item.key} />
                </Link>
              )
            })}
          </nav>
          <div className="site-header__toggles">
            <div role="group" aria-label={t('langLabel')} className="lang-toggle">
              {['pt', 'en'].map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  className="lang-toggle__btn"
                  onClick={() => setLang(code)}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="theme-toggle"
              aria-label={t('themeToggle')}
              onClick={toggleTheme}
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <button
              type="button"
              className="menu-toggle"
              aria-label={menuOpen ? t('menuClose') : t('menuOpen')}
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              onClick={toggleMenu}
            >
              {menuOpen ? <XIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
