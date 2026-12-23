/* eslint-disable react-refresh/only-export-components */
import { render } from "@testing-library/react"
import { ThemeProvider } from "@mui/material/styles"
import theme from "./theme"

// Wraps every rendered component in the app's theme, like main.jsx does
function Providers({ children }) {
    return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

function renderWithTheme(ui, options) {
    return render(ui, { wrapper: Providers, ...options })
}

// Re-export everything from Testing Library, but swap in our render
export * from "@testing-library/react"
export { renderWithTheme as render }
