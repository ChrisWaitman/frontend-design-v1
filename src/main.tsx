import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import { createTheme } from '@mui/material/styles'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/manrope/400.css'
import '@fontsource/manrope/500.css'
import '@fontsource/manrope/600.css'
import '@fontsource/manrope/700.css'
import '@fontsource/ibm-plex-mono/500.css'
import './index.css'
import App from './App'

const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('The application root element is missing.')
}

const theme = createTheme({
  palette: {
    primary: { main: '#2C7C78' },
    secondary: { main: '#173247' },
    background: { default: '#EDF2F4', paper: '#FAFCFC' },
    text: { primary: '#173247', secondary: '#607484' },
  },
  typography: {
    fontFamily: '"Manrope", sans-serif',
    button: { fontWeight: 650, textTransform: 'none' },
  },
  shape: { borderRadius: 7 },
})

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
