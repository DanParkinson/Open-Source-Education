// mui icons
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined"
import LockOutlinedIcon from "@mui/icons-material/LockOutlined"
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined"
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined"

// Tabs for each type of info sidebar
export const INFO_SIDEBAR_TABS = {
    file: [
        { id: "info", label: "Info", icon: <InfoOutlinedIcon /> },
        { id: "tags", label: "Tags", icon: <LocalOfferOutlinedIcon /> },
        { id: "lock", label: "Lock", icon: <LockOutlinedIcon /> },
        { id: "flag", label: "Flag", icon: <FlagOutlinedIcon /> },
        { id: "sensors", label: "Sensors", icon: <SensorsOutlinedIcon /> },
    ],
}
