// testing imports
import { MemoryRouter } from "react-router"
import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

// mui imports
import HomeIcon from "@mui/icons-material/Home"
import SearchIcon from "@mui/icons-material/Search"

// component imports
import SidebarItem from "./SidebarItem"

/**
 * SidebarItem tests
 * - shows its label
 * - is a link to its page when given a to
 * - is not a link without a to
 * - is highlighted when its page is the current page
 * - is not highlighted on another page
 * - shows a tooltip on hover when collapsed
 * - shows no tooltip on hover when open
 */

describe("SidebarItem", () => {
    it("shows its label", () => {
        render(<SidebarItem open={true} icon={<HomeIcon />} label="Home" />)

        expect(screen.getByText("Home")).toBeInTheDocument()
    })

    it("is a link to its page when given a to", () => {
        render(
            <MemoryRouter>
                <SidebarItem open={true} icon={<HomeIcon />} label="Profile" to="/profile" />
            </MemoryRouter>
        )

        expect(
            screen.getByRole("link", { name: "Profile" })
        ).toHaveAttribute("href", "/profile")
    })

    it("is not a link without a to", () => {
        render(<SidebarItem open={true} icon={<SearchIcon />} label="Search" />)

        expect(screen.queryByRole("link")).not.toBeInTheDocument()
    })

    it("is highlighted when its page is the current page", () => {
        render(
            <MemoryRouter initialEntries={["/profile"]}>
                <SidebarItem open={true} icon={<HomeIcon />} label="Profile" to="/profile" />
            </MemoryRouter>
        )

        expect(screen.getByRole("link", { name: "Profile" })).toHaveClass("active")
    })

    it("is not highlighted on another page", () => {
        render(
            <MemoryRouter initialEntries={["/settings"]}>
                <SidebarItem open={true} icon={<HomeIcon />} label="Profile" to="/profile" />
            </MemoryRouter>
        )

        expect(screen.getByRole("link", { name: "Profile" })).not.toHaveClass("active")
    })
    it("shows a tooltip on hover when collapsed", async () => {
        const user = userEvent.setup()
        render(<SidebarItem open={false} icon={<HomeIcon />} label="Home" />)

        await user.hover(screen.getByRole("button", { name: "Home" }))

        expect(await screen.findByRole("tooltip")).toHaveTextContent("Home")
    })

    it("shows no tooltip on hover when open", async () => {
        const user = userEvent.setup()
        render(<SidebarItem open={true} icon={<HomeIcon />} label="Home" />)

        await user.hover(screen.getByRole("button", { name: "Home" }))
        // wait longer than the tooltip's 100ms delay before checking
        await new Promise((resolve) => setTimeout(resolve, 300))

        expect(screen.queryByRole("tooltip")).not.toBeInTheDocument()
    })
})
