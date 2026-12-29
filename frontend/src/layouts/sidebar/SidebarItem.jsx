// Import MUI components
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Tooltip from "@mui/material/Tooltip"

// Import React Router
import { NavLink } from "react-router"

// Import constants
import {
    ITEM_PADDING_LEFT,
} from "./SidebarConstants"

function SidebarItem({ open, icon, label, to, onClick }) {
    return (
        <Tooltip title={open ? "" : label} placement="right">
            <ListItemButton
                aria-label={label}
                onClick={onClick}
                component={to ? NavLink : "div"}
                to={to}
                sx={{
                    pl: `${ITEM_PADDING_LEFT}px`,
                    pr: 2.5,
                    borderLeft: (theme) => theme.shape.highlightBarWidth,
                    borderColor: "transparent",
                    "&:hover, &.Mui-focusVisible, &.active": {
                        bgcolor: "sidebar.hover",
                        borderColor: "sidebar.active",
                        "& .MuiListItemIcon-root": {
                            color: "sidebar.active",
                        },
                    },
                    // Keyboard focus: outline in the sidebar's own green (dark green can't be
                    // seen on the dark sidebar), inside the item (it fills the sidebar's width)
                    "&.Mui-focusVisible": {
                        outlineColor: (theme) => theme.vars.palette.sidebar.active,
                        outlineOffset: (theme) => -theme.shape.borderWidth,
                    },
                }}
            >
                <ListItemIcon sx={{ color: "inherit", minWidth: 0, mr: 2 }}>
                    {icon}
                </ListItemIcon>
                <ListItemText
                    primary={label}
                    slotProps={{
                        primary: { variant: "small" },
                    }}
                    sx={{
                        opacity: open ? 1 : 0,
                        transition: (theme) =>
                            theme.transitions.create("opacity", {
                                duration: theme.transitions.duration.shortest,
                            }),
                        whiteSpace: "nowrap",
                    }}
                />
            </ListItemButton>
        </Tooltip >
    )
}

export default SidebarItem
