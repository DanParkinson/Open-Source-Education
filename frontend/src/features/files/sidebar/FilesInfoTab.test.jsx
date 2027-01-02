// testing imports
import { describe, it, expect } from "vitest"
import { render, screen } from "../../../test-utils"

// component imports
import FilesInfoTab from "./FilesInfoTab"

// sample data
import { SAMPLE_FILE_ROWS } from "../../../sampleData/FileRows"

/**
 * FilesInfoTab tests
 * - states: with no file, asks you to select one
 * ----
 * Description
 * - renders, accessibility: shows the file's description under its own heading
 * - states: says so when a file has no description
 * ----
 * Details
 * - renders, accessibility: the labels go from what it is, to what's in it, to its history
 * - renders: shows the file's type in plain words
 * - renders: shows the file's path, like the table does
 * - renders: shows the file's subject and phase
 * - renders: shows every subtopic and tag
 * - states: says "None" when a file has no subtopics or tags
 * - renders: shows the number of views, with a comma in thousands
 * - renders: shows when the file was created and last updated, and by whom
 */

const FILE = SAMPLE_FILE_ROWS[0]

describe("FilesInfoTab", () => {
    it("states: with no file, asks you to select one", () => {
        render(<FilesInfoTab />)

        expect(screen.getByText("Select a file to see its details")).toBeInTheDocument()
    })

    it("renders, accessibility: shows the file's description under its own heading", () => {
        render(<FilesInfoTab file={FILE} />)

        expect(screen.getByRole("heading", { level: 3, name: "Description" })).toBeInTheDocument()
        expect(screen.getByText(FILE.description)).toBeInTheDocument()
    })

    it("states: says so when a file has no description", () => {
        render(<FilesInfoTab file={{ ...FILE, description: "" }} />)

        expect(screen.getByText("No description yet")).toBeInTheDocument()
    })

    it("renders, accessibility: the labels go from what it is, to what's in it, to its history", () => {
        render(<FilesInfoTab file={FILE} />)

        const labels = screen.getAllByRole("term").map((label) => label.textContent)
        expect(labels).toEqual([
            "Type", "Subject", "Phase", "Path", "Subtopics", "Tags", "Views", "Created", "Last updated",
        ])
    })

    it("renders: shows the file's type in plain words", () => {
        render(<FilesInfoTab file={{ ...FILE, type: "schemeOfWork" }} />)

        expect(screen.getByRole("heading", { level: 3, name: "Details" })).toBeInTheDocument()
        expect(screen.getByText("Scheme of work")).toBeInTheDocument()
    })

    it("renders: shows the file's path, like the table does", () => {
        render(<FilesInfoTab file={FILE} />)

        expect(screen.getByText([...FILE.path, FILE.name].join("/"))).toBeInTheDocument()
    })

    it("renders: shows the file's subject and phase", () => {
        render(<FilesInfoTab file={{ ...FILE, subject: "history", phase: "primary" }} />)

        expect(screen.getByText("History")).toBeInTheDocument()
        expect(screen.getByText("Primary")).toBeInTheDocument()
    })

    it("renders: shows every subtopic and tag", () => {
        render(<FilesInfoTab file={FILE} />)

        for (const word of [...FILE.subtopics, ...FILE.tags]) {
            expect(screen.getByText(word)).toBeInTheDocument()
        }
    })

    it("states: says \"None\" when a file has no subtopics or tags", () => {
        render(<FilesInfoTab file={{ ...FILE, subtopics: [], tags: [] }} />)

        expect(screen.getAllByText("None")).toHaveLength(2)
    })

    it("renders: shows the number of views, with a comma in thousands", () => {
        render(<FilesInfoTab file={{ ...FILE, views: 1284 }} />)

        expect(screen.getByText("1,284")).toBeInTheDocument()
    })

    it("renders: shows when the file was created and last updated, and by whom", () => {
        // Made from local times, so the test passes in any time zone. Months count from 0: 9 is October
        const file = {
            ...FILE,
            created: new Date(2026, 9, 1, 9, 5).toISOString(),
            createdBy: "Priya Shah",
            updated: new Date(2026, 11, 20, 14, 30).toISOString(),
            updatedBy: "Tom Ellis",
        }
        render(<FilesInfoTab file={file} />)

        expect(screen.getByText("1 Oct 2026, 9:05 am by Priya Shah")).toBeInTheDocument()
        expect(screen.getByText("20 Dec 2026, 2:30 pm by Tom Ellis")).toBeInTheDocument()
    })
})
