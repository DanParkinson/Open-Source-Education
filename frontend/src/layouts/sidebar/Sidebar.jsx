import { useState, useEffect } from "react"

// Import components
import SidebarItem from "./SidebarItem"

// Import MUI components
import Box from "@mui/material/Box"
import List from "@mui/material/List"
import IconButton from "@mui/material/IconButton"
import useMediaQuery from "@mui/material/useMediaQuery"
import { useTheme } from "@mui/material/styles"

// Import MUI icons
import MenuIcon from "@mui/icons-material/Menu"
import MenuOpenIcon from "@mui/icons-material/MenuOpen"
import HomeIcon from "@mui/icons-material/Home"
import SearchIcon from "@mui/icons-material/Search"
import PersonIcon from "@mui/icons-material/Person"
import SettingsIcon from "@mui/icons-material/Settings"
import FolderIcon from "@mui/icons-material/Folder"

// Import constants
import {
    SIDEBAR_WIDTH_OPEN,
    SIDEBAR_WIDTH_CLOSED,
} from "./SidebarConstants"

function Sidebar() {
    // Is the screen phone-sized?
    const theme = useTheme()
    const isPhone = useMediaQuery(theme.breakpoints.down("sm"), { noSsr: true })

    // State to manage whether the sidebar is open or closed
    const [open, setOpen] = useState(() => {
        if (isPhone) return false
        const saved = localStorage.getItem("sidebarOpen")
        return saved === null ? true : JSON.parse(saved)
    })

    // Save open/closed whenever it changes
    useEffect(() => {
        if (!isPhone) {
            localStorage.setItem("sidebarOpen", JSON.stringify(open))
        }
    }, [open, isPhone])

    return (
        <Box
            component="nav"
            sx={{
                width: open
                    ? { xs: "100vw", sm: SIDEBAR_WIDTH_OPEN }
                    : SIDEBAR_WIDTH_CLOSED,
                flexShrink: 0,
                position: { xs: "fixed", sm: "sticky" },
                top: 0,
                height: "100vh",
                bgcolor: "secondary.main",
                color: "secondary.contrastText",
                transition: (theme) =>
                    theme.transitions.create("width", {
                        duration: theme.transitions.duration.shortest,
                    }),
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                left: 0,
                zIndex: "drawer",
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
                        sx={{
                            width: (theme) => theme.iconSize.large,
                            height: (theme) => theme.iconSize.large,
                            display: "block",
                        }}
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
                    {open ? <MenuOpenIcon fontSize="large" /> : <MenuIcon fontSize="large" />}
                </IconButton>
            </Box>
            {/* Sidebar items (top) */}
            <List>
                <SidebarItem open={open} icon={<HomeIcon />} label="Home" to="/" />
                <SidebarItem open={open} icon={<SearchIcon />} label="Search..." />
                <SidebarItem open={open} icon={<FolderIcon />} label="Files" to="/files" />
            </List>
            {/* Sidebar items (bottom) */}
            <List sx={{ mt: "auto" }}>
                <SidebarItem open={open} icon={<SettingsIcon />} label="Settings" to="/settings" />
                <SidebarItem open={open} icon={<PersonIcon />} label="Profile" to="/profile" />
            </List>
        </Box>
    )
}

export default Sidebar
