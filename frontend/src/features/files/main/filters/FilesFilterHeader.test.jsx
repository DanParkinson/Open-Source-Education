// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen } from "../../../../test-utils"

// component imports
import FilesFilterHeader from "./FilesFilterHeader"

/**
 * FilesFilterHeader tests
 * ----------------------
 * basics
 * - renders: shows a "Filters" heading
 * ----------------------
 * active filters count
 * - renders: the count is 0 when nothing is applied
 * - renders, accessibility: shows the applied count, read out as "3 filters applied"
 * ----------------------
 * clear active filters
 * - renders: shows a Clear button
 * - states: Clear is disabled when no filters are applied
 * ----------------------
 * collapse
 * - renders: shows a Collapse filters button
 * - states: when closed, only the Expand filters button shows
 */

// Draw the header: open, nothing applied, fake functions.
// Pass props to change any of them, e.g. renderHeader({ open: false })
function renderHeader(props) {
    const onClear = vi.fn()
    const onToggle = vi.fn()

    render(
        <FilesFilterHeader
            open={true}
            appliedCount={0}
            onClear={onClear}
            onToggle={onToggle}
            {...props}
        />
    )

    return { onClear, onToggle }
}

describe("FilesFilterHeader", () => {
    // basics
    it("renders: shows a \"Filters\" heading", () => {
        renderHeader()

        expect(screen.getByRole("heading", { name: "Filters" })).toBeInTheDocument()
    })

    // active filters count
    it("renders: the count is 0 when nothing is applied", () => {
        renderHeader()

        expect(screen.getByText("0")).toHaveTextContent("0 filters applied")
    })

    it("renders, accessibility: shows the applied count, read out as \"3 filters applied\"", () => {
        renderHeader({ appliedCount: 3 })

        expect(screen.getByText("3")).toHaveTextContent("3 filters applied")
    })

    // clear active filters
    it("renders: shows a Clear button", () => {
        renderHeader()

        expect(screen.getByRole("button", { name: "Clear" })).toBeInTheDocument()
    })

    it("states: Clear is disabled when no filters are applied", () => {
        renderHeader()

        expect(screen.getByRole("button", { name: "Clear" })).toBeDisabled()
    })

    // collapse
    it("renders: shows a Collapse filters button", () => {
        renderHeader()

        expect(screen.getByRole("button", { name: "Collapse filters" })).toBeInTheDocument()
    })

    it("states: when closed, only the Expand filters button shows", () => {
        renderHeader({ open: false })

        expect(screen.getByRole("button", { name: "Expand filters" })).toBeInTheDocument()
        expect(screen.queryByRole("button", { name: "Collapse filters" })).not.toBeInTheDocument()
        expect(screen.queryByRole("button", { name: "Clear" })).not.toBeInTheDocument()
        expect(screen.queryByText("0")).not.toBeInTheDocument()
    })
})
