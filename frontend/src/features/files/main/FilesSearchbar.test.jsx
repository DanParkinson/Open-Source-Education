// testing imports
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen } from "../../../test-utils"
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
 * - actions: typing shows in the search box
 * - keyboard: Tab reaches the search box
 * ----
 * On a phone
 * - phone: shows only the icon, not the word "Search"
 * - phone, accessibility: the search box is still named "Search files"
 */

describe("FilesSearchbar", () => {
    it("renders: shows the search icon, the \"Search\" label and the search box", () => {
        render(<FilesSearchbar />)

        expect(screen.getByTestId("SearchIcon")).toBeInTheDocument()
        expect(screen.getByText("Search")).toBeInTheDocument()
        expect(screen.getByRole("searchbox")).toBeInTheDocument()
    })

    it("renders: the placeholder hints what to type", () => {
        render(<FilesSearchbar />)

        expect(screen.getByRole("searchbox")).toHaveAttribute("placeholder", "File or folder name")
    })

    it("accessibility: the search box is named \"Search files\"", () => {
        render(<FilesSearchbar />)

        expect(screen.getByRole("searchbox")).toHaveAccessibleName("Search files")
    })

    it("accessibility: the search box sits in a search landmark", () => {
        render(<FilesSearchbar />)

        expect(screen.getByRole("search")).toContainElement(screen.getByRole("searchbox"))
    })

    it("actions: typing shows in the search box", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesSearchbar />)

        // do something
        await user.type(screen.getByRole("searchbox"), "maths")

        // check
        expect(screen.getByRole("searchbox")).toHaveValue("maths")
    })

    it("keyboard: Tab reaches the search box", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesSearchbar />)

        // do something
        await user.tab()

        // check
        expect(screen.getByRole("searchbox", { name: "Search files" })).toHaveFocus()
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

        it("phone: shows only the icon, not the word \"Search\"", () => {
            render(<FilesSearchbar />)

            expect(screen.getByTestId("SearchIcon")).toBeInTheDocument()
            expect(screen.queryByText("Search")).not.toBeInTheDocument()
        })

        it("phone, accessibility: the search box is still named \"Search files\"", () => {
            render(<FilesSearchbar />)

            expect(screen.getByRole("searchbox")).toHaveAccessibleName("Search files")
        })
    })
})
