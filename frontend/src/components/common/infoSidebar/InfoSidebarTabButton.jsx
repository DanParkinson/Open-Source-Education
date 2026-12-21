//mui components
import Tooltip from "@mui/material/Tooltip"
import IconButton from "@mui/material/IconButton"

import { BAR_WIDTH } from "../../../layouts/sidebar/SidebarConstants"

function InfoSidebarTabButton({ label, icon, active, onClick }) {
    return (
        <Tooltip title={label} placement="left">
            <IconButton
                sx={{
                    width: "100%",
                    borderRadius: 0,
                    borderLeft: BAR_WIDTH,
                    borderColor: "transparent",
                    "&:hover, &.Mui-focusVisible, &[aria-pressed='true']": {
                        bgcolor: "grey.200",
                        borderColor: "primary.light",
                        color: "primary.main",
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
