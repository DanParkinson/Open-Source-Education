import { useState, useEffect } from "react"

// Import components
import SidebarItem from "./SidebarItem"

// Import MUI components
import Box from "@mui/material/Box"
import List from "@mui/material/List"
import IconButton from "@mui/material/IconButton"
import { useColorScheme } from "@mui/material/styles"


// Import MUI icons
import MenuIcon from "@mui/icons-material/Menu"
import MenuOpenIcon from "@mui/icons-material/MenuOpen"
import HomeIcon from "@mui/icons-material/Home"
import SearchIcon from "@mui/icons-material/Search"
import PersonIcon from "@mui/icons-material/Person"
import SettingsIcon from "@mui/icons-material/Settings"
import FolderIcon from "@mui/icons-material/Folder"
import DarkModeIcon from "@mui/icons-material/DarkMode"
import LightModeIcon from "@mui/icons-material/LightMode"

// hooks
import useIsPhone from "../../hooks/useIsPhone"

// Import constants
import {
    SIDEBAR_WIDTH_OPEN,
    SIDEBAR_WIDTH_CLOSED,
} from "./SidebarConstants"

/**
 * Collapsible navigation on the left of every page (used by MainLayout).
 *
 * Behaviour:
 *     - The menu button opens and closes it.
 *     - Open/closed is saved in localStorage ("sidebarOpen") on screens 600px and up.
 *     - Dark mode / Light mode item: offers the opposite of the mode showing (MUI saves the choice).
 *
 * Phones:
 *     - Closed: a 48px icon strip. Open: full screen.
 *     - Always starts closed, and open/closed isn't saved.
 *
 * Accessibility:
 *     - The nav is named "Main".
 *
 * Returns:
 *     The sidebar: logo, menu button, and the top and bottom item lists.
 */

function Sidebar() {

    // Light/dark mode: MUI keeps it (and saves it); colorScheme is the one showing now
    const { colorScheme, setMode } = useColorScheme()
    const isDark = colorScheme === "dark"

    // State to manage whether the sidebar is open or closed
    const isPhone = useIsPhone()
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
            aria-label="Main"
            sx={{
                width: open
                    ? { xs: "100vw", sm: SIDEBAR_WIDTH_OPEN }
                    : SIDEBAR_WIDTH_CLOSED,
                flexShrink: 0,
                position: { xs: "fixed", sm: "sticky" },
                top: 0,
                height: "100vh",
                bgcolor: "sidebar.background",
                color: "sidebar.text",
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
                            color: "sidebar.active",
                        },
                        // Keyboard focus: outline in the sidebar's own green (dark green can't be seen here)
                        "&.Mui-focusVisible": {
                            outlineColor: (theme) => theme.vars.palette.sidebar.active,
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
                <SidebarItem
                    open={open}
                    icon={isDark ? <LightModeIcon /> : <DarkModeIcon />}
                    label={isDark ? "Light mode" : "Dark mode"}
                    onClick={() => setMode(isDark ? "light" : "dark")}
                />
                <SidebarItem open={open} icon={<SettingsIcon />} label="Settings" to="/settings" />
                <SidebarItem open={open} icon={<PersonIcon />} label="Profile" to="/profile" />
            </List>
        </Box>
    )
}

export default Sidebar
