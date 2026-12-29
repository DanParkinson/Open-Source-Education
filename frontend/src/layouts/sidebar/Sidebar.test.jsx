// testing imports
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen } from "../../test-utils"
import userEvent from "@testing-library/user-event"
import { MemoryRouter } from "react-router"

// component imports
import Sidebar from "./Sidebar"

/**
 * Sidebar tests
 * ----
 * Basics
 * - accessibility: the sidebar is a navigation area named "Main"
 * ----
 * Open and closed
 * - opens and closes with the menu button
 * - saves open/closed when it changes
 * - starts the way it was saved
 * ----
 * Dark mode
 * - Dark mode switches the app to dark, then the button offers Light mode
 * - Light mode switches back to light
 * ----
 * On a phone
 * - starts closed even if open was saved
 * - does not save open/closed
 */

// Draw the sidebar inside a router (its items are links)
function renderSidebar() {
    render(
        <MemoryRouter>
            <Sidebar />
        </MemoryRouter>
    )
}

describe("Sidebar", () => {
    // Start every test with nothing saved
    beforeEach(() => {
        localStorage.clear()
    })

    it("accessibility: the sidebar is a navigation area named \"Main\"", () => {
        renderSidebar()

        expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument()
    })

    it("opens and closes with the menu button", async () => {
        const user = userEvent.setup()
        renderSidebar()

        // starts open: logo showing
        expect(screen.getByAltText("Open-Source Education")).toBeInTheDocument()

        await user.click(screen.getByRole("button", { name: "Close sidebar" }))
        expect(screen.queryByAltText("Open-Source Education")).not.toBeInTheDocument()

        await user.click(screen.getByRole("button", { name: "Open sidebar" }))
        expect(screen.getByAltText("Open-Source Education")).toBeInTheDocument()
    })

    it("saves open/closed when it changes", async () => {
        const user = userEvent.setup()
        renderSidebar()

        await user.click(screen.getByRole("button", { name: "Close sidebar" }))

        expect(localStorage.getItem("sidebarOpen")).toBe("false")
    })

    it("starts the way it was saved", () => {
        localStorage.setItem("sidebarOpen", "false")
        renderSidebar()

        expect(screen.getByRole("button", { name: "Open sidebar" })).toBeInTheDocument()
    })

    describe("dark mode", () => {
        it("actions, accessibility: Dark mode switches the app to dark, then the button offers Light mode", async () => {
            // set up
            const user = userEvent.setup()
            renderSidebar()
            const button = screen.getByRole("button", { name: "Dark mode" })

            // do something
            await user.click(button)

            // check: the page is dark, and the same button now offers the opposite
            expect(document.documentElement).toHaveClass("dark")
            expect(button).toHaveAccessibleName("Light mode")
        })

        it("actions: Light mode switches back to light", async () => {
            // set up
            const user = userEvent.setup()
            renderSidebar()

            // do something
            await user.click(screen.getByRole("button", { name: "Dark mode" }))
            await user.click(screen.getByRole("button", { name: "Light mode" }))

            // check
            expect(document.documentElement).toHaveClass("light")
            expect(screen.getByRole("button", { name: "Dark mode" })).toBeInTheDocument()
        })
    })

    describe("on a phone", () => {
        // Pretend every media query matches, so useMediaQuery says "phone"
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

        it("starts closed even if open was saved", () => {
            localStorage.setItem("sidebarOpen", "true")
            renderSidebar()

            expect(screen.getByRole("button", { name: "Open sidebar" })).toBeInTheDocument()
        })

        it("does not save open/closed", async () => {
            const user = userEvent.setup()
            renderSidebar()

            await user.click(screen.getByRole("button", { name: "Open sidebar" }))

            expect(localStorage.getItem("sidebarOpen")).toBeNull()
        })
    })
})
