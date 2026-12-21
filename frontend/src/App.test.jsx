import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import App from "./App"

/**
 * Routing tests (pages are mocked: only checks address → page component)
 * - each address loads its page component: /, /profile, /settings
 * - an unknown address loads NotFoundPage
 */

// Swap each real page for a stand-in that only shows its component name
vi.mock("./pages/HomePage", () => ({
    default: () => <div>HomePage</div>,
}))
vi.mock("./pages/ProfilePage", () => ({
    default: () => <div>ProfilePage</div>,
}))
vi.mock("./pages/SettingsPage", () => ({
    default: () => <div>SettingsPage</div>,
}))
vi.mock("./pages/NotFoundPage", () => ({
    default: () => <div>NotFoundPage</div>,
}))
vi.mock("./pages/FilesPage", () => ({
    default: () => <div>FilesPage</div>,
}))

describe("Routing", () => {
    // Each address loads the right page component: [address, component]
    it.each([
        ["/", "HomePage"],
        ["/profile", "ProfilePage"],
        ["/settings", "SettingsPage"],
        ["/files", "FilesPage"],
        ["/banana", "NotFoundPage"],
    ])("%s loads %s", (path, page) => {
        render(
            <MemoryRouter initialEntries={[path]}>
                <App />
            </MemoryRouter>
        )

        expect(screen.getByText(page)).toBeInTheDocument()
    })
})
