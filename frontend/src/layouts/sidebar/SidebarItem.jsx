// Import MUI components
import ListItemButton from "@mui/material/ListItemButton"
import ListItemIcon from "@mui/material/ListItemIcon"
import ListItemText from "@mui/material/ListItemText"
import Tooltip from "@mui/material/Tooltip"

// Import React Router
import { NavLink } from "react-router"

// Import constants
import {
    SIDEBAR_TRANSITION,
    BAR_WIDTH,
    ITEM_PADDING_LEFT,
} from "./SidebarConstants"

function SidebarItem({ open, icon, label, to }) {
    return (
        <Tooltip title={open ? "" : label} placement="right">
            <ListItemButton
                aria-label={label}
                component={to ? NavLink : "div"}
                to={to}
                sx={{
                    pl: `${ITEM_PADDING_LEFT}px`,
                    pr: 2.5,
                    borderLeft: BAR_WIDTH,
                    borderColor: "transparent",
                    "&:hover, &.Mui-focusVisible, &.active": {
                        bgcolor: "grey.800",
                        borderColor: "primary.light",
                        "& .MuiListItemIcon-root": {
                            color: "primary.light",
                        },
                    },
                }}
            >
                <ListItemIcon sx={{ color: "inherit", minWidth: 0, mr: 2 }}>
                    {icon}
                </ListItemIcon>
                <ListItemText
                    primary={label}
                    sx={{
                        opacity: open ? 1 : 0,
                        transition: `opacity ${SIDEBAR_TRANSITION}`,
                        whiteSpace: "nowrap",
                    }}
                />
            </ListItemButton>
        </Tooltip>
    )
}

export default SidebarItem
