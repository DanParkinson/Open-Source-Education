import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined"
import PageHeader from "../components/common/PageHeader"

/**
 * Profile page (placeholder: just its PageHeader for now).
 *
 * Returns:
 *     The page header.
 */
function ProfilePage() {
    return (
        <PageHeader icon={<PersonOutlinedIcon />} title="Profile" />
    )
}

export default ProfilePage
