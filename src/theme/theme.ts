import { createTheme } from '@mui/material/styles'
import type { PaletteOptions } from '@mui/material/styles'

export const themeOptions = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'catppuccin-latte', label: 'Catppuccin Latte' },
  { value: 'catppuccin-frappe', label: 'Catppuccin Frappé' },
  { value: 'catppuccin-macchiato', label: 'Catppuccin Macchiato' },
  { value: 'catppuccin-mocha', label: 'Catppuccin Mocha' },
] as const

export type ThemeName = (typeof themeOptions)[number]['value']

const sharedTheme = {
  cssVariables: true,
  typography: {
    fontFamily: '"Manrope", sans-serif',
    button: { fontWeight: 650, textTransform: 'none' },
  },
  shape: { borderRadius: 7 },
} as const

function createAppTheme(palette: PaletteOptions) {
  return createTheme({ ...sharedTheme, palette })
}

export const themes: Record<ThemeName, ReturnType<typeof createTheme>> = {
  light: createAppTheme({
    mode: 'light',
    primary: { main: '#2C7C78', dark: '#236C68', light: '#4F9B96' },
    secondary: { main: '#173247' },
    background: { default: '#EDF2F4', paper: '#FAFCFC' },
    text: { primary: '#173247', secondary: '#607484' },
    divider: '#DCE5E8',
    success: { main: '#286A5B', light: '#E5F1ED' },
    warning: { main: '#8A6340', light: '#F4EEE5' },
  }),
  dark: createAppTheme({
    mode: 'dark',
    primary: { main: '#74D7CE', dark: '#42B8AF', light: '#A7EAE3' },
    secondary: { main: '#B4C3CB' },
    background: { default: '#111A20', paper: '#1A2830' },
    text: { primary: '#E7EEF1', secondary: '#AABAC2' },
    divider: '#30424C',
    success: { main: '#75D6A7', light: '#203E34' },
    warning: { main: '#F0C486', light: '#3B3022' },
  }),
  'catppuccin-latte': createAppTheme({
    mode: 'light',
    primary: { main: '#179299', dark: '#12767B', light: '#39A5AA' },
    secondary: { main: '#575268' },
    background: { default: '#EFF1F5', paper: '#E6E9EF' },
    text: { primary: '#4C4F69', secondary: '#6C6F85' },
    divider: '#CCD0DA',
    success: { main: '#40A02B', light: '#E6F3E1' },
    warning: { main: '#DF8E1D', light: '#FBF0DB' },
  }),
  'catppuccin-frappe': createAppTheme({
    mode: 'dark',
    primary: { main: '#8CAAEE', dark: '#7190D4', light: '#B2C5F3' },
    secondary: { main: '#CAA9E8' },
    background: { default: '#292C3C', paper: '#303446' },
    text: { primary: '#C6D0F5', secondary: '#A5ADCE' },
    divider: '#51576D',
    success: { main: '#A6D189', light: '#3A4B3A' },
    warning: { main: '#EF9F76', light: '#4B3B31' },
  }),
  'catppuccin-macchiato': createAppTheme({
    mode: 'dark',
    primary: { main: '#8AADF4', dark: '#6D91D8', light: '#B3C7F7' },
    secondary: { main: '#C6A0F6' },
    background: { default: '#1E2030', paper: '#24273A' },
    text: { primary: '#CAD3F5', secondary: '#A5ADCB' },
    divider: '#363A4F',
    success: { main: '#A6DA95', light: '#34433C' },
    warning: { main: '#F5A97F', light: '#493A31' },
  }),
  'catppuccin-mocha': createAppTheme({
    mode: 'dark',
    primary: { main: '#89B4FA', dark: '#6B95D6', light: '#B4D0FC' },
    secondary: { main: '#CBA6F7' },
    background: { default: '#181825', paper: '#1E1E2E' },
    text: { primary: '#CDD6F4', secondary: '#A6ADC8' },
    divider: '#313244',
    success: { main: '#A6E3A1', light: '#26392E' },
    warning: { main: '#F9E2AF', light: '#3F3526' },
  }),
}

export function isThemeName(value: string | null): value is ThemeName {
  return themeOptions.some((option) => option.value === value)
}
