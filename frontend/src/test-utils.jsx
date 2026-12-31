/* eslint-disable react-refresh/only-export-components */
/**
 * Testing Library, with our own render that wraps components in the app's theme.
 *
 * Using it:
 *     - Import from here, not "@testing-library/react": import { render, screen } from ".../test-utils".
 *     - Components with links still need <MemoryRouter> around them.
 * Helpers:
 *     - render: draws a component inside the app's theme.
 *     - pretendPhone: makes useIsPhone say "phone". Call it at the top of a describe, not inside a test.
 *
 */
import { render } from "@testing-library/react"
import { ThemeProvider } from "@mui/material/styles"
import { beforeEach, afterEach, vi } from "vitest"
import theme from "./theme"

// Wraps every rendered component in the app's theme, like main.jsx does
function Providers({ children }) {
    return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

function renderWithTheme(ui, options) {
    return render(ui, { wrapper: Providers, ...options })
}

// Every test in the describe that calls this runs on a pretend phone
function pretendPhone() {
    // Pretend every media query matches, so useIsPhone says "phone"
    beforeEach(() => {
        vi.stubGlobal("matchMedia", (query) => ({
            matches: true,
            media: query,
            addEventListener: () => { },
            removeEventListener: () => { },
            addListener: () => { },
            removeListener: () => { },
        }))
    })

    // Put the real matchMedia back
    afterEach(() => {
        vi.unstubAllGlobals()
    })
}

// Re-export everything from Testing Library, but swap in our render
export * from "@testing-library/react"
export { renderWithTheme as render, pretendPhone }
