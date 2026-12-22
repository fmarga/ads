import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material'

const theme = createTheme({
  cssVariables: true,
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#aa3bff' },
        background: { default: '#fff' },
        text: { primary: '#08060d', secondary: '#6b6375' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#c084fc' },
        background: { default: '#16171d' },
        text: { primary: '#f3f4f6', secondary: '#9ca3af' },
      },
    },
  },
  typography: {
    fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif", 
  },
  shape: { borderRadius: 6 },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
