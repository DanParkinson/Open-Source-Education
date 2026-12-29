/**
 * Entry point: starts the React app inside the page's <div id="root"> (index.html).
 *
 * Wraps the app (outside in):
 *     - StrictMode: development checks (runs effects twice on purpose to catch bugs).
 *     - ThemeProvider + CssBaseline: the theme (theme.js) and a clean CSS base for every page.
 *     - BrowserRouter: page switching without reloading (routes are in App.jsx).
 *
 * Fonts:
 *     - Roboto, weights 300, 400, 500, 700.
 */
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ThemeProvider } from '@mui/material/styles'
import { BrowserRouter } from 'react-router'
import CssBaseline from '@mui/material/CssBaseline'
import '@fontsource/roboto/300.css'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import theme from './theme'
import App from './App.jsx'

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
