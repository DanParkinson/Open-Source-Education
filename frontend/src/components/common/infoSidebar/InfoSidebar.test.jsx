// testing imports
import { describe, it, expect, vi } from "vitest"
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
 * - renders: shows the file's name at the top of the panel
 * - renders, accessibility: the tab's content is in its own named scroll area
 * ----
 * Tabs
 * - states: with no tab open, none is pressed
 * - states, accessibility: the open tab is pressed, and its name is the panel heading
 * - actions: clicking a closed tab sends its id to onTabChange
 * - actions: clicking the open tab sends null
 * - actions: Close panel sends null
 * - states: the panel is switched off (inert) only while closed
 */

// The file type's only tab so far
const [INFO_TAB] = INFO_SIDEBAR_TABS.file

// Starts closed; open a tab with renderSidebar({ activeTab: INFO_TAB.id })
function renderSidebar(props) {
    const onTabChange = vi.fn()
    const { unmount } = render(
        <InfoSidebar type="file" activeTab={null} onTabChange={onTabChange} {...props} />
    )

    return { onTabChange, unmount }
}

describe("InfoSidebar", () => {
    it("renders: shows a tab button for each tab of its type", () => {
        renderSidebar()

        for (const tab of INFO_SIDEBAR_TABS.file) {
            expect(screen.getByRole("button", { name: tab.label })).toBeInTheDocument()
        }
    })

    it("accessibility: the sidebar is a complementary area named \"Details\"", () => {
        renderSidebar()

        expect(screen.getByRole("complementary", { name: "Details" })).toBeInTheDocument()
    })

    it("renders: shows the file's name at the top of the panel", () => {
        renderSidebar({ activeTab: INFO_TAB.id, fileName: "Cells" })

        expect(screen.getByText("Cells")).toBeInTheDocument()
    })

    it("renders, accessibility: the tab's content is in its own named scroll area", () => {
        renderSidebar({ activeTab: INFO_TAB.id, children: "Some details" })

        expect(screen.getByRole("region", { name: "Sidebar content" })).toHaveTextContent("Some details")
    })

    it("states: with no tab open, none is pressed", () => {
        renderSidebar()

        expect(screen.queryByRole("button", { pressed: true })).not.toBeInTheDocument()
    })

    it("states, accessibility: the open tab is pressed, and its name is the panel heading", () => {
        renderSidebar({ activeTab: INFO_TAB.id })

        expect(screen.getByRole("button", { name: INFO_TAB.label })).toHaveAttribute("aria-pressed", "true")
        expect(screen.getByRole("heading", { level: 2, name: INFO_TAB.label })).toBeInTheDocument()
    })

    it("actions: clicking a closed tab sends its id to onTabChange", async () => {
        const user = userEvent.setup()
        const { onTabChange } = renderSidebar()

        await user.click(screen.getByRole("button", { name: INFO_TAB.label }))

        expect(onTabChange).toHaveBeenCalledWith(INFO_TAB.id)
    })

    it("actions: clicking the open tab sends null", async () => {
        const user = userEvent.setup()
        const { onTabChange } = renderSidebar({ activeTab: INFO_TAB.id })

        await user.click(screen.getByRole("button", { name: INFO_TAB.label }))

        expect(onTabChange).toHaveBeenCalledWith(null)
    })

    it("actions: Close panel sends null", async () => {
        const user = userEvent.setup()
        const { onTabChange } = renderSidebar({ activeTab: INFO_TAB.id })

        await user.click(screen.getByRole("button", { name: "Close panel" }))

        expect(onTabChange).toHaveBeenCalledWith(null)
    })

    it("states: the panel is switched off (inert) only while closed", () => {
        // closed
        const { unmount } = renderSidebar()
        const closedButton = screen.getByRole("button", { name: "Close panel", hidden: true })
        expect(closedButton.closest("[inert]")).not.toBeNull()
        unmount()

        // open
        renderSidebar({ activeTab: INFO_TAB.id })
        expect(screen.getByRole("button", { name: "Close panel" }).closest("[inert]")).toBeNull()
    })
})
