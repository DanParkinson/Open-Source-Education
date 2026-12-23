// testing imports
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest"
import { render, screen } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesViewSwitcher from "./FilesViewSwitcher"
import { FILE_VIEWS } from "../FilesViews"

/**
 * FilesViewSwitcher tests
 * - shows a tab for each view
 * - selects the tab for the given view
 * - calls onChange with the clicked tab's view
 * - on a phone: shows a dropdown instead of tabs
 * - on a phone: calls onChange with the picked view
 */

describe("FilesViewSwitcher", () => {
    it("shows a tab for each view", () => {
        render(<FilesViewSwitcher view="all" onChange={() => { }} />)

        FILE_VIEWS.forEach((option) => {
            expect(screen.getByRole("tab", { name: option.label })).toBeInTheDocument()
        })
    })

    it("selects the tab for the given view", () => {
        render(<FilesViewSwitcher view="trash" onChange={() => { }} />)

        expect(screen.getByRole("tab", { name: "Trash" })).toHaveAttribute("aria-selected", "true")
        expect(screen.getByRole("tab", { name: "All files" })).toHaveAttribute("aria-selected", "false")
    })

    it("calls onChange with the clicked tab's view", async () => {
        const user = userEvent.setup()
        const onChange = vi.fn()
        render(<FilesViewSwitcher view="all" onChange={onChange} />)

        await user.click(screen.getByRole("tab", { name: "Your projects" }))

        expect(onChange).toHaveBeenCalledWith("projects")
    })

    describe("on a phone", () => {
        // Pretend every media query matches, so useMediaQuery says "phone"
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

        it("shows a dropdown instead of tabs", () => {
            render(<FilesViewSwitcher view="all" onChange={() => { }} />)

            expect(screen.getByRole("combobox", { name: "File views" })).toBeInTheDocument()
            expect(screen.queryByRole("tablist")).not.toBeInTheDocument()
        })

        it("calls onChange with the picked view", async () => {
            const user = userEvent.setup()
            const onChange = vi.fn()
            render(<FilesViewSwitcher view="all" onChange={onChange} />)

            await user.click(screen.getByRole("combobox", { name: "File views" }))
            await user.click(screen.getByRole("option", { name: "Trash" }))

            expect(onChange).toHaveBeenCalledWith("trash")
        })
    })
})
