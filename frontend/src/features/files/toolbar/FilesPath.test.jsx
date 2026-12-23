// testing imports
import { describe, it, expect } from "vitest"
import { render, screen } from "../../../test-utils"

// component imports
import FilesPath from "./FilesPath"
import { FILE_VIEWS } from "../FilesViews"

/**
 * FilesPath tests
 * - is a navigation labelled "File path"
 * - starts with the selected view's name
 */

describe("FilesPath", () => {
    it("is a navigation labelled \"File path\"", () => {
        render(<FilesPath view="all" />)

        expect(screen.getByRole("navigation", { name: "File path" })).toBeInTheDocument()
    })

    it("starts with the selected view's name", () => {
        FILE_VIEWS.forEach((option) => {
            const { unmount } = render(<FilesPath view={option.value} />)

            expect(screen.getByText(option.label)).toBeInTheDocument()

            unmount()
        })
    })
})
