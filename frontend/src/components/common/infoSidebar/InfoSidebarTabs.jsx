/**
 * The info sidebar's tabs for each type of item (used as <InfoSidebar type="file" />).
 *
 * Adding a type:
 *     - Add a key with a list of tabs: { id, label, icon }.
 *     - id: used in code. label: shown in the tooltip and as the panel's heading.
 */
// mui icons
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined"
import LockOutlinedIcon from "@mui/icons-material/LockOutlined"
import FlagOutlinedIcon from "@mui/icons-material/FlagOutlined"
import SensorsOutlinedIcon from "@mui/icons-material/SensorsOutlined"

export const INFO_SIDEBAR_TABS = {
    file: [
        { id: "info", label: "Info", icon: <InfoOutlinedIcon /> },
        { id: "tags", label: "Tags", icon: <LocalOfferOutlinedIcon /> },
        { id: "lock", label: "Lock", icon: <LockOutlinedIcon /> },
        { id: "flag", label: "Flag", icon: <FlagOutlinedIcon /> },
        { id: "sensors", label: "Sensors", icon: <SensorsOutlinedIcon /> },
    ],
}
