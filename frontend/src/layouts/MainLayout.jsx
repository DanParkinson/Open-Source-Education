import Box from "@mui/material/Box"
import Sidebar from "./sidebar/Sidebar"

// Import Sidebar constants
import { SIDEBAR_WIDTH_CLOSED } from "./sidebar/SidebarConstants"

function MainLayout({ children }) {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    minWidth: 0,
                    p: 3,
                    ml: { xs: `${SIDEBAR_WIDTH_CLOSED}px`, sm: 0 },
                }}
            >
                <Box sx={{ maxWidth: "lg", mx: "auto" }}>
                    {children}
                </Box>
            </Box>
        </Box>
    )
}

export default MainLayout
