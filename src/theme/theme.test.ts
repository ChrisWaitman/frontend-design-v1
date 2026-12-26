import { describe, expect, it } from 'vitest'
import { themeOptions, themes } from './theme'

describe('available themes', () => {
  it('exposes Light, Dark, and all Catppuccin flavors', () => {
    expect(themeOptions.map(({ value }) => value)).toEqual([
      'light',
      'dark',
      'catppuccin-latte',
      'catppuccin-frappe',
      'catppuccin-macchiato',
      'catppuccin-mocha',
    ])
    expect(themes.light.palette.mode).toBe('light')
    expect(themes['catppuccin-latte'].palette.mode).toBe('light')
    expect(themes.dark.palette.mode).toBe('dark')
    expect(themes['catppuccin-frappe'].palette.mode).toBe('dark')
    expect(themes['catppuccin-macchiato'].palette.mode).toBe('dark')
    expect(themes['catppuccin-mocha'].palette.mode).toBe('dark')
  })
})
