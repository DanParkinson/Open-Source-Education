// testing imports
import { describe, it, expect } from "vitest"
import { render, screen } from "../../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesQuickFilterCard from "./FilesQuickFilterCard"
import HistoryIcon from "@mui/icons-material/History"

/**
 * FilesQuickFilterCard tests
 * ----
 * Basics
 * - renders: shows the icon, title and description
 * - renders: the radio's value is the card's id
 * ----
 * Accessibility
 * - accessibility: the radio is named by the title
 * - accessibility: the radio is described by the description
 * ----
 * Choosing
 * - states: the radio starts not chosen
 * - actions: clicking anywhere on the card chooses its radio
 * - keyboard, accessibility: Tab reaches the radio and Space chooses it
 */

// Draw one card with sample content
function renderCard() {
    render(
        <FilesQuickFilterCard
            id="recent"
            icon={<HistoryIcon />}
            title="Recent"
            description="Files changed in the last 7 days"
        />
    )
}

describe("FilesQuickFilterCard", () => {
    it("renders: shows the icon, title and description", () => {
        renderCard()

        expect(screen.getByTestId("HistoryIcon")).toBeInTheDocument()
        expect(screen.getByText("Recent")).toBeInTheDocument()
        expect(screen.getByText("Files changed in the last 7 days")).toBeInTheDocument()
    })

    it("renders: the radio's value is the card's id", () => {
        renderCard()

        expect(screen.getByRole("radio")).toHaveAttribute("value", "recent")
    })

    it("accessibility: the radio is named by the title", () => {
        renderCard()

        expect(screen.getByRole("radio")).toHaveAccessibleName("Recent")
    })

    it("accessibility: the radio is described by the description", () => {
        renderCard()

        expect(screen.getByRole("radio")).toHaveAccessibleDescription("Files changed in the last 7 days")
    })

    it("states: the radio starts not chosen", () => {
        renderCard()

        expect(screen.getByRole("radio", { name: "Recent" })).not.toBeChecked()
    })

    it("actions: clicking anywhere on the card chooses its radio", async () => {
        // set up
        const user = userEvent.setup()
        renderCard()

        // do something
        await user.click(screen.getByText("Files changed in the last 7 days"))

        // check
        expect(screen.getByRole("radio", { name: "Recent" })).toBeChecked()
    })

    it("keyboard, accessibility: Tab reaches the radio and Space chooses it", async () => {
        // set up
        const user = userEvent.setup()
        renderCard()

        // do something
        await user.tab()
        const radio = screen.getByRole("radio", { name: "Recent" })
        expect(radio).toHaveFocus()
        await user.keyboard(" ")

        // check
        expect(radio).toBeChecked()
    })
})
