// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen, within } from "../../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesFilterPanel from "./FilesFilterPanel"

// sample data
import { SAMPLE_FILTER_SECTIONS } from "../../../../sampleData/FilterSections"


/**
 * FilesFilterPanel tests
 * ----------------------
 * screen readers
 * - accessibility: the panel is an area named by its heading
 * - accessibility: when closed, the panel is still named "Filters"
 * ----------------------
 * sections
 * - renders: shows a section for each item in sections
 * - states: when closed, no sections or checkboxes show
 * - renders: shows an Add filters button
 * - accessibility: the sections are in a scroll area named "Filter options"
 * ----------------------
 * chosen filters
 * - states: each section ticks its own values from selectedFilters
 * - actions: ticking an option sends its section's id and the new values
 */

// One section and its first option to tick
const SECTION = SAMPLE_FILTER_SECTIONS[0]
const OPTION = SECTION.options[0]

// Draw the panel: open, nothing applied, fake functions.
// Pass props to change any of them, e.g. renderPanel({ open: false })
function renderPanel(props) {
    const onClear = vi.fn()
    const onToggle = vi.fn()
    const onFiltersChange = vi.fn()

    render(
        <FilesFilterPanel
            open={true}
            appliedCount={0}
            onClear={onClear}
            onToggle={onToggle}
            sections={SAMPLE_FILTER_SECTIONS}
            selectedFilters={{}}
            onFiltersChange={onFiltersChange}
            {...props}
        />
    )

    return { onClear, onToggle, onFiltersChange }
}

describe("FilesFilterPanel", () => {
    // screen readers
    it("accessibility: the panel is an area named by its heading", () => {
        renderPanel()

        expect(screen.getByRole("region", { name: "Filters" })).toBeInTheDocument()
    })

    it("accessibility: when closed, the panel is still named \"Filters\"", () => {
        renderPanel({ open: false })

        expect(screen.getByRole("region", { name: "Filters" })).toBeInTheDocument()
    })

    // sections
    it("renders: shows a section for each item in sections", () => {
        renderPanel()

        for (const section of SAMPLE_FILTER_SECTIONS) {
            expect(screen.getByRole("heading", { name: section.label, level: 3 })).toBeInTheDocument()
        }
    })

    it("states: when closed, no sections or checkboxes show", () => {
        renderPanel({ open: false })
        expect(screen.queryByRole("button", { name: "Add filters" })).not.toBeInTheDocument()

        expect(screen.queryAllByRole("heading", { level: 3 })).toHaveLength(0)
        expect(screen.queryAllByRole("checkbox")).toHaveLength(0)
    })

    it("renders: shows an Add filters button", () => {
        renderPanel()

        expect(screen.getByRole("button", { name: "Add filters" })).toBeInTheDocument()
    })
    it("accessibility: the sections are in a scroll area named \"Filter options\"", () => {
        renderPanel()

        const scrollArea = screen.getByRole("region", { name: "Filter options" })
        for (const section of SAMPLE_FILTER_SECTIONS) {
            expect(within(scrollArea).getByRole("heading", { name: section.label, level: 3 })).toBeInTheDocument()
        }
    })

    // chosen filters
    it("states: each section ticks its own values from selectedFilters", () => {
        renderPanel({ selectedFilters: { [SECTION.id]: [OPTION.value] } })

        expect(screen.getByRole("checkbox", { name: OPTION.label })).toBeChecked()
    })

    it("actions: ticking an option sends its section's id and the new values", async () => {
        // set up
        const user = userEvent.setup()
        const { onFiltersChange } = renderPanel()

        // do something
        await user.click(screen.getByRole("checkbox", { name: OPTION.label }))

        // check
        expect(onFiltersChange).toHaveBeenCalledWith(SECTION.id, [OPTION.value])
    })
})
