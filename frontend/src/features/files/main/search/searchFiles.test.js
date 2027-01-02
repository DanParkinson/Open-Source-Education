// testing imports
import { describe, it, expect } from "vitest"

// function imports
import searchFiles from "./searchFiles"

// sample data
import { SAMPLE_FILE_ROWS } from "../../../../sampleData/FileRows"

/**
 * searchFiles tests
 * - name: finds a file by its name, ignoring capitals
 * - folder: finds every file in a folder
 * - empty: no text, or only spaces, returns every file
 * - no matches: returns an empty list
 */

describe("searchFiles", () => {
    it("name: finds a file by its name, ignoring capitals", () => {
        const file = SAMPLE_FILE_ROWS[0]

        expect(searchFiles(SAMPLE_FILE_ROWS, file.name.toUpperCase())).toEqual([file])
    })

    it("folder: finds every file in a folder", () => {
        const folder = SAMPLE_FILE_ROWS[0].path[0]
        const filesInFolder = SAMPLE_FILE_ROWS.filter((file) => file.path.includes(folder))

        expect(searchFiles(SAMPLE_FILE_ROWS, folder)).toEqual(filesInFolder)
    })

    it("empty: no text, or only spaces, returns every file", () => {
        expect(searchFiles(SAMPLE_FILE_ROWS, "")).toEqual(SAMPLE_FILE_ROWS)
        expect(searchFiles(SAMPLE_FILE_ROWS, "   ")).toEqual(SAMPLE_FILE_ROWS)
    })

    it("no matches: returns an empty list", () => {
        expect(searchFiles(SAMPLE_FILE_ROWS, "zzzz")).toEqual([])
    })
})
