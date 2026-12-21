import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined"
import PageHeader from "./PageHeader"

describe("PageHeader", () => {
    it("shows its icon and title in the page header", () => {
        render(<PageHeader icon={<FolderOutlinedIcon />} title="Files" />)

        const header = screen.getByRole("banner")
        expect(header).toContainElement(screen.getByRole("heading", { name: "Files" }))
        expect(header).toContainElement(screen.getByTestId("FolderOutlinedIcon"))
    })
})
