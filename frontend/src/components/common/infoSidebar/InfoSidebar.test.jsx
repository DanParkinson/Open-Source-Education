import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import InfoSidebar from "./InfoSidebar"
import { INFO_SIDEBAR_TABS } from "./InfoSidebarTabs"

/**
 * InfoSidebar tests
 * - shows a tab button for each tab of its type
 * - starts closed, with no tab pressed
 * - opens a tab when its button is clicked
 * - switches tab when another button is clicked
 * - closes when the active tab is clicked again
 * - closes with the panel's close button
 * - panel is switched off (inert) while closed
 */

describe("InfoSidebar", () => {
    it("shows a tab button for each tab of its type", () => {
        render(<InfoSidebar type="file" />)

        INFO_SIDEBAR_TABS.file.forEach((tab) => {
            expect(screen.getByRole("button", { name: tab.label })).toBeInTheDocument()
        })
    })

    it("starts closed, with no tab pressed", () => {
        render(<InfoSidebar type="file" />)

        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("opens a tab when its button is clicked", async () => {
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        await user.click(screen.getByRole("button", { name: "Tags" }))

        expect(screen.getByRole("button", { name: "Tags" })).toHaveAttribute("aria-pressed", "true")
        expect(screen.getByText("tags")).toBeInTheDocument()
    })

    it("switches tab when another button is clicked", async () => {
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        await user.click(screen.getByRole("button", { name: "Tags" }))
        await user.click(screen.getByRole("button", { name: "Lock" }))

        expect(screen.getByRole("button", { name: "Lock" })).toHaveAttribute("aria-pressed", "true")
        expect(screen.getByRole("button", { name: "Tags" })).toHaveAttribute("aria-pressed", "false")
    })

    it("closes when the active tab is clicked again", async () => {
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        await user.click(screen.getByRole("button", { name: "Tags" }))
        await user.click(screen.getByRole("button", { name: "Tags" }))

        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("closes with the panel's close button", async () => {
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)

        await user.click(screen.getByRole("button", { name: "Tags" }))
        await user.click(screen.getByRole("button", { name: "Close panel" }))

        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("panel is switched off (inert) while closed", async () => {
        const user = userEvent.setup()
        render(<InfoSidebar type="file" />)
        const closeButton = screen.getByRole("button", { name: "Close panel", hidden: true })

        expect(closeButton.closest("[inert]")).not.toBeNull()

        await user.click(screen.getByRole("button", { name: "Tags" }))

        expect(closeButton.closest("[inert]")).toBeNull()
    })
})
