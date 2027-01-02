// testing imports
import { describe, it, expect } from "vitest"
import { render, screen, within, waitFor, pretendPhone } from "../test-utils"
import userEvent from "@testing-library/user-event"

// component imports
import FilesPage from "./FilesPage"
import { INFO_SIDEBAR_TABS } from "../components/common/infoSidebar/InfoSidebarTabs"

// sample data
import { SAMPLE_FILTER_SECTIONS } from "../sampleData/FilterSections"
import { VISIBLE_OPTIONS } from "../features/files/main/filters/FilesFilterConstants"
import { SAMPLE_FILE_ROWS } from "../sampleData/FileRows"

/**
 * FilesPage tests
 * ----------------------
 * basics
 * - renders: shows the Files page header
 * - accessibility: the page has one main heading, "Files"
 * - renders: shows the info sidebar with the file tabs
 * ----------------------
 * views
 * - page: switching view updates the file path
 * ----------------------
 * quick filters
 * - page: Hide hides the quick filters and shows the toolbar's Quick filters button
 * - page: the Quick filters button shows them again and goes away
 * - page, accessibility: Hide moves focus to the toolbar's Quick filters button
 * - page: choosing a quick filter checks its card
 * - page: clicking the chosen card again clears it
 * - phone, page: quick filters start hidden, with the Quick filters button showing
 *  * - page, accessibility: Quick filters moves focus to Hide
 * ----------------------
 * filter panel
 * - page, bug: a ticked filter stays ticked after Show less and Show more
 * - page, bug: a ticked filter stays ticked after collapsing and expanding the panel
 * - page: Clear unticks every filter
 * - page: ticking a filter shows only the matching files, and Clear brings them all back
 * ----------------------
 * search
 * - page: searching shows only the matching files, and clearing it brings them all back
 * - page: a file has to match both the search and the filters
 * ----------------------
 * files table
 * - page: clicking a file makes it the active one
 * ----------------------
 * info sidebar
 * - page: clicking a file opens the sidebar on Info
 * - phone, page: clicking a file leaves the sidebar closed
 * - page: the sidebar shows the clicked file's name, and changes with the next click
 * - page: the sidebar keeps its file when a search hides the row
 */

// A filter section long enough to need Show more, and its last (hidden at first) option
const LONG_SECTION = SAMPLE_FILTER_SECTIONS.find((section) => section.options.length > VISIBLE_OPTIONS)
const LAST_OPTION = LONG_SECTION.options.at(-1)
// The "Primary" tick box
const PRIMARY = SAMPLE_FILTER_SECTIONS
    .find((section) => section.id === "phase")
    .options.find((option) => option.value === "primary")

