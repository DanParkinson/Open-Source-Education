import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import FilesPage from "./FilesPage"
import { INFO_SIDEBAR_TABS } from "../components/common/infoSidebar/InfoSidebarTabs"

/**
 * FilesPage tests
 * - shows the Files page header
 * - shows the info sidebar with the file tabs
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
})
