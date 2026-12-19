import Box from "@mui/material/Box"
import Sidebar from "./sidebar/Sidebar"

function MainLayout({ children }) {
    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Sidebar />
            <Box
                component="main"
                sx={{ flexGrow: 1, minWidth: 0, p: 3 }}
            >
                {children}
            </Box>
        </Box>
    )
}

export default MainLayout
