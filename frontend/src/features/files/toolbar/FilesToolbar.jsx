// mui components
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"

// components
import FilesViewSwitcher from "./FilesViewSwitcher"
import FilesPath from "./FilesPath"

// mui icons
import AddIcon from "@mui/icons-material/Add"

function FilesToolbar({ view, onViewChange }) {
    return (
        <Box sx={{ pt: 2 }}>
            {/* Row 1: views (tabs, or a dropdown on phones) */}
            <FilesViewSwitcher view={view} onChange={onViewChange} />
            {/* Row 2: breadcrumb and new button */}
            <Box sx={{
                mt: 4,
                px: 2,
                display: "flex",
                // Push the path and button to opposite ends
                justifyContent: "space-between",
                // Line up breadcrumb and button text
                alignItems: "center",
            }}
            >
                <FilesPath view={view} />
                <Button
                    variant="contained"
                    size="small"
                    startIcon={<AddIcon />}
                    sx={{
                        borderRadius: 1,
                        bgcolor: "primary.light",
                        // Darker green on hover and keyboard focus
                        "&:hover, &.Mui-focusVisible": {
                            bgcolor: "primary.main",
                        }
                    }}
                >
                    New
                </Button>

            </Box>
        </Box >
    )
}

export default FilesToolbar
