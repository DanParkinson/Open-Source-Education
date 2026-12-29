// testing imports
import { describe, it, expect } from "vitest"
import { render, screen } from "../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import ScrollArea from "./ScrollArea"

/**
 * ScrollArea tests
 * ----------------------
 * basics
 * - renders: shows what's inside it
 * ----------------------
 * screen readers and keyboard
 * - accessibility: is an area named by its label
 * - keyboard: Tab reaches it, so it can be scrolled with the arrow keys
 */

describe("ScrollArea", () => {
    // basics
    it("renders: shows what's inside it", () => {
        render(<ScrollArea label="Example">Some long content</ScrollArea>)

        expect(screen.getByText("Some long content")).toBeInTheDocument()
    })

    // screen readers and keyboard
    it("accessibility: is an area named by its label", () => {
        render(<ScrollArea label="Example">Some long content</ScrollArea>)

        expect(screen.getByRole("region", { name: "Example" })).toBeInTheDocument()
    })

    it("keyboard: Tab reaches it, so it can be scrolled with the arrow keys", async () => {
        // set up
        const user = userEvent.setup()
        render(<ScrollArea label="Example">Some long content</ScrollArea>)

        // do something
        await user.tab()

        // check
        expect(screen.getByRole("region", { name: "Example" })).toHaveFocus()
    })
})
