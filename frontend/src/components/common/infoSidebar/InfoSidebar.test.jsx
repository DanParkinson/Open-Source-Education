// testing imports
import { describe, it, expect } from "vitest"
import { render, screen } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import InfoSidebar from "./InfoSidebar"
import { INFO_SIDEBAR_TABS } from "./InfoSidebarTabs"

/**
 * InfoSidebar tests
 * ----
 * Basics
 * - renders: shows a tab button for each tab of its type
 * - accessibility: the sidebar is a complementary area named "Details"
 * ----
 * Tabs
 * - states: starts closed, with no tab pressed
 * - actions, accessibility: clicking a tab opens it, with its name as the panel heading
 * - actions: clicking another tab switches to it
 * - actions: clicking the open tab again closes the sidebar
 * - actions: Close panel closes the sidebar
 * - states: the panel is switched off (inert) while closed
 */

// Two of the file tabs, read from the presets
const [FIRST_TAB, SECOND_TAB] = INFO_SIDEBAR_TABS.file

describe("InfoSidebar", () => {
    it("renders: shows a tab button for each tab of its type", () => {
        render(<InfoSidebar type="file" />)

        for (const tab of INFO_SIDEBAR_TABS.file) {
            expect(screen.getByRole("button", { name: tab.label })).toBeInTheDocument()
        }
    })

    it("accessibility: the sidebar is a complementary area named \"Details\"", () => {
        render(<InfoSidebar type="file" />)

        expect(screen.getByRole("complementary", { name: "Details" })).toBeInTheDocument()
    })

    it("states: starts closed, with no tab pressed", () => {
        render(<InfoSidebar type="file" />)

        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("actions, accessibility: clicking a tab opens it, with its name as the panel heading", async () => {
        // set up
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        // do something
        await user.click(screen.getByRole("button", { name: SECOND_TAB.label }))

        // check
        expect(screen.getByRole("button", { name: SECOND_TAB.label })).toHaveAttribute("aria-pressed", "true")
        expect(screen.getByRole("heading", { level: 2, name: SECOND_TAB.label })).toBeInTheDocument()
    })

    it("actions: clicking another tab switches to it", async () => {
        // set up
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        // do something
        await user.click(screen.getByRole("button", { name: FIRST_TAB.label }))
        await user.click(screen.getByRole("button", { name: SECOND_TAB.label }))

        // check
        expect(screen.getByRole("button", { name: SECOND_TAB.label })).toHaveAttribute("aria-pressed", "true")
        expect(screen.getByRole("button", { name: FIRST_TAB.label })).toHaveAttribute("aria-pressed", "false")
    })

    it("actions: clicking the open tab again closes the sidebar", async () => {
        // set up
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        // do something
        await user.click(screen.getByRole("button", { name: FIRST_TAB.label }))
        await user.click(screen.getByRole("button", { name: FIRST_TAB.label }))

        // check
        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("actions: Close panel closes the sidebar", async () => {
        // set up
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        // do something
        await user.click(screen.getByRole("button", { name: FIRST_TAB.label }))
        await user.click(screen.getByRole("button", { name: "Close panel" }))

        // check
        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("states: the panel is switched off (inert) while closed", async () => {
        // set up
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)
        const closeButton = screen.getByRole("button", { name: "Close panel", hidden: true })

        // check: switched off while closed
        expect(closeButton.closest("[inert]")).not.toBeNull()

        // do something
        await user.click(screen.getByRole("button", { name: FIRST_TAB.label }))

        // check: switched on once a tab is open
        expect(closeButton.closest("[inert]")).toBeNull()
    })
})
