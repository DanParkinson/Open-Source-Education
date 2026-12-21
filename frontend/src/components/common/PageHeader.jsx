// mui components
import Box from "@mui/material/Box"
import Divider from "@mui/material/Divider"
import Typography from "@mui/material/Typography"



function PageHeader({ icon, title }) {
    return (
        <Box
            component="header"
            sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                bgcolor: "background.paper",
                borderBottom: 2,
                borderColor: "divider",
                height: 64,
                gap: 1,
                p: 2,
            }}
        >
            {/* Page icon */}
            {icon}

            {/* Divider between icon and page name */}
            <Divider orientation="vertical" flexItem sx={{ borderRightWidth: 2, borderColor: "secondary.main" }} />

            <Typography variant="h5" component="h1">
                {title}
            </Typography>
        </Box>
    )
}

export default PageHeader
