// mui components
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Radio from "@mui/material/Radio"

function FilesQuickFilterCard({ id, icon, title, description }) {
    return (
        <Box
            component="label"
            sx={{
                px: 1,
                pb: 1,
                border: (theme) => theme.shape.borderWidth,
                bgcolor: "background.paper",
                borderColor: "divider",
                borderRadius: 1,
                // The whole card chooses the filter
                cursor: "pointer",
                // Chosen filter: green border
                "&:has(.Mui-checked)": {
                    borderColor: "primary.main",
                },
                // Hover: light green border
                "&:hover": {
                    borderColor: "primary.light",
                },
                // Keyboard focus: pale green fill
                "&:has(.Mui-focusVisible)": {
                    bgcolor: "green.50",
                },
            }}
        >
            {/* Top row: icon + title on the left, Apply on the right */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography
                    variant="medium"
                    component="span"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        // Small icon
                        "& .MuiSvgIcon-root": {
                            fontSize: (theme) => theme.iconSize.small,
                        },
                    }}

                >
                    {icon}
                    {title}
                </Typography>

                {/* Choose this filter */}
                <Radio
                    value={id}
                    size="small"
                    slotProps={{ input: { "aria-label": title } }}
                />
            </Box>

            <Typography variant="small" component="span" color="text.secondary" sx={{ display: "block" }}>
                {description}
            </Typography>
        </Box>
    )
}

export default FilesQuickFilterCard
