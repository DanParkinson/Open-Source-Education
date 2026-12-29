// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import InfoSidebarPanelHeader from "./InfoSidebarPanelHeader"

/**
 * InfoSidebarPanelHeader tests
 * ----
 * Basics
 * - renders, accessibility: shows the tab name as a heading, and the file name
 * ----
 * Closing
 * - actions: Close panel calls onClose
 */

// Draw the header: Info tab, a file name, a fake onClose.
// Pass props to change any of them, e.g. renderHeader({ tabLabel: "Tags" })
function renderHeader(props) {
    const onClose = vi.fn()

    render(
        <InfoSidebarPanelHeader
            tabLabel="Info"
            fileName="example-file.pdf"
            onClose={onClose}
            {...props}
        />
    )

    return { onClose }
}

describe("InfoSidebarPanelHeader", () => {
    it("renders, accessibility: shows the tab name as a heading, and the file name", () => {
        renderHeader()

        expect(screen.getByRole("heading", { level: 2, name: "Info" })).toBeInTheDocument()
        expect(screen.getByText("example-file.pdf")).toBeInTheDocument()
    })

    it("actions: Close panel calls onClose", async () => {
        // set up
        const user = userEvent.setup()
        const { onClose } = renderHeader()

        // do something
        await user.click(screen.getByRole("button", { name: "Close panel" }))

        // check
        expect(onClose).toHaveBeenCalledTimes(1)
    })
})
