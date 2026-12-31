// testing imports
import { describe, it, expect } from "vitest"
import { render, screen, pretendPhone } from "./test-utils"

// hook imports
import useIsPhone from "./hooks/useIsPhone"

/**
 * test-utils tests
 * ----------------------
 * pretendPhone
 * - phone: useIsPhone says it's a phone
 * - states: the screen is wide again afterwards
 */

// Shows what useIsPhone says
function ScreenSize() {
    return <p>{useIsPhone() ? "phone" : "wide"}</p>
}

describe("pretendPhone", () => {
    describe("on a phone", () => {
        pretendPhone()

        it("phone: useIsPhone says it's a phone", () => {
            render(<ScreenSize />)

            expect(screen.getByText("phone")).toBeInTheDocument()
        })
    })

    // Must stay below "on a phone": it checks that the helper cleaned up
    it("states: the screen is wide again afterwards", () => {
        render(<ScreenSize />)

        expect(screen.getByText("wide")).toBeInTheDocument()
    })
})
