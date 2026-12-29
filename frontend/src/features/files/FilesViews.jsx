/**
 * The Files page's views (All files, Your projects, Trash).
 *
 * Used by:
 *     - FilesViewSwitcher: one tab each (a dropdown on phones).
 *     - FilesPath: the first crumb is the chosen view.
 *
 * Each view:
 *     - value: what the page stores as `view`.
 *     - label and icon: what's shown.
 */
// mui icons
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined"
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"

export const FILE_VIEWS = [
    { value: "all", label: "All files", icon: <InsertDriveFileOutlinedIcon /> },
    { value: "projects", label: "Your projects", icon: <WorkOutlineOutlinedIcon /> },
    { value: "trash", label: "Trash", icon: <DeleteOutlinedIcon /> }
]
