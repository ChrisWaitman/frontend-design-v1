import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useTheme } from '@mui/material/styles'
import { describe, expect, it } from 'vitest'
import { AppProviders } from './AppProviders'
import { useThemePreference } from './themePreference'

function ThemeProbe() {
  const { themeName, setThemeName } = useThemePreference()
  const theme = useTheme()

  return (
    <div>
      <p aria-label="Selected theme">{themeName}</p>
      <p aria-label="Theme mode">{theme.palette.mode}</p>
      <button onClick={() => setThemeName('catppuccin-frappe')} type="button">
        Select Frappé
      </button>
    </div>
  )
}

describe('app providers', () => {
  it('defaults to Light and persists the selected palette', async () => {
    window.localStorage.clear()
    const user = userEvent.setup()
    const { unmount } = render(
      <AppProviders>
        <ThemeProbe />
      </AppProviders>,
    )

    expect(screen.getByLabelText('Selected theme')).toHaveTextContent('light')
    expect(screen.getByLabelText('Theme mode')).toHaveTextContent('light')

    await user.click(screen.getByRole('button', { name: 'Select Frappé' }))

    expect(screen.getByLabelText('Selected theme')).toHaveTextContent(
      'catppuccin-frappe',
    )
    expect(screen.getByLabelText('Theme mode')).toHaveTextContent('dark')
    expect(window.localStorage.getItem('harbor-supply-theme')).toBe(
      'catppuccin-frappe',
    )

    unmount()
    render(
      <AppProviders>
        <ThemeProbe />
      </AppProviders>,
    )

    expect(screen.getByLabelText('Selected theme')).toHaveTextContent(
      'catppuccin-frappe',
    )
  })

  it('falls back to Light for an unknown stored theme', () => {
    window.localStorage.setItem('harbor-supply-theme', 'unknown')

    render(
      <AppProviders>
        <ThemeProbe />
      </AppProviders>,
    )

    expect(screen.getByLabelText('Selected theme')).toHaveTextContent('light')
  })
})
