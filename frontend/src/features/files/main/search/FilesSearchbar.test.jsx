// testing imports
import { describe, it, expect, vi } from "vitest"
import { pretendPhone, render, screen } from "../../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesSearchbar from "./FilesSearchbar"

/**
 * FilesSearchbar tests
 * ----
 * Basics
 * - renders: shows the search icon, the "Search" label and the search box
 * - renders: the placeholder hints what to type
 * ----
 * Accessibility
 * - accessibility: the search box is named "Search files"
 * - accessibility: the search box sits in a search landmark
 * ----
 * Typing
 * - states: shows the text it's given
 * - actions: typing sends the new text to onChange
 * - keyboard: Tab reaches the search box
 * ----
 * On a phone
 * - phone: shows only the icon, not the word "Search"
 * - phone, accessibility: the search box is still named "Search files"
 */

// Starts empty; pass props to change that: renderSearchbar({ value: "maths" })
function renderSearchbar(props) {
    const onChange = vi.fn()
    render(<FilesSearchbar value="" onChange={onChange} {...props} />)

    // Returned so a test can check what it was called with
    return { onChange }
}

describe("FilesSearchbar", () => {
    it("renders: shows the search icon, the \"Search\" label and the search box", () => {
        renderSearchbar()

        expect(screen.getByTestId("SearchIcon")).toBeInTheDocument()
        expect(screen.getByText("Search")).toBeInTheDocument()
        expect(screen.getByRole("searchbox")).toBeInTheDocument()
    })

    it("renders: the placeholder hints what to type", () => {
        renderSearchbar()

        expect(screen.getByRole("searchbox")).toHaveAttribute("placeholder", "File or folder name")
    })

    it("accessibility: the search box is named \"Search files\"", () => {
        renderSearchbar()

        expect(screen.getByRole("searchbox")).toHaveAccessibleName("Search files")
    })

    it("accessibility: the search box sits in a search landmark", () => {
        renderSearchbar()

        expect(screen.getByRole("search")).toContainElement(screen.getByRole("searchbox"))
    })

    it("states: shows the text it's given", () => {
        renderSearchbar({ value: "maths" })

        expect(screen.getByRole("searchbox")).toHaveValue("maths")
    })

    it("actions: typing sends the new text to onChange", async () => {
        // set up
        const user = userEvent.setup()
        const { onChange } = renderSearchbar()

        // do something
        await user.type(screen.getByRole("searchbox"), "m")

        // check
        expect(onChange).toHaveBeenCalledWith("m")
    })

    it("keyboard: Tab reaches the search box", async () => {
        // set up
        const user = userEvent.setup()
        renderSearchbar()

        // do something
        await user.tab()

        // check
        expect(screen.getByRole("searchbox", { name: "Search files" })).toHaveFocus()
    })

    describe("on a phone", () => {
        pretendPhone()

        it("phone: shows only the icon, not the word \"Search\"", () => {
            renderSearchbar()

            expect(screen.getByTestId("SearchIcon")).toBeInTheDocument()
            expect(screen.queryByText("Search")).not.toBeInTheDocument()
        })

        it("phone, accessibility: the search box is still named \"Search files\"", () => {
            renderSearchbar()

            expect(screen.getByRole("searchbox")).toHaveAccessibleName("Search files")
        })
    })
})
