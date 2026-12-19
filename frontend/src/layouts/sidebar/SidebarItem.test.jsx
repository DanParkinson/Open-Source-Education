import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import HomeIcon from "@mui/icons-material/Home"
import SidebarItem from "./SidebarItem"

describe("SidebarItem", () => {
    it("shows its label", () => {
        render(<SidebarItem open={true} icon={<HomeIcon />} label="Home" />)

        expect(screen.getByText("Home")).toBeInTheDocument()
    })
})
