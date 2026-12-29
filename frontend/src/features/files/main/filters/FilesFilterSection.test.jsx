// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "../../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesFilterSection from "./FilesFilterSection"

// sample data
import { SAMPLE_FILTER_SECTIONS } from "../../../../sampleData/FilterSections"
import { VISIBLE_OPTIONS } from "./FilesFilterConstants"

/**
 * FilesFilterSection tests
 * ----------------------
 * basics
 * - renders: shows the section's name as a heading
 * - renders: shows a checkbox for each option, named by its label
 * ----------------------
 * screen readers
 * - accessibility: the checkboxes are a group named by the section's name
 * ----------------------
 * show more / show less
 * - states: a long section shows only the first few options, with Show more
 * - actions: Show more shows every option, and Show less goes back
 * - states: a short section has no Show more button
 * ----------------------
 * chosen filters
 * - states: options in selected are ticked, the rest aren't
 * - actions: ticking an option sends selected plus its value
 * - actions: unticking an option sends selected without its value
 * - bug: a ticked option is still ticked after Show more
 * ----------------------
 * search
 * - renders: a long section has a search button named after the section
 * - states: a short section has no search button
 * - actions: the search button opens the search box, with the cursor in it
 * - actions: typing shows only matching options, ignoring capitals, and hides Show more
 * - states: shows "No matches" when nothing matches
 * - actions: closing the search box clears the search
 * ----------------------
 * clear section
 * - states: no Clear button when nothing in the section is ticked
 * - actions: Clear sends an empty list
 */

// One sample section to draw: Exam board
const SECTION = SAMPLE_FILTER_SECTIONS[0]
// A section with more options than fit, and one with few enough to all show
const LONG_SECTION = SAMPLE_FILTER_SECTIONS.find((section) => section.options.length > VISIBLE_OPTIONS)
const SHORT_SECTION = SAMPLE_FILTER_SECTIONS.find((section) => section.options.length <= VISIBLE_OPTIONS)

