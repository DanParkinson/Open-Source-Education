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

/**
 * One item in the sidebar: an icon, plus its label while the sidebar is open.
 *
 * Behaviour:
 *     - With `to` it's a link, and it's highlighted while that's the current page.
 *     - Without `to` it's a button (give it `onClick`).
 *     - Highlighted on hover and keyboard focus too.
 *     - Sidebar closed: hovering shows the label as a tooltip.
 *
 * Args:
 *     open: Whether the sidebar is open (shows the label).
 *     icon: The icon element, e.g. <HomeIcon />.
 *     label: The words shown, also the item's name for screen readers.
 *     to: Optional. The page to link to.
 *     onClick: Optional. What a click does, for items that aren't links.
 *
 * Returns:
 *     A link or button in the sidebar list.
 */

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
