// testing imports
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesViewSwitcher from "./FilesViewSwitcher"
import { FILE_VIEWS } from "../FilesViews"

/**
 * FilesViewSwitcher tests
 * - renders: shows a tab for each view
 * - accessibility: the tab list is named "File views"
 * - states: the given view's tab is selected
 * - actions: clicking a tab sends its view to onChange
 * - keyboard: arrow keys move between tabs and Enter chooses one
 * - phone: shows a dropdown instead of tabs
 * - phone, accessibility: the dropdown is named "File views"
 * - phone, states: the dropdown shows the given view
 * - phone, actions: picking a view sends it to onChange
 * - phone, keyboard: arrow keys open the menu and Enter picks a view
 */

// Draw the switcher: All files view, fake onChange.
// Pass props to change any of them, e.g. renderSwitcher({ view: "trash" })
function renderSwitcher(props) {
    const onChange = vi.fn()

    render(<FilesViewSwitcher view="all" onChange={onChange} {...props} />)

    return { onChange }
}

describe("FilesViewSwitcher", () => {
    it("renders: shows a tab for each view", () => {
        renderSwitcher()

        for (const option of FILE_VIEWS) {
            expect(screen.getByRole("tab", { name: option.label })).toBeInTheDocument()
        }
    })

    it("accessibility: the tab list is named \"File views\"", () => {
        renderSwitcher()

        expect(screen.getByRole("tablist")).toHaveAccessibleName("File views")
    })

    it("states: the given view's tab is selected", () => {
        renderSwitcher({ view: "trash" })

        expect(screen.getByRole("tab", { name: "Trash" })).toHaveAttribute("aria-selected", "true")
        expect(screen.getByRole("tab", { name: "All files" })).toHaveAttribute("aria-selected", "false")
    })

    it("actions: clicking a tab sends its view to onChange", async () => {
        // set up
        const user = userEvent.setup()
        const { onChange } = renderSwitcher()

        // do something
        await user.click(screen.getByRole("tab", { name: "Your projects" }))

        // check
        expect(onChange).toHaveBeenCalledWith("projects")
    })

    it("keyboard: arrow keys move between tabs and Enter chooses one", async () => {
        // set up
        const user = userEvent.setup()
        const { onChange } = renderSwitcher()

        // do something: Tab onto the selected tab, arrow to the next, Enter
        await user.tab()
        expect(screen.getByRole("tab", { name: "All files" })).toHaveFocus()
        await user.keyboard("{ArrowRight}")
        expect(screen.getByRole("tab", { name: "Your projects" })).toHaveFocus()
        await user.keyboard("{Enter}")

        // check
        expect(onChange).toHaveBeenCalledWith("projects")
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

        it("phone: shows a dropdown instead of tabs", () => {
            renderSwitcher()

            expect(screen.getByRole("combobox")).toBeInTheDocument()
            expect(screen.queryByRole("tablist")).not.toBeInTheDocument()
        })

        it("phone, accessibility: the dropdown is named \"File views\"", () => {
            renderSwitcher()

            expect(screen.getByRole("combobox")).toHaveAccessibleName("File views")
        })

        it("phone, states: the dropdown shows the given view", () => {
            renderSwitcher({ view: "trash" })

            expect(screen.getByRole("combobox", { name: "File views" })).toHaveTextContent("Trash")
        })

        it("phone, actions: picking a view sends it to onChange", async () => {
            // set up
            const user = userEvent.setup()
            const { onChange } = renderSwitcher()

            // do something: open the menu, click an option
            await user.click(screen.getByRole("combobox", { name: "File views" }))
            await user.click(screen.getByRole("option", { name: "Trash" }))

            // check
            expect(onChange).toHaveBeenCalledWith("trash")
        })

        it("phone, keyboard: arrow keys open the menu and Enter picks a view", async () => {
            // set up
            const user = userEvent.setup()
            const { onChange } = renderSwitcher()

            // do something: Tab to the dropdown, open it, move down one, Enter
            await user.tab()
            await user.keyboard("{ArrowDown}")
            expect(screen.getByRole("option", { name: "All files" })).toHaveFocus()
            await user.keyboard("{ArrowDown}")
            await user.keyboard("{Enter}")

            // check
            expect(onChange).toHaveBeenCalledWith("projects")
        })
    })
})
