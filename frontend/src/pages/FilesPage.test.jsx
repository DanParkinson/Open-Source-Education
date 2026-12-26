// testing imports
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen, within, waitFor } from "../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesPage from "./FilesPage"
import { INFO_SIDEBAR_TABS } from "../components/common/infoSidebar/InfoSidebarTabs"

/**
 * FilesPage tests
 * - renders: shows the Files page header
 * - accessibility: the page has one main heading, "Files"
 * - renders: shows the info sidebar with the file tabs
 * - page: switching view updates the file path
 * - page: Hide hides the quick filters and shows the toolbar's Quick filters button
 * - page: the Quick filters button shows them again and goes away
 * - page: choosing a quick filter checks its card
 * - page: clicking the chosen card again clears it
 * - phone, page: quick filters start hidden, with the Quick filters button showing
 */

describe("FilesPage", () => {
    it("renders: shows the Files page header", () => {
        render(<FilesPage />)

        expect(screen.getByRole("heading", { name: "Files" })).toBeInTheDocument()
    })

    it("accessibility: the page has one main heading, \"Files\"", () => {
        render(<FilesPage />)

        const mainHeadings = screen.getAllByRole("heading", { level: 1 })
        expect(mainHeadings).toHaveLength(1)
        expect(mainHeadings[0]).toHaveTextContent("Files")
    })

    it("renders: shows the info sidebar with the file tabs", () => {
        render(<FilesPage />)

        expect(screen.getByRole("complementary")).toBeInTheDocument()
        for (const tab of INFO_SIDEBAR_TABS.file) {
            expect(screen.getByRole("button", { name: tab.label })).toBeInTheDocument()
        }
    })

    it("page: switching view updates the file path", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByRole("tab", { name: "Trash" }))

        // check
        const path = screen.getByRole("navigation", { name: "File path" })
        expect(within(path).getByText("Trash")).toBeInTheDocument()
    })

    it("page: Hide hides the quick filters and shows the toolbar's Quick filters button", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // check: the button shows straight away, the section once it has slid shut
        expect(screen.getByRole("button", { name: "Quick filters" })).toBeInTheDocument()
        await waitFor(() => {
            expect(screen.getByText("Recent")).not.toBeVisible()
        })
    })

    it("page: the Quick filters button shows them again and goes away", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // do something
        await user.click(screen.getByRole("button", { name: "Quick filters" }))

        // check
        expect(screen.getByText("Recent")).toBeVisible()
        expect(screen.queryByRole("button", { name: "Quick filters" })).not.toBeInTheDocument()
    })

    it("page: choosing a quick filter checks its card", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByText("Files you've starred"))

        // check
        expect(screen.getByRole("radio", { name: "Starred" })).toBeChecked()
    })

    it("page: clicking the chosen card again clears it", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        await user.click(screen.getByText("Files you've starred"))

        // do something
        await user.click(screen.getByText("Files you've starred"))

        // check
        expect(screen.getByRole("radio", { name: "Starred" })).not.toBeChecked()
    })

    describe("on a phone", () => {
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

        it("phone, page: quick filters start hidden, with the Quick filters button showing", () => {
            render(<FilesPage />)

            expect(screen.getByText("Recent")).not.toBeVisible()
            expect(screen.getByRole("button", { name: "Quick filters" })).toBeInTheDocument()
        })
    })
})
