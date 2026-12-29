// mui components
import Box from "@mui/material/Box"
import Divider from "@mui/material/Divider"
import Typography from "@mui/material/Typography"

/**
 * The bar across the top of a page: the page's icon, a divider, and its name.
 *
 * Layout:
 *     - Full width, 64px tall, white with a line underneath.
 *     - The icon shows large (iconSize.large).
 *
 * Accessibility:
 *     - A header landmark, and the title is the page's h1.
 *     - Use it once per page, at the top, so each page has exactly one h1.
 *
 * Args:
 *     icon: The page's icon element, e.g. <FolderOutlinedIcon />.
 *     title: The page's name, shown as its h1.
 *
 * Returns:
 *     The page header.
 */

function PageHeader({ icon, title }) {
    return (
        <Box
            component="header"
            sx={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                bgcolor: "background.paper",
                borderBottom: (theme) => theme.shape.borderWidth,
                borderColor: "divider",
                height: 64,
                gap: 1,
                p: 2,
                "& .MuiSvgIcon-root": {
                    fontSize: (theme) => theme.iconSize.large,
                },
            }}
        >
            {/* Page icon */}
            {icon}

            {/* Divider between icon and page name */}
            <Divider
                orientation="vertical"
                flexItem sx={{
                    borderRightWidth: (theme) => theme.shape.borderWidth,
                    borderColor: "secondary.main"
                }} />
            <Typography variant="h5" component="h1">
                {title}
            </Typography>
        </Box>
    )
}

export default PageHeader
