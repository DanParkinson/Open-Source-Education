import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import InfoSidebarPanelHeader from "./InfoSidebarPanelHeader"

/**
 * InfoSidebarPanelHeader tests
 * - shows the tab name and file name
 * - calls onClose when the close button is clicked
 */

describe("InfoSidebarPanelHeader", () => {
    it("shows the tab name and file name", () => {
        render(<InfoSidebarPanelHeader tabName="info" fileName="example-file.pdf" onClose={() => { }} />)

        expect(screen.getByText("info")).toBeInTheDocument()
        expect(screen.getByText("example-file.pdf")).toBeInTheDocument()
    })

    it("calls onClose when the close button is clicked", async () => {
        const user = userEvent.setup()
        const onClose = vi.fn()
        render(<InfoSidebarPanelHeader tabName="info" fileName="example-file.pdf" onClose={onClose} />)

        await user.click(screen.getByRole("button", { name: "Close panel" }))

        expect(onClose).toHaveBeenCalledTimes(1)
    })
})
