

// mui icons
import CloseIcon from "@mui/icons-material/Close"
import IconButton from "@mui/material/IconButton"

// mui components
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"

// constants
import {
    INFO_BORDER_WIDTH,
} from "./InfoSidebarConstants"

function InfoSidebarPanelHeader({ tabName, fileName, onClose }) {
    return (
        < Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                borderBottom: INFO_BORDER_WIDTH,
                borderColor: "divider",
            }}
        >
            <Box>
                <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ textTransform: "capitalize" }}
                >
                    {tabName}
                </Typography>
                <Typography variant="subtitle1">
                    {fileName}
                </Typography>
            </Box>

            <IconButton aria-label="Close panel" onClick={onClose}>
                <CloseIcon />
            </IconButton>
        </Box >
    )
}

export default InfoSidebarPanelHeader
