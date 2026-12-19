import { useState } from "react"

// Import components
import SidebarItem from "./SidebarItem"

// Import MUI components
import Box from "@mui/material/Box"
import List from "@mui/material/List"
import IconButton from "@mui/material/IconButton"

// Import MUI icons
import MenuIcon from "@mui/icons-material/Menu"
import MenuOpenIcon from "@mui/icons-material/MenuOpen"
import HomeIcon from "@mui/icons-material/Home"
import SearchIcon from "@mui/icons-material/Search"
import PersonIcon from "@mui/icons-material/Person"
import SettingsIcon from "@mui/icons-material/Settings"

// Import constants
import {
    SIDEBAR_WIDTH_OPEN,
    SIDEBAR_WIDTH_CLOSED,
    SIDEBAR_TRANSITION,
} from "./SidebarConstants"

function Sidebar() {
    const [open, setOpen] = useState(true)

    return (
        <Box
            component="nav"
            sx={{
                width: open ? SIDEBAR_WIDTH_OPEN : SIDEBAR_WIDTH_CLOSED,
                flexShrink: 0,
                position: "sticky",
                top: 0,
                height: "100vh",
                bgcolor: "secondary.main",
                color: "secondary.contrastText",
                transition: `width ${SIDEBAR_TRANSITION}`,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Sidebar header */}
            <Box sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: open ? "space-between" : "center",
            }}>
                {/* Logo */}
                {open && (
                    <Box
                        component="img"
                        src="/android-chrome-192x192.png"
                        alt="Open-Source Education"
                        sx={{ width: 32, height: 32, display: "block" }}
                    />
                )}

                {/* Sidebar toggle button */}
                <IconButton
                    sx={{
                        "&:hover, &.Mui-focusVisible": {
                            color: "primary.light",
                        },
                    }}
                    aria-label={open ? "Close sidebar" : "Open sidebar"}
                    color="inherit"
                    onClick={() => setOpen(!open)}>
                    {open ? <MenuOpenIcon sx={{ fontSize: 28 }} /> : <MenuIcon sx={{ fontSize: 28 }} />}
                </IconButton>
            </Box>
            {/* Sidebar items (top) */}
            <List>
                <SidebarItem open={open} icon={<HomeIcon />} label="Home" />
                <SidebarItem open={open} icon={<SearchIcon />} label="Search..." />
            </List>
            {/* Sidebar items (bottom) */}
            <List sx={{ mt: "auto" }}>
                <SidebarItem open={open} icon={<SettingsIcon />} label="Settings" />
                <SidebarItem open={open} icon={<PersonIcon />} label="Profile" />
            </List>
        </Box>
    )
}

export default Sidebar
