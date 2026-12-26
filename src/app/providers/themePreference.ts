import { createContext, useContext } from 'react'
import type { ThemeName } from '../../theme/theme'

interface ThemePreferenceContextValue {
  themeName: ThemeName
  setThemeName: (themeName: ThemeName) => void
}

export const ThemePreferenceContext =
  createContext<ThemePreferenceContextValue | null>(null)

export function useThemePreference() {
  const context = useContext(ThemePreferenceContext)
  if (!context) {
    throw new Error(
      'useThemePreference must be used inside the AppProviders component.',
    )
  }
  return context
}
