//mui components
import Tooltip from "@mui/material/Tooltip"
import IconButton from "@mui/material/IconButton"

function InfoSidebarTabButton({ label, icon, active, onClick }) {
    return (
        <Tooltip title={label} placement="left">
            <IconButton
                sx={{
                    width: "100%",
                    borderRadius: 0,
                    borderLeft: (theme) => theme.shape.highlightBarWidth,
                    borderColor: "transparent",
                    // Hover, keyboard focus or open tab: green bar and icon
                    "&:hover, &.Mui-focusVisible, &[aria-pressed='true']": {
                        borderColor: "primary.light",
                        color: "primary.main",
                    },
                    // Hover or keyboard focus: faint fill
                    "&:hover, &.Mui-focusVisible": {
                        bgcolor: "action.hover",
                    },
                    // Open tab: stronger fill (after hover, so it wins when both apply)
                    "&[aria-pressed='true']": {
                        bgcolor: "action.selected",
                    },
                    // Full-width button at the panel's edge: draw the focus outline inside it
                    "&.Mui-focusVisible": {
                        outlineOffset: (theme) => -theme.shape.borderWidth,
                    },
                }}
                aria-label={label}
                aria-pressed={active}
                onClick={onClick}
            >
                {icon}
            </IconButton>
        </Tooltip >
    )
}

export default InfoSidebarTabButton
