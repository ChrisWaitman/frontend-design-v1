import { createTheme } from '@mui/material/styles'

export const theme = createTheme({
  cssVariables: true,
  palette: {
    primary: { main: '#2C7C78', dark: '#236C68', light: '#4F9B96' },
    secondary: { main: '#173247' },
    background: { default: '#EDF2F4', paper: '#FAFCFC' },
    text: { primary: '#173247', secondary: '#607484' },
    divider: '#DCE5E8',
    success: { main: '#286A5B', light: '#E5F1ED' },
    warning: { main: '#8A6340', light: '#F4EEE5' },
  },
  typography: {
    fontFamily: '"Manrope", sans-serif',
    button: { fontWeight: 650, textTransform: 'none' },
  },
  shape: { borderRadius: 7 },
})
