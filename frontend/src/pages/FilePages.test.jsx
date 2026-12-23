import { describe, it, expect } from "vitest"
import { render, screen, within } from "../test-utils"
import FilesPage from "./FilesPage"
import userEvent from "@testing-library/user-event"
import { INFO_SIDEBAR_TABS } from "../components/common/infoSidebar/InfoSidebarTabs"

/**
 * FilesPage tests
 * - shows the Files page header
 * - shows the info sidebar with the file tabs
 * - Switching views updates the file path
 */

describe("FilesPage", () => {
    it("shows the Files page header", () => {
        render(<FilesPage />)

        expect(screen.getByRole("heading", { name: "Files" })).toBeInTheDocument()
    })

    it("shows the info sidebar with the file tabs", () => {
        render(<FilesPage />)

        expect(screen.getByRole("complementary")).toBeInTheDocument()
        INFO_SIDEBAR_TABS.file.forEach((tab) => {
            expect(screen.getByRole("button", { name: tab.label })).toBeInTheDocument()
        })
    })
    it("switching view updates the file path", async () => {
        const user = userEvent.setup()
        render(<FilesPage />)

        await user.click(screen.getByRole("tab", { name: "Trash" }))

        const path = screen.getByRole("navigation", { name: "File path" })
        expect(within(path).getByText("Trash")).toBeInTheDocument()
    })
})
