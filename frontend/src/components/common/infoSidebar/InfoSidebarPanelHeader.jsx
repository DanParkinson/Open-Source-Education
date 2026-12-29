

// mui icons
import CloseIcon from "@mui/icons-material/Close"
import IconButton from "@mui/material/IconButton"

// mui components
import Typography from "@mui/material/Typography"
import Box from "@mui/material/Box"

function InfoSidebarPanelHeader({ tabLabel, fileName, onClose }) {
    return (
        < Box
            sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                p: 2,
                borderBottom: (theme) => theme.shape.borderWidth,
                borderColor: "divider",
            }}
        >
            <Box>
                {/* The open tab's name is the panel's heading */}
                <Typography variant="small" component="h2" color="text.secondary">
                    {tabLabel}
                </Typography>
                <Typography variant="medium">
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