describe("FilesFilterSection", () => {
    // basics
    it("renders: shows the section's name as a heading", () => {
        render(<FilesFilterSection section={SECTION} />)

        expect(screen.getByRole("heading", { name: SECTION.label, level: 3 })).toBeInTheDocument()
    })

    it("renders: shows a checkbox for each option, named by its label", () => {
        render(<FilesFilterSection section={SHORT_SECTION} />)

        for (const option of SHORT_SECTION.options) {
            expect(screen.getByRole("checkbox", { name: option.label })).toBeInTheDocument()
        }
    })

    // screen readers
    it("accessibility: the checkboxes are a group named by the section's name", () => {
        render(<FilesFilterSection section={SECTION} />)

        expect(screen.getByRole("group")).toHaveAccessibleName(SECTION.label)
    })

    // show more / show less
    it("states: a long section shows only the first few options, with Show more", () => {
        render(<FilesFilterSection section={LONG_SECTION} />)

        for (const option of LONG_SECTION.options.slice(0, VISIBLE_OPTIONS)) {
            expect(screen.getByRole("checkbox", { name: option.label })).toBeInTheDocument()
        }
        for (const option of LONG_SECTION.options.slice(VISIBLE_OPTIONS)) {
            expect(screen.queryByRole("checkbox", { name: option.label })).not.toBeInTheDocument()
        }
        expect(screen.getByRole("button", { name: "Show more" })).toHaveAttribute("aria-expanded", "false")
    })

    it("actions: Show more shows every option, and Show less goes back", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesFilterSection section={LONG_SECTION} />)
        const lastOption = LONG_SECTION.options.at(-1)

        // show more
        await user.click(screen.getByRole("button", { name: "Show more" }))
        expect(screen.getByRole("checkbox", { name: lastOption.label })).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "Show less" })).toHaveAttribute("aria-expanded", "true")

        // show less
        await user.click(screen.getByRole("button", { name: "Show less" }))
        expect(screen.queryByRole("checkbox", { name: lastOption.label })).not.toBeInTheDocument()
    })

    it("states: a short section has no Show more button", () => {
        render(<FilesFilterSection section={SHORT_SECTION} />)

        expect(screen.queryByRole("button", { name: "Show more" })).not.toBeInTheDocument()
    })

    // chosen filters
    it("states: options in selected are ticked, the rest aren't", () => {
        const [first, second] = SHORT_SECTION.options
        render(<FilesFilterSection section={SHORT_SECTION} selected={[first.value]} onChange={vi.fn()} />)

        expect(screen.getByRole("checkbox", { name: first.label })).toBeChecked()
        expect(screen.getByRole("checkbox", { name: second.label })).not.toBeChecked()
    })

    it("actions: ticking an option sends selected plus its value", async () => {
        // set up
        const user = userEvent.setup()
        const onChange = vi.fn()
        const [first, second] = SHORT_SECTION.options
        render(<FilesFilterSection section={SHORT_SECTION} selected={[first.value]} onChange={onChange} />)

        // do something
        await user.click(screen.getByRole("checkbox", { name: second.label }))

        // check
        expect(onChange).toHaveBeenCalledWith([first.value, second.value])
    })

    it("actions: unticking an option sends selected without its value", async () => {
        // set up
        const user = userEvent.setup()
        const onChange = vi.fn()
        const [first, second] = SHORT_SECTION.options
        render(<FilesFilterSection section={SHORT_SECTION} selected={[first.value, second.value]} onChange={onChange} />)

        // do something
        await user.click(screen.getByRole("checkbox", { name: first.label }))

        // check
        expect(onChange).toHaveBeenCalledWith([second.value])
    })

    it("bug: a ticked option is still ticked after Show more", async () => {
        // set up: the last option is ticked, but hidden until Show more
        const user = userEvent.setup()
        const lastOption = LONG_SECTION.options.at(-1)
        render(<FilesFilterSection section={LONG_SECTION} selected={[lastOption.value]} onChange={vi.fn()} />)

        // do something
        await user.click(screen.getByRole("button", { name: "Show more" }))

        // check
        expect(screen.getByRole("checkbox", { name: lastOption.label })).toBeChecked()
    })

    // search
    it("renders: a long section has a search button named after the section", () => {
        render(<FilesFilterSection section={LONG_SECTION} />)

        expect(screen.getByRole("button", { name: `Search ${LONG_SECTION.label}` })).toHaveAttribute("aria-expanded", "false")
    })

    it("states: a short section has no search button", () => {
        render(<FilesFilterSection section={SHORT_SECTION} />)

        expect(screen.queryByRole("button", { name: `Search ${SHORT_SECTION.label}` })).not.toBeInTheDocument()
    })

    it("actions: typing shows only matching options, ignoring capitals, and hides Show more", async () => {
        // set up: search for the last option, which is hidden until Show more
        const user = userEvent.setup()
        render(<FilesFilterSection section={LONG_SECTION} />)
        await user.click(screen.getByRole("button", { name: `Search ${LONG_SECTION.label}` }))
        const [firstOption] = LONG_SECTION.options
        const lastOption = LONG_SECTION.options.at(-1)

        // do something: type it in lower case
        await user.type(screen.getByRole("searchbox"), lastOption.label.toLowerCase())

        // check
        expect(screen.getByRole("checkbox", { name: lastOption.label })).toBeInTheDocument()
        expect(screen.queryByRole("checkbox", { name: firstOption.label })).not.toBeInTheDocument()
        expect(screen.queryByRole("button", { name: "Show more" })).not.toBeInTheDocument()
    })

    it("states: shows \"No matches\" when nothing matches", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesFilterSection section={LONG_SECTION} />)
        await user.click(screen.getByRole("button", { name: `Search ${LONG_SECTION.label}` }))

        // do something
        await user.type(screen.getByRole("searchbox"), "zzzz")

        // check
        expect(screen.getByText("No matches")).toBeInTheDocument()
        expect(screen.queryAllByRole("checkbox")).toHaveLength(0)
    })
    it("actions: the search button opens the search box, with the cursor in it", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesFilterSection section={LONG_SECTION} />)

        // do something
        await user.click(screen.getByRole("button", { name: `Search ${LONG_SECTION.label}` }))

        // check
        expect(screen.getByRole("searchbox", { name: `Search ${LONG_SECTION.label}` })).toHaveFocus()
        expect(screen.getByRole("button", { name: `Search ${LONG_SECTION.label}` })).toHaveAttribute("aria-expanded", "true")
    })
    it("actions: closing the search box clears the search", async () => {
        // set up: open the box and type a search
        const user = userEvent.setup()
        render(<FilesFilterSection section={LONG_SECTION} />)
        const searchButton = screen.getByRole("button", { name: `Search ${LONG_SECTION.label}` })
        await user.click(searchButton)
        await user.type(screen.getByRole("searchbox"), "zzzz")

        // do something: close it
        await user.click(searchButton)

        // check: the box is gone and the options are back
        expect(screen.queryByRole("searchbox")).not.toBeInTheDocument()
        expect(screen.getByRole("checkbox", { name: LONG_SECTION.options[0].label })).toBeInTheDocument()
    })
    // clear section
    it("states: no Clear button when nothing in the section is ticked", () => {
        render(<FilesFilterSection section={SHORT_SECTION} selected={[]} onChange={vi.fn()} />)

        expect(screen.queryByRole("button", { name: `Clear ${SHORT_SECTION.label}` })).not.toBeInTheDocument()
    })

    it("actions: Clear sends an empty list", async () => {
        // set up: one option ticked
        const user = userEvent.setup()
        const onChange = vi.fn()
        render(<FilesFilterSection section={SHORT_SECTION} selected={[SHORT_SECTION.options[0].value]} onChange={onChange} />)

        // do something
        await user.click(screen.getByRole("button", { name: `Clear ${SHORT_SECTION.label}` }))

        // check
        expect(onChange).toHaveBeenCalledWith([])
    })
})
