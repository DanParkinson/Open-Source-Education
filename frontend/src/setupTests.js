import { afterEach } from "vitest"
import { cleanup } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

// Clear the fake page after each test
afterEach(() => {
    cleanup()
})
