// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "../../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesQuickFilters from "./FilesQuickFilters"

/**
 * FilesQuickFilters tests
 * ----
 * Basics
 * - renders: shows the title, the Hide button and the three filters
 * ----
 * Accessibility
 * - accessibility: the radio group is named "Quick filters"
 * - accessibility: the section is named by its "Quick filters" heading
 * - accessibility: Hide controls the quick filters section
 *  * - accessibility: Hide says the section is open
 * ----
 * Choosing a filter
 * - states: no filter is chosen when selected is null
 * - states: the selected filter's radio is checked
 * - actions: clicking a card sends its id to onSelect
 * - actions: clicking the chosen card again sends null to onSelect
 * - keyboard: Tab reaches the first filter and the arrow keys choose the next one
 * ----
 * Hiding
 * - states: when closed, the section is hidden
 * - actions: Hide calls onHide
 */

// Draw the quick filters: open, nothing chosen, fake functions.
// Pass props to change any of them, e.g. renderQuickFilters({ selected: "recent" })
function renderQuickFilters(props) {
    const onHide = vi.fn()
    const onSelect = vi.fn()

    render(
        <FilesQuickFilters
            open={true}
            onHide={onHide}
            selected={null}
            onSelect={onSelect}
            {...props}
        />
    )

    return { onHide, onSelect }
}

describe("FilesQuickFilters", () => {
    it("renders: shows the title, the Hide button and the three filters", () => {
        renderQuickFilters()

        expect(screen.getByText("Quick filters")).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "Hide" })).toBeInTheDocument()
        expect(screen.getByRole("radio", { name: "Recent" })).toBeInTheDocument()
        expect(screen.getByRole("radio", { name: "Starred" })).toBeInTheDocument()
        expect(screen.getByRole("radio", { name: "Lesson plans" })).toBeInTheDocument()
    })

    it("accessibility: the radio group is named \"Quick filters\"", () => {
        renderQuickFilters()

        expect(screen.getByRole("radiogroup")).toHaveAccessibleName("Quick filters")
    })

    it("accessibility: the section is named by its \"Quick filters\" heading", () => {
        renderQuickFilters()

        expect(screen.getByRole("heading", { level: 2, name: "Quick filters" })).toBeInTheDocument()
        expect(screen.getByRole("region", { name: "Quick filters" })).toContainElement(screen.getByRole("radiogroup"))
    })

    it("accessibility: Hide controls the quick filters section", () => {
        // set up
        renderQuickFilters()
        const hide = screen.getByRole("button", { name: "Hide" })

        // do something: follow Hide's aria-controls to the element it names
        const section = document.getElementById(hide.getAttribute("aria-controls"))

        // check: it exists, and it's the section holding the filters
        expect(section).toBeInTheDocument()
        expect(section).toContainElement(screen.getByRole("radiogroup"))
    })

    it("accessibility: Hide says the section is open", () => {
        // set up: the section is open
        renderQuickFilters()

        // check
        expect(screen.getByRole("button", { name: "Hide" })).toHaveAttribute("aria-expanded", "true")
    })

    it("states: no filter is chosen when selected is null", () => {
        renderQuickFilters()

        for (const radio of screen.getAllByRole("radio")) {
            expect(radio).not.toBeChecked()
        }
    })

    it("states: the selected filter's radio is checked", () => {
        renderQuickFilters({ selected: "starred" })

        expect(screen.getByRole("radio", { name: "Starred" })).toBeChecked()
        expect(screen.getByRole("radio", { name: "Recent" })).not.toBeChecked()
    })

    it("states: when closed, the section is hidden", () => {
        renderQuickFilters({ open: false })

        expect(screen.getByText("Quick filters")).not.toBeVisible()
        expect(screen.getByText("Recent")).not.toBeVisible()
    })

    it("actions: clicking a card sends its id to onSelect", async () => {
        // set up
        const user = userEvent.setup()
        const { onSelect } = renderQuickFilters()

        // do something
        await user.click(screen.getByText("Your lesson plan documents"))

        // check
        expect(onSelect).toHaveBeenCalledWith("lessons")
    })

    it("actions: clicking the chosen card again sends null to onSelect", async () => {
        // set up
        const user = userEvent.setup()
        const { onSelect } = renderQuickFilters({ selected: "recent" })

        // do something
        await user.click(screen.getByText("Files changed in the last 7 days"))

        // check
        expect(onSelect).toHaveBeenCalledWith(null)
    })

    it("actions: Hide calls onHide", async () => {
        // set up
        const user = userEvent.setup()
        const { onHide } = renderQuickFilters()

        // do something
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // check
        expect(onHide).toHaveBeenCalled()
    })

    it("keyboard: Tab reaches the first filter and the arrow keys choose the next one", async () => {
        // set up
        const user = userEvent.setup()
        const { onSelect } = renderQuickFilters()

        // do something: Tab past Hide, onto the first radio, then arrow
        await user.tab()
        await user.tab()
        expect(screen.getByRole("radio", { name: "Recent" })).toHaveFocus()
        await user.keyboard("{ArrowRight}")

        // check
        expect(onSelect).toHaveBeenCalledWith("starred")
    })
})
