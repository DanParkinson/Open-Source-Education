// mui components
import Breadcrumbs from "@mui/material/Breadcrumbs"
import Typography from "@mui/material/Typography"

// mui icons
import NavigateNextIcon from "@mui/icons-material/NavigateNext"
import FolderOutlinedIcon from "@mui/icons-material/FolderOutlined"

// the views to switch between
import { FILE_VIEWS } from "../FilesViews"

// hooks
import useIsPhone from "../../../hooks/useIsPhone"

/**
 * Breadcrumbs showing where you are: the chosen view, then the folder.
 *
 * Behaviour:
 *     - "Folder" is a placeholder until folders are built.
 *     - Phones: the view crumb is left out, to save space.
 *
 * Accessibility:
 *     - Named "File path"; the last crumb is aria-current="page".
 *
 * Args:
 *     view: The chosen view's value (its label and icon come from FILE_VIEWS).
 *
 * Returns:
 *     The breadcrumbs.
 */
function FilesPath({ view }) {
    // The selected view (for the start of the path)
    const currentView = FILE_VIEWS.find((option) => option.value === view)
    // for changing length of breadcrumb
    const isPhone = useIsPhone()

    return (
        <Breadcrumbs
            aria-label="File path"
            separator={<NavigateNextIcon />}
            sx={{
                // medium icons
                "& .MuiSvgIcon-root": {
                    fontSize: (theme) => theme.iconSize.normal,
                },
                // Icon and text on one line
                "& .MuiTypography-root": {
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                },
            }}
        >
            {!isPhone && (
                <Typography variant="medium">
                    {currentView.icon}
                    {currentView.label}
                </Typography>
            )}
            {/* Placeholder folder until folders are built */}
            <Typography variant="medium" aria-current="page">
                <FolderOutlinedIcon />
                Folder
            </Typography>
        </Breadcrumbs>
    )
}

export default FilesPath