describe("FilesPage", () => {
    it("renders: shows the Files page header", () => {
        render(<FilesPage />)

        expect(screen.getByRole("heading", { name: "Files" })).toBeInTheDocument()
    })

    it("accessibility: the page has one main heading, \"Files\"", () => {
        render(<FilesPage />)

        const mainHeadings = screen.getAllByRole("heading", { level: 1 })
        expect(mainHeadings).toHaveLength(1)
        expect(mainHeadings[0]).toHaveTextContent("Files")
    })

    it("renders: shows the info sidebar with the file tabs", () => {
        render(<FilesPage />)

        expect(screen.getByRole("complementary")).toBeInTheDocument()
        for (const tab of INFO_SIDEBAR_TABS.file) {
            expect(screen.getByRole("button", { name: tab.label })).toBeInTheDocument()
        }
    })

    it("page: switching view updates the file path", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByRole("tab", { name: "Trash" }))

        // check
        const path = screen.getByRole("navigation", { name: "File path" })
        expect(within(path).getByText("Trash")).toBeInTheDocument()
    })

    it("page: Hide hides the quick filters and shows the toolbar's Quick filters button", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // check: the button shows straight away, the section once it has slid shut
        expect(screen.getByRole("button", { name: "Quick filters" })).toBeInTheDocument()
        await waitFor(() => {
            expect(screen.getByText("Recent")).not.toBeVisible()
        })
    })

    it("page: the Quick filters button shows them again and goes away", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // do something
        await user.click(screen.getByRole("button", { name: "Quick filters" }))

        // check
        expect(screen.getByText("Recent")).toBeVisible()
        expect(screen.queryByRole("button", { name: "Quick filters" })).not.toBeInTheDocument()
    })

    it("page, accessibility: Hide moves focus to the toolbar's Quick filters button", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // check: focus isn't lost, it's on the button that shows them again
        expect(screen.getByRole("button", { name: "Quick filters" })).toHaveFocus()
    })

    it("page: choosing a quick filter checks its card", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByText("Files you've starred"))

        // check
        expect(screen.getByRole("radio", { name: "Starred" })).toBeChecked()
    })

    it("page: clicking the chosen card again clears it", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        await user.click(screen.getByText("Files you've starred"))

        // do something
        await user.click(screen.getByText("Files you've starred"))

        // check
        expect(screen.getByRole("radio", { name: "Starred" })).not.toBeChecked()
    })

    it("page, bug: a ticked filter stays ticked after Show less and Show more", async () => {
        // set up: show the hidden option and tick it
        const user = userEvent.setup()
        render(<FilesPage />)
        // Look only in this section: other long sections have a Show more button too
        const section = within(screen.getByRole("group", { name: LONG_SECTION.label }))
        await user.click(section.getByRole("button", { name: "Show more" }))
        await user.click(section.getByRole("checkbox", { name: LAST_OPTION.label }))

        // do something: hide it, then show it again
        await user.click(section.getByRole("button", { name: "Show less" }))
        await user.click(section.getByRole("button", { name: "Show more" }))

        // check
        expect(section.getByRole("checkbox", { name: LAST_OPTION.label })).toBeChecked()
    })

    it("page, bug: a ticked filter stays ticked after collapsing and expanding the panel", async () => {
        // set up: tick the first option
        const user = userEvent.setup()
        render(<FilesPage />)
        const firstOption = LONG_SECTION.options[0]
        await user.click(screen.getByRole("checkbox", { name: firstOption.label }))

        // do something: collapse, then expand
        await user.click(screen.getByRole("button", { name: "Collapse filters" }))
        await user.click(screen.getByRole("button", { name: "Expand filters" }))

        // check
        expect(screen.getByRole("checkbox", { name: firstOption.label })).toBeChecked()
    })

    it("page: Clear unticks every filter", async () => {
        // set up: tick one option in two different sections
        const user = userEvent.setup()
        render(<FilesPage />)
        const [first, second] = SAMPLE_FILTER_SECTIONS
        await user.click(screen.getByRole("checkbox", { name: first.options[0].label }))
        await user.click(screen.getByRole("checkbox", { name: second.options[0].label }))

        // do something
        await user.click(screen.getByRole("button", { name: "Clear" }))

        // check: nothing ticked, so Clear is disabled again
        expect(screen.getByRole("checkbox", { name: first.options[0].label })).not.toBeChecked()
        expect(screen.getByRole("checkbox", { name: second.options[0].label })).not.toBeChecked()
        expect(screen.getByRole("button", { name: "Clear" })).toBeDisabled()
    })

    it("page, accessibility: Quick filters moves focus to Hide", async () => {
        // set up: hide the quick filters first
        const user = userEvent.setup()
        render(<FilesPage />)
        await user.click(screen.getByRole("button", { name: "Hide" }))

        // do something
        await user.click(screen.getByRole("button", { name: "Quick filters" }))

        // check: focus isn't lost, it's on the button that hides them again
        expect(screen.getByRole("button", { name: "Hide" })).toHaveFocus()
    })
    it("page: clicking a file makes it the active one", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        const file = SAMPLE_FILE_ROWS[0]
        const row = screen.getByRole("row", { name: new RegExp(file.name) })
        expect(row).not.toHaveAttribute("aria-current")

        // do something
        await user.click(screen.getByText(file.name))

        // check
        expect(row).toHaveAttribute("aria-current", "true")
    })

    it("page: searching shows only the matching files, and clearing it brings them all back", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        const [file, otherFile] = SAMPLE_FILE_ROWS
        const searchBox = screen.getByRole("searchbox", { name: "Search files" })

        // do something: search for the first file
        await user.type(searchBox, file.name)

        // check
        expect(screen.getByText(file.name)).toBeInTheDocument()
        expect(screen.queryByText(otherFile.name)).not.toBeInTheDocument()

        // clear it: the other file is back
        await user.clear(searchBox)
        expect(screen.getByText(otherFile.name)).toBeInTheDocument()
    })

    it("page: ticking a filter shows only the matching files, and Clear brings them all back", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        const primaryFile = SAMPLE_FILE_ROWS.find((file) => file.phase === "primary")
        const secondaryFile = SAMPLE_FILE_ROWS.find((file) => file.phase === "secondary")

        // do something
        await user.click(screen.getByRole("checkbox", { name: PRIMARY.label }))

        // check
        expect(screen.getByText(primaryFile.name)).toBeInTheDocument()
        expect(screen.queryByText(secondaryFile.name)).not.toBeInTheDocument()

        // clear it: the other file is back
        await user.click(screen.getByRole("button", { name: "Clear" }))
        expect(screen.getByText(secondaryFile.name)).toBeInTheDocument()
    })

    it("page: a file has to match both the search and the filters", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something: search for maths, and tick Primary
        await user.type(screen.getByRole("searchbox", { name: "Search files" }), "Mathematics")
        await user.click(screen.getByRole("checkbox", { name: PRIMARY.label }))

        // check: Fractions fits both, the others fit only one
        expect(screen.getByText("Fractions")).toBeInTheDocument()
        expect(screen.queryByText("Standard form")).not.toBeInTheDocument()
        expect(screen.queryByText("The Romans")).not.toBeInTheDocument()
    })

    it("page: clicking a file opens the sidebar on Info", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)

        // do something
        await user.click(screen.getByText(SAMPLE_FILE_ROWS[0].name))

        // check
        expect(screen.getByRole("button", { name: "Info" })).toHaveAttribute("aria-pressed", "true")
    })

    it("page: the sidebar shows the clicked file's name, and changes with the next click", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        const [file, otherFile] = SAMPLE_FILE_ROWS
        const sidebar = within(screen.getByRole("complementary", { name: "Details" }))

        // click one file, then another
        await user.click(screen.getByText(file.name))
        expect(sidebar.getByText(file.name)).toBeInTheDocument()
        expect(sidebar.getByText(file.description)).toBeInTheDocument()

        await user.click(screen.getByText(otherFile.name))
        expect(sidebar.getByText(otherFile.name)).toBeInTheDocument()
        expect(sidebar.queryByText(file.name)).not.toBeInTheDocument()
    })

    it("page: the sidebar keeps its file when a search hides the row", async () => {
        // set up
        const user = userEvent.setup()
        render(<FilesPage />)
        const file = SAMPLE_FILE_ROWS[0]
        const sidebar = within(screen.getByRole("complementary", { name: "Details" }))

        // do something: choose a file, then search for something else
        await user.click(screen.getByText(file.name))
        await user.type(screen.getByRole("searchbox", { name: "Search files" }), "zzzz")

        // check
        expect(sidebar.getByText(file.name)).toBeInTheDocument()
    })

    describe("on a phone", () => {
        pretendPhone()

        it("phone, page: quick filters start hidden, with the Quick filters button showing", () => {
            render(<FilesPage />)

            expect(screen.getByText("Recent")).not.toBeVisible()
            expect(screen.getByRole("button", { name: "Quick filters" })).toBeInTheDocument()
        })

        it("phone, page: clicking a file leaves the sidebar closed", async () => {
            // set up
            const user = userEvent.setup()
            render(<FilesPage />)

            // do something
            await user.click(screen.getByText(SAMPLE_FILE_ROWS[0].name))

            // check
            expect(screen.getByRole("button", { name: "Info" })).toHaveAttribute("aria-pressed", "false")
        })
    })
})
