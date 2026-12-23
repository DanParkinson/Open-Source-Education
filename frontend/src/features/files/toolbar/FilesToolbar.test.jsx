// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesToolbar from "./FilesToolbar"

/**
 * FilesToolbar tests
 * - shows the view tabs, the file path and the New button
 * - passes a view change up with onViewChange
 */

describe("FilesToolbar", () => {
    it("shows the view tabs, the file path and the New button", () => {
        render(<FilesToolbar view="all" onViewChange={() => { }} />)

        expect(screen.getByRole("tablist", { name: "File views" })).toBeInTheDocument()
        expect(screen.getByRole("navigation", { name: "File path" })).toBeInTheDocument()
        expect(screen.getByRole("button", { name: "New" })).toBeInTheDocument()
    })

    it("passes a view change up with onViewChange", async () => {
        const user = userEvent.setup()
        const onViewChange = vi.fn()
        render(<FilesToolbar view="all" onViewChange={onViewChange} />)

        await user.click(screen.getByRole("tab", { name: "Trash" }))

        expect(onViewChange).toHaveBeenCalledWith("trash")
    })
})
