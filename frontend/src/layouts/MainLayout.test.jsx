import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { MemoryRouter, Routes, Route } from "react-router"
import MainLayout from "./MainLayout"

/**
 * MainLayout tests
 * - shows the sidebar and the current page
 */

describe("MainLayout", () => {
    it("shows the sidebar and the current page", () => {
        render(
            <MemoryRouter initialEntries={["/"]}>
                <Routes>
                    <Route element={<MainLayout />}>
                        <Route path="/" element={<div>Test page</div>} />
                    </Route>
                </Routes>
            </MemoryRouter>
        )

        expect(screen.getByRole("navigation")).toBeInTheDocument()
        expect(screen.getByRole("main")).toHaveTextContent("Test page")
    })
})
