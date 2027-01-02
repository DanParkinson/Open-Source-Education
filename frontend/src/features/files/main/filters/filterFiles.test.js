// testing imports
import { describe, it, expect } from "vitest"

// function imports
import filterFiles from "./filterFiles"

// sample data
import { SAMPLE_FILE_ROWS } from "../../../../sampleData/FileRows"

/**
 * filterFiles tests
 * - nothing ticked: returns every file
 * - one tick: works when a file has a list of values, like exam boards
 * - same section: a file needs only one of the ticks
 * - different sections: a file has to match every section
 */

describe("filterFiles", () => {
    it("nothing ticked: returns every file", () => {
        expect(filterFiles(SAMPLE_FILE_ROWS, {})).toEqual(SAMPLE_FILE_ROWS)
        // A section that was ticked, then unticked
        expect(filterFiles(SAMPLE_FILE_ROWS, { phase: [] })).toEqual(SAMPLE_FILE_ROWS)
    })

    it("one tick: works when a file has a list of values, like exam boards", () => {
        const board = SAMPLE_FILE_ROWS[0].examBoard[0]
        const expected = SAMPLE_FILE_ROWS.filter((file) => file.examBoard.includes(board))

        expect(filterFiles(SAMPLE_FILE_ROWS, { examBoard: [board] })).toEqual(expected)
    })

    it("same section: a file needs only one of the ticks", () => {
        const subjects = ["mathematics", "science"]
        const expected = SAMPLE_FILE_ROWS.filter((file) => subjects.includes(file.subject))

        expect(filterFiles(SAMPLE_FILE_ROWS, { subject: subjects })).toEqual(expected)
    })

    it("different sections: a file has to match every section", () => {
        // Fractions: the only primary maths file
        const file = SAMPLE_FILE_ROWS[1]
        const ticked = { subject: [file.subject], phase: [file.phase] }

        expect(filterFiles(SAMPLE_FILE_ROWS, ticked)).toEqual([file])
    })
})
