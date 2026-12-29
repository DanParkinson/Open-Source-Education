import Box from "@mui/material/Box"
import Sidebar from "./sidebar/Sidebar"

// Import Sidebar constants
import { SIDEBAR_WIDTH_CLOSED } from "./sidebar/SidebarConstants"

// Import React Router
import { Outlet } from "react-router"

/**
 * The frame around every page: Sidebar on the left, the page (in main) on the right.
 *
 * Layout:
 *     - The app is exactly the screen's height; the window never scrolls.
 *     - Long pages scroll inside main.
 *     - main has no padding or width limit: pages set their own (the page header can be full width).
 *     - Phones: the sidebar floats over the page, so main leaves room for its 48px icon strip.
 *
 * Page layout rules (pages that fit the screen and scroll inner areas):
 *     - height: "100%" on the page, instead of letting main scroll.
 *     - minHeight: 0 on every flex box between the page and a scroll area, or it can't shrink.
 *     - overflow: "clip", not "hidden": the browser scrolls "hidden" boxes when something inside gets focus.
 *     - ScrollArea (components/common) for the part that scrolls.
 *
 * Returns:
 *     The layout, with the current route's page in place of <Outlet />.
 */

function MainLayout() {
    return (
        <Box sx={{ display: "flex", height: "100vh" }}>
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    ml: { xs: `${SIDEBAR_WIDTH_CLOSED}px`, sm: 0 },
                    overflowY: "auto",
                    minHeight: 0,
                }}
            >
                <Outlet />
            </Box>
        </Box>
    )
}

export default MainLayout
