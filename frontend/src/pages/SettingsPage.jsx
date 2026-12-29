import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined"
import PageHeader from "../components/common/PageHeader"

/**
 * Settings page (placeholder: just its PageHeader for now).
 *
 * Returns:
 *     The page header.
 */
function SettingsPage() {
    return (
        <PageHeader icon={<SettingsOutlinedIcon />} title="Settings" />
    )
}

export default SettingsPage
