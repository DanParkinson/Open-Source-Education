// mui icons
import InsertDriveFileOutlinedIcon from "@mui/icons-material/InsertDriveFileOutlined"
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined"
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined"

// The file views, shown as tabs (or a dropdown on phones)
export const FILE_VIEWS = [
    { value: "all", label: "All files", icon: <InsertDriveFileOutlinedIcon /> },
    { value: "projects", label: "Your projects", icon: <WorkOutlineOutlinedIcon /> },
    { value: "trash", label: "Trash", icon: <DeleteOutlinedIcon /> }
]
