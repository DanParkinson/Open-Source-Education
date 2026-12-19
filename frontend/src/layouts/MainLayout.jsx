import Box from "@mui/material/Box"
import { useState } from "react"
import IconButton from "@mui/material/IconButton"
import MenuIcon from "@mui/icons-material/Menu"
import MenuOpenIcon from "@mui/icons-material/MenuOpen"
import List from "@mui/material/List"
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import HomeIcon from "@mui/icons-material/Home"
import Tooltip from "@mui/material/Tooltip"

function MainLayout({ children }) {
    const [open, setOpen] = useState(true)

    return (
        <Box sx={{ display: "flex", minHeight: "100vh" }}>
            <Box
                component="nav"
                sx={{
                    width: open ? 240 : 64,
                    flexShrink: 0,
                    position: "sticky",
                    top: 0,
                    height: "100vh",
                    bgcolor: "secondary.main",
                    color: "secondary.contrastText",
                    transition: "width 150ms ease-in-out",
                    overflow: "hidden",
                }}
            >
                <Box sx={{
                    p: 2,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: open ? "space-between" : "center",
                }}>
                    {open && (
                        <Box
                            component="img"
                            src="/android-chrome-192x192.png"
                            alt="Open-Source Education"
                            sx={{ width: 32, height: 32, display: "block" }}
                        />
                    )}
                    <IconButton
                        aria-label={open ? "Close sidebar" : "Open sidebar"}
                        color="inherit"
                        onClick={() => setOpen(!open)}>
                        {open ? <MenuOpenIcon sx={{ fontSize: 28 }} /> : <MenuIcon sx={{ fontSize: 28 }} />}
                    </IconButton>
                </Box>
                <List>
                    <Tooltip title={open ? "" : "Home"} placement="right">
                        <ListItemButton
                            aria-label="Home"
                            sx={{
                                pl: "16px",
                                pr: 2.5,
                                borderLeft: 4,
                                borderColor: "transparent",
                                "&:hover, &.Mui-focusVisible": {
                                    bgcolor: "grey.800",
                                    borderColor: "primary.light",
                                },
                            }}
                        >
                            <ListItemIcon sx={{ color: "inherit", minWidth: 0, mr: 2 }}>
                                <HomeIcon />
                            </ListItemIcon>
                            <ListItemText
                                primary="Home"
                                sx={{
                                    opacity: open ? 1 : 0,
                                    transition: "opacity 150ms ease-in-out",
                                    whiteSpace: "nowrap",
                                }}
                            />
                        </ListItemButton>
                    </Tooltip>
                </List>

            </Box>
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
