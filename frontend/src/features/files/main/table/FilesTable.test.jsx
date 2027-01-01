// testing imports
import { describe, it, expect, vi } from "vitest"
import { render, screen, within, pretendPhone } from "../../../../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesTable from "./FilesTable"

// sample data
import { SAMPLE_FILE_ROWS } from "../../../../sampleData/FileRows"

/**
 * FilesTable tests
 * ----
 * Basics
 * - renders, accessibility: a table named "Files" with its column headers in order
 * - rows: one per file, headed by its name
 * - path: each file's folders and name, joined with slashes
 * - tags: each file's row shows its own tags
 * - updated: shown as a short date
 * - keyboard: Tab reaches a file, Enter and Space select it
 * ----
 * On a phone
 * - phone: shows only the File Name column
 */

describe("FilesTable", () => {
    it("renders, accessibility: a table named \"Files\" with its column headers in order", () => {
        render(<FilesTable rows={SAMPLE_FILE_ROWS} />)

        const headers = screen.getAllByRole("columnheader").map((header) => header.textContent)
        expect(screen.getByRole("table", { name: "Files" })).toBeInTheDocument()
        expect(headers).toEqual(["File Name", "Tags", "Updated"])
    })
    it("rows: one per file, headed by its name", () => {
        render(<FilesTable rows={SAMPLE_FILE_ROWS} />)

        const rowHeaders = screen.getAllByRole("rowheader")
        expect(rowHeaders).toHaveLength(SAMPLE_FILE_ROWS.length)
        SAMPLE_FILE_ROWS.forEach((row, index) => {
            expect(rowHeaders[index]).toHaveTextContent(row.name)
        })
    })
    it("path: each file's folders and name, joined with slashes", () => {
        render(<FilesTable rows={SAMPLE_FILE_ROWS} />)

        SAMPLE_FILE_ROWS.forEach((row) => {
            expect(screen.getByText([...row.path, row.name].join("/"))).toBeInTheDocument()
        })
    })
    it("tags: each file's row shows its own tags", () => {
        render(<FilesTable rows={SAMPLE_FILE_ROWS} />)

        // The first row is the column headers
        const fileRows = screen.getAllByRole("row").slice(1)
        SAMPLE_FILE_ROWS.forEach((row, index) => {
            row.tags.forEach((tag) => {
                expect(within(fileRows[index]).getByText(tag)).toBeInTheDocument()
            })
        })
    })
    it("updated: shown as a short date", () => {
        render(<FilesTable rows={[{ ...SAMPLE_FILE_ROWS[0], updated: "2026-12-20T12:00:00Z" }]} />)

        expect(screen.getByRole("cell", { name: "20 Dec 2026" })).toBeInTheDocument()
    })
    it("keyboard: Tab reaches a file, Enter and Space select it", async () => {
        // set up
        const user = userEvent.setup()
        const onSelect = vi.fn()
        render(<FilesTable rows={SAMPLE_FILE_ROWS} selectedId={null} onSelect={onSelect} />)

        // do something: the first Tab lands on the first file
        await user.tab()
        expect(screen.getAllByRole("row")[1]).toHaveFocus()
        await user.keyboard("{Enter}")
        await user.keyboard(" ")

        // check: called once for each key
        expect(onSelect).toHaveBeenCalledTimes(2)
        expect(onSelect).toHaveBeenLastCalledWith(SAMPLE_FILE_ROWS[0].id)
    })

    describe("on a phone", () => {
        pretendPhone()

        it("phone: shows only the File Name column", () => {
            render(<FilesTable rows={SAMPLE_FILE_ROWS} />)

            const headers = screen.getAllByRole("columnheader").map((header) => header.textContent)
            expect(headers).toEqual(["File Name"])
            // File names are row headers, so any "cell" would be Tags or Updated
            expect(screen.queryAllByRole("cell")).toHaveLength(0)
        })
    })

})
