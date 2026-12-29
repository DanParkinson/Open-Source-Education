/**
 * Says whether the screen is phone-sized: narrower than the theme's sm breakpoint (600px).
 *
 * When to use it:
 *     - When phones draw something different (IconButton vs Button, dropdown vs tabs),
 *       or start in a different state (sidebars and panels start closed).
 *     - Only a style changes? Use responsive sx values instead: width: { xs: 40, sm: 48 }.
 *
 * Behaviour:
 *     - Right from the first render (noSsr), so useState(!isPhone) starts correctly.
 *     - Updates when the window is resized past 600px.
 *
 * Testing:
 *     - Stub matchMedia to return matches: true in a describe("on a phone") (see Sidebar.test.jsx).
 *
 * Returns:
 *     true on phones, false on wider screens.
 */

// mui functions
import useMediaQuery from "@mui/material/useMediaQuery"

// True when the screen is narrower than the theme's sm breakpoint (600px)
function useIsPhone() {
    return useMediaQuery((theme) => theme.breakpoints.down("sm"), { noSsr: true })
}

export default useIsPhone
