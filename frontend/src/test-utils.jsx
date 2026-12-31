/* eslint-disable react-refresh/only-export-components */
/**
 * Testing Library, with our own render that wraps components in the app's theme.
 *
 * Using it:
 *     - Import from here, not "@testing-library/react": import { render, screen } from ".../test-utils".
 *     - Components with links still need <MemoryRouter> around them.
 * Helpers:
 *     - render: draws a component inside the app's theme.
 *
 */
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
