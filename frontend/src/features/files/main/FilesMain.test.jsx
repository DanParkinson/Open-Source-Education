// testing imports
import { describe, it, expect, vi } from "vitest"
import { pretendPhone, render, screen, within } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesMain from "./FilesMain"

// sample data
import { SAMPLE_FILTER_SECTIONS } from "../../../sampleData/FilterSections"



/**
 * FilesMain tests
 * ----------------------
 * basics
 * - renders: shows the quick filters and the search box
 * - renders: shows the filter panel
 * ----------------------
 * quick filters
 * - states: when quick filters are closed, they're hidden and the search box still shows
 * - states: the chosen filter is passed down to the quick filters
 * - actions: choosing a filter sends its id to onQuickFilterChange
 * - actions: Hide calls onHideQuickFilters
 * ----------------------
 * filter panel
 * - states: the filter panel collapses and expands
 * - phone: the filter panel starts collapsed
 * - states: the chosen filters are passed down to the panel
 * - actions: ticking a filter sends its section's id and the new values to onFiltersChange
 * ----------------------
 * search
 * - states, accessibility: says "No matches" only when no file fits the search
 */

// One section and its first option to tick
const SECTION = SAMPLE_FILTER_SECTIONS[0]
const OPTION = SECTION.options[0]

// Draw the main area: quick filters open, nothing chosen, fake functions.
// Pass props to change any of them, e.g. renderMain({ quickFilter: "recent" })

function renderMain(props) {
    const onHideQuickFilters = vi.fn()
    const onQuickFilterChange = vi.fn()
    const onFiltersChange = vi.fn()

    const { unmount } = render(
        <FilesMain
            quickFiltersOpen={true}
            onHideQuickFilters={onHideQuickFilters}
            quickFilter={null}
            onQuickFilterChange={onQuickFilterChange}
            selectedFilters={{}}
            onFiltersChange={onFiltersChange}
            searchText=""
            onSearchChange={vi.fn()}

            {...props}
        />
    )

    return { onHideQuickFilters, onQuickFilterChange, onFiltersChange, unmount }
}

describe("FilesMain", () => {
    it("renders: shows the quick filters and the search box", () => {
        renderMain()

        expect(screen.getByRole("radiogroup", { name: "Quick filters" })).toBeInTheDocument()
        expect(screen.getByRole("searchbox", { name: "Search files" })).toBeInTheDocument()
    })

    it("renders: shows the filter panel", () => {
        renderMain()

        expect(screen.getByRole("region", { name: "Filters" })).toBeInTheDocument()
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

    it("states: the filter panel collapses and expands", async () => {
        // set up
        const user = userEvent.setup()
        renderMain()

        // collapse
        await user.click(screen.getByRole("button", { name: "Collapse filters" }))
        expect(screen.getByRole("button", { name: "Expand filters" })).toBeInTheDocument()

        // expand again
        await user.click(screen.getByRole("button", { name: "Expand filters" }))
        expect(screen.getByRole("button", { name: "Collapse filters" })).toBeInTheDocument()
    })

    it("states: the chosen filters are passed down to the panel", () => {
        renderMain({ selectedFilters: { [SECTION.id]: [OPTION.value] } })

        expect(screen.getByRole("checkbox", { name: OPTION.label })).toBeChecked()
    })

    it("actions: ticking a filter sends its section's id and the new values to onFiltersChange", async () => {
        // set up
        const user = userEvent.setup()
        const { onFiltersChange } = renderMain()

        // do something
        await user.click(screen.getByRole("checkbox", { name: OPTION.label }))

        // check
        expect(onFiltersChange).toHaveBeenCalledWith(SECTION.id, [OPTION.value])
    })

    it("renders, accessibility: the files table is in its own named scroll area", () => {
        renderMain()

        const scrollArea = screen.getByRole("region", { name: "Files list" })
        expect(within(scrollArea).getByRole("table", { name: "Files" })).toBeInTheDocument()
    })

    it("states, accessibility: says \"No matches\" only when no file fits the search", () => {
        const { unmount } = renderMain()
        expect(screen.getByRole("status")).toBeEmptyDOMElement()
        unmount()

        renderMain({ searchText: "zzzz" })
        expect(screen.getByRole("status")).toHaveTextContent("No matches")
    })

    describe("on a phone", () => {
        pretendPhone()

        it("phone: the filter panel starts collapsed", () => {
            renderMain()

            expect(screen.getByRole("button", { name: "Expand filters" })).toBeInTheDocument()
        })

    })
})
