/**
 * Runs before every test file (setupFiles in vite.config.js).
 *
 * Setup:
 *     - Adds jest-dom's checks (toBeInTheDocument, toHaveFocus, ...).
 *     - Clears the fake page after each test.
 */
import { afterEach } from "vitest"
import { cleanup } from "@testing-library/react"
import "@testing-library/jest-dom/vitest"

// Clear the fake page after each test
afterEach(() => {
    cleanup()
})
