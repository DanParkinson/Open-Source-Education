import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import InfoSidebarTabButton from "./InfoSidebarTabButton"

/**
 * InfoSidebarTabButton tests
 * - shows its label in a tooltip on hover
 * - is pressed when active
 * - is not pressed when not active
 * - calls onClick when clicked
 */

describe("InfoSidebarTabButton", () => {
    it("shows its label in a tooltip on hover", async () => {
        const user = userEvent.setup()
        render(<InfoSidebarTabButton label="Info" icon={<InfoOutlinedIcon />} active={false} onClick={() => { }} />)

        await user.hover(screen.getByRole("button", { name: "Info" }))

        expect(await screen.findByRole("tooltip")).toHaveTextContent("Info")
    })

    it("is pressed when active", () => {
        render(<InfoSidebarTabButton label="Info" icon={<InfoOutlinedIcon />} active={true} onClick={() => { }} />)

        expect(screen.getByRole("button", { name: "Info" })).toHaveAttribute("aria-pressed", "true")
    })

    it("is not pressed when not active", () => {
        render(<InfoSidebarTabButton label="Info" icon={<InfoOutlinedIcon />} active={false} onClick={() => { }} />)

        expect(screen.getByRole("button", { name: "Info" })).toHaveAttribute("aria-pressed", "false")
    })

    it("calls onClick when clicked", async () => {
        const user = userEvent.setup()
        const onClick = vi.fn()
        render(<InfoSidebarTabButton label="Info" icon={<InfoOutlinedIcon />} active={false} onClick={onClick} />)

        await user.click(screen.getByRole("button", { name: "Info" }))

        expect(onClick).toHaveBeenCalledTimes(1)
    })
})
