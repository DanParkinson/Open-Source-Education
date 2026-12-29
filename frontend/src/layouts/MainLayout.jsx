import Box from "@mui/material/Box"
import Sidebar from "./sidebar/Sidebar"

// Import Sidebar constants
import { SIDEBAR_WIDTH_CLOSED } from "./sidebar/SidebarConstants"

// Import React Router
import { Outlet } from "react-router"

function MainLayout() {
    return (
        // Exactly the screen's height: the page itself never scrolls
        <Box sx={{ display: "flex", height: "100vh" }}>
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    ml: { xs: `${SIDEBAR_WIDTH_CLOSED}px`, sm: 0 },
                    // Long pages scroll inside main; the sidebar stays put
                    overflowY: "auto",
                    // Let main shrink to the screen's height instead of growing with its content
                    minHeight: 0,
                }}
            >
                <Outlet />
            </Box>
        </Box>
    )
}

export default MainLayout
