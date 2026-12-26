// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesMain from "./FilesMain"

/**
 * FilesMain tests
 * - renders: shows the quick filters and the search box
 * - states: when quick filters are closed, they're hidden and the search box still shows
 * - states: the chosen filter is passed down to the quick filters
 * - actions: choosing a filter sends its id to onQuickFilterChange
 * - actions: Hide calls onHideQuickFilters
 */

// Draw the main area: quick filters open, nothing chosen, fake functions.
// Pass props to change any of them, e.g. renderMain({ quickFilter: "recent" })
function renderMain(props) {
    const onHideQuickFilters = vi.fn()
    const onQuickFilterChange = vi.fn()

    render(
        <FilesMain
            quickFiltersOpen={true}
            onHideQuickFilters={onHideQuickFilters}
            quickFilter={null}
            onQuickFilterChange={onQuickFilterChange}
            {...props}
        />
    )

    return { onHideQuickFilters, onQuickFilterChange }
}

describe("FilesMain", () => {
    it("renders: shows the quick filters and the search box", () => {
        renderMain()

        expect(screen.getByRole("radiogroup", { name: "Quick filters" })).toBeInTheDocument()
        expect(screen.getByRole("searchbox", { name: "Search files" })).toBeInTheDocument()
    })

    it("states: when quick filters are closed, they're hidden and the search box still shows", () => {
        renderMain({ quickFiltersOpen: false })

        expect(screen.getByText("Quick filters")).not.toBeVisible()
        expect(screen.getByRole("searchbox", { name: "Search files" })).toBeVisible()
    })

    it("states: the chosen filter is passed down to the quick filters", () => {
        renderMain({ quickFilter: "starred" })

        expect(screen.getByRole("radio", { name: "Starred" })).toBeChecked()
    })

    it("actions: choosing a filter sends its id to onQuickFilterChange", async () => {
        // set up
        const user = userEvent.setup()
        const { onQuickFilterChange } = renderMain()

        // do something
        await user.click(screen.getByRole("radio", { name: "Recent" }))

        // check
        expect(onQuickFilterChange).toHaveBeenCalledWith("recent")
    })

    it("actions: Hide calls onHideQuickFilters", async () => {
        // set up
        const user = userEvent.setup()
        const { onHideQuickFilters } = renderMain()

        // do something
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // check
        expect(onHideQuickFilters).toHaveBeenCalled()
    })
})
