// mui components
import Breadcrumbs from "@mui/material/Breadcrumbs"
import Typography from "@mui/material/Typography"

// mui icons
import NavigateNextIcon from "@mui/icons-material/NavigateNext"
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined"

// the views to switch between
import { FILE_VIEWS } from "../FilesViews"

function FilesPath({ view }) {
    // The selected view (for the start of the path)
    const currentView = FILE_VIEWS.find((option) => option.value === view)

    return (
        <Breadcrumbs
            aria-label="File path"
            separator={<NavigateNextIcon />}
            sx={{
                // Small icons to match the small text
                "& .MuiSvgIcon-root": {
                    fontSize: (theme) => theme.iconSize.small,
                },
                // Icon and text on one line
                "& .MuiTypography-root": {
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                },
            }}
        >
            <Typography variant="small">
                {currentView.icon}
                {currentView.label}
            </Typography>
            {/* Placeholder folder until folders are built */}
            <Typography variant="small" aria-current="page">
                <FolderOutlinedIcon />
                Folder
            </Typography>
        </Breadcrumbs>
    )
}

export default FilesPath
