/**
 * The info sidebar's tabs for each type of item (used as <InfoSidebar type="file" />).
 *
 * Adding a type:
 *     - Add a key with a list of tabs: { id, label, icon }.
 *     - id: used in code. label: shown in the tooltip and as the panel's heading.
 */
// mui icons
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined"

export const INFO_SIDEBAR_TABS = {
    file: [
        { id: "info", label: "Info", icon: <InfoOutlinedIcon /> },
    ],
}
