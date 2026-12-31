// testing imports
import { describe, it, expect } from "vitest"
import { render, screen, pretendPhone } from "../../../test-utils"

// component imports
import FilesPath from "./FilesPath"
import { FILE_VIEWS } from "../FilesViews"

/**
 * FilesPath tests
 * - accessibility: the path is a navigation named "File path"
 * - renders: starts with the selected view's name
 * - renders: ends with the folder
 * - accessibility: the folder is marked as the current page
 * - phone: skips the view and shows only the folder
 */

describe("FilesPath", () => {
    it("accessibility: the path is a navigation named \"File path\"", () => {
        render(<FilesPath view="all" />)

        expect(screen.getByRole("navigation")).toHaveAccessibleName("File path")
    })

    it("renders: starts with the selected view's name", () => {
        for (const option of FILE_VIEWS) {
            const { unmount } = render(<FilesPath view={option.value} />)

            expect(screen.getByText(option.label)).toBeInTheDocument()

            unmount()
        }
    })

    it("renders: ends with the folder", () => {
        render(<FilesPath view="all" />)

        expect(screen.getByText("Folder")).toBeInTheDocument()
    })

    it("accessibility: the folder is marked as the current page", () => {
        render(<FilesPath view="all" />)

        expect(screen.getByText("Folder")).toHaveAttribute("aria-current", "page")
        expect(screen.getByText("All files")).not.toHaveAttribute("aria-current")
    })

    describe("on a phone", () => {
        pretendPhone()

        it("phone: skips the view and shows only the folder", () => {
            render(<FilesPath view="all" />)

            expect(screen.queryByText("All files")).not.toBeInTheDocument()
            expect(screen.getByText("Folder")).toBeInTheDocument()
        })
    })
})
