import { readStored } from '../storage.js'

export const THEME_KEY = 'wd-theme'
const DEFAULT_THEME = 'dark'

/** Tema salvo; sem escolha, segue a preferência do sistema (escuro se não houver). */
export function initialTheme() {
  const stored = readStored(THEME_KEY)
  if (stored === 'light' || stored === 'dark') return stored
  if (typeof window === 'undefined') return DEFAULT_THEME
  return window.matchMedia?.('(prefers-color-scheme: light)')?.matches ? 'light' : DEFAULT_THEME
}
