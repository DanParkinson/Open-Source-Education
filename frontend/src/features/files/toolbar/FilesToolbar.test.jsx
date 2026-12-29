// testing imports
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen, within } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesToolbar from "./FilesToolbar"

/**
 * FilesToolbar tests
 * ----
 * Basics
 * - renders: shows the view tabs, the file path and the New button
 * ----
 * Views
 * - states: the view is passed down to the tabs and the path
 * - actions: choosing a view sends it to onViewChange
 * ----
 * Quick filters button
 * - states: no Quick filters button while the quick filters are open
 * - states: the Quick filters button shows while they're closed
 * - actions: the Quick filters button calls onShowQuickFilters
 * - accessibility: the Quick filters button says the section is closed
 * ----
 * New button
 * - states: New is disabled until it does something
 * ----
 * Keyboard
 * - keyboard: Tab goes from the tabs to Quick filters, and skips the disabled New
 * ----
 * On a phone
 * - phone: New and Quick filters are icon buttons with names
 * - phone, states: the New icon button is disabled until it does something
 * - phone, actions: the Quick filters icon button calls onShowQuickFilters
 * - phone, accessibility: the Quick filters icon button says the section is closed
 */

// Draw the toolbar: All files view, quick filters open, fake functions.
// Pass props to change any of them, e.g. renderToolbar({ quickFiltersOpen: false })
function renderToolbar(props) {
    const onViewChange = vi.fn()
    const onShowQuickFilters = vi.fn()

    render(
        <FilesToolbar
            view="all"
            onViewChange={onViewChange}
            quickFiltersOpen={true}
            onShowQuickFilters={onShowQuickFilters}
            quickFilterActive={false}
            {...props}
        />
    )

    return { onViewChange, onShowQuickFilters }
}

describe("FilesToolbar", () => {
    it("renders: shows the view tabs, the file path and the New button", () => {
        renderToolbar()

        expect(screen.getByRole("tablist", { name: "File views" })).toBeInTheDocument()
        expect(screen.getByRole("navigation", { name: "File path" })).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument()
    })

    it("states: the view is passed down to the tabs and the path", () => {
        renderToolbar({ view: "trash" })

        expect(screen.getByRole("tab", { name: "Trash" })).toHaveAttribute("aria-selected", "true")
        const path = screen.getByRole("navigation", { name: "File path" })
        expect(within(path).getByText("Trash")).toBeInTheDocument()
    })

    it("actions: choosing a view sends it to onViewChange", async () => {
        // set up
        const user = userEvent.setup()
        const { onViewChange } = renderToolbar()

        // do something
        await user.click(screen.getByRole("tab", { name: "Trash" }))

        // check
        expect(onViewChange).toHaveBeenCalledWith("trash")
    })

    it("states: no Quick filters button while the quick filters are open", () => {
        renderToolbar()

        expect(screen.queryByRole("button", { name: "Quick filters" })).not.toBeInTheDocument()
    })

    it("states: the Quick filters button shows while they're closed", () => {
        renderToolbar({ quickFiltersOpen: false })

        expect(screen.getByRole("button", { name: "Quick filters" })).toBeInTheDocument()
    })

    it("accessibility: the Quick filters button says the section is closed", () => {
        // set up: the section is closed
        renderToolbar({ quickFiltersOpen: false })

        // check
        expect(screen.getByRole("button", { name: "Quick filters" })).toHaveAttribute("aria-expanded", "false")
    })

    it("actions: the Quick filters button calls onShowQuickFilters", async () => {
        // set up
        const user = userEvent.setup()
        const { onShowQuickFilters } = renderToolbar({ quickFiltersOpen: false })

        // do something
        await user.click(screen.getByRole("button", { name: "Quick filters" }))

        // check
        expect(onShowQuickFilters).toHaveBeenCalled()
    })

    it("states: New is disabled until it does something", () => {
        renderToolbar()

        expect(screen.getByRole("button", { name: "New" })).toBeDisabled()
    })

    it("keyboard: Tab goes from the tabs to Quick filters, and skips the disabled New", async () => {
        // set up
        const user = userEvent.setup()
        renderToolbar({ quickFiltersOpen: false })

        // do something + check, one Tab at a time
        await user.tab()
        expect(screen.getByRole("tab", { name: "All files" })).toHaveFocus()
        await user.tab()
        expect(screen.getByRole("button", { name: "Quick filters" })).toHaveFocus()
        await user.tab()
        expect(screen.getByRole("button", { name: "New" })).not.toHaveFocus()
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

        it("phone: New and Quick filters are icon buttons with names", () => {
            renderToolbar({ quickFiltersOpen: false })

            const newButton = screen.getByRole("button", { name: "New" })
            const filtersButton = screen.getByRole("button", { name: "Quick filters" })
            expect(within(newButton).getByTestId("AddIcon")).toBeInTheDocument()
            expect(within(filtersButton).getByTestId("FilterListIcon")).toBeInTheDocument()
            // no visible words on phones
            expect(screen.queryByText("New")).not.toBeInTheDocument()
            expect(screen.queryByText("Quick filters")).not.toBeInTheDocument()
        })

        it("phone, states: the New icon button is disabled until it does something", () => {
            renderToolbar()

            expect(screen.getByRole("button", { name: "New" })).toBeDisabled()
        })

        it("phone, actions: the Quick filters icon button calls onShowQuickFilters", async () => {
            // set up
            const user = userEvent.setup()
            const { onShowQuickFilters } = renderToolbar({ quickFiltersOpen: false })

            // do something
            await user.click(screen.getByRole("button", { name: "Quick filters" }))

            // check
            expect(onShowQuickFilters).toHaveBeenCalled()
        })

        it("phone, accessibility: the Quick filters icon button says the section is closed", () => {
            // set up: the section is closed
            renderToolbar({ quickFiltersOpen: false })

            // check
            expect(screen.getByRole("button", { name: "Quick filters" })).toHaveAttribute("aria-expanded", "false")
        })
    })
})
