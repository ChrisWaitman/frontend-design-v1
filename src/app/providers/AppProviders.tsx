import { CssBaseline, ThemeProvider } from '@mui/material'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { isThemeName, themes, type ThemeName } from '../../theme/theme'
import { ThemePreferenceContext } from './themePreference'

interface AppProvidersProps {
  children: ReactNode
}

const themePreferenceStorageKey = 'harbor-supply-theme'

export function AppProviders({ children }: AppProvidersProps) {
  const [themeName, setCurrentThemeName] = useState(readThemePreference)

  function setThemeName(nextThemeName: ThemeName) {
    window.localStorage.setItem(themePreferenceStorageKey, nextThemeName)
    setCurrentThemeName(nextThemeName)
  }

  return (
    <ThemePreferenceContext.Provider value={{ themeName, setThemeName }}>
      <ThemeProvider theme={themes[themeName]}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemePreferenceContext.Provider>
  )
}

function readThemePreference(): ThemeName {
  const savedTheme = window.localStorage.getItem(themePreferenceStorageKey)
  return isThemeName(savedTheme) ? savedTheme : 'light'
}
