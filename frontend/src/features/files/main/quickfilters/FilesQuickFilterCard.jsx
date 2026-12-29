// mui components
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Radio from "@mui/material/Radio"

/**
 * One quick filter card: icon, title and description, with a radio to choose it.
 *
 * Behaviour:
 *     - The whole card is a <label>, so clicking anywhere chooses the radio.
 *     - Hover: green border and faint fill. Keyboard focus: faint fill on the whole card.
 *     - Chosen: dark green border (and the filled radio, so it's not colour alone).
 *     - Must sit inside a RadioGroup (FilesQuickFilters).
 *
 * Accessibility:
 *     - The radio is named by the title and described by the description.
 *     - Title and description are spans: headings and paragraphs aren't allowed inside a label.
 *
 * Args:
 *     id: The filter's id, used as the radio's value.
 *     icon: The filter's icon element.
 *     title: The filter's name.
 *     description: One line saying what it shows.
 *
 * Returns:
 *     The card.
 */
function FilesQuickFilterCard({ id, icon, title, description }) {
    // Links the description to the radio, so screen readers read it after the name
    const descriptionId = `quick-filter-${id}-description`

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
                // Hover: light green border and faint fill
                "&:hover": {
                    borderColor: "primary.light",
                    bgcolor: "action.hover",
                },
                // Keyboard focus on the radio: faint fill on the whole card
                "&:has(.Mui-focusVisible)": {
                    bgcolor: "action.hover",
                },
                // Chosen filter: green border (after hover, so it wins when both apply)
                "&:has(.Mui-checked)": {
                    borderColor: "primary.main",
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
                    slotProps={{ input: { "aria-label": title, "aria-describedby": descriptionId } }}
                />
            </Box>

            <Typography id={descriptionId} variant="small" component="span" color="text.secondary" sx={{ display: "block" }}>
                {description}
            </Typography>
        </Box>
    )
}

export default FilesQuickFilterCard
