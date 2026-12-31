// mui components
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import IconButton from "@mui/material/IconButton"

// mui icons
import FilterListIcon from "@mui/icons-material/FilterList"
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft"
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight"


// Hidden from sight, still read out by screen readers
const VISUALLY_HIDDEN = {
    position: "absolute",
    width: "1px",
    height: "1px",
    overflow: "hidden",
    clip: "rect(0 0 0 0)",
    whiteSpace: "nowrap",
}

// Header buttons: faint fill on hover and keyboard focus, like Hide and the tabs
const HEADER_BUTTON_SX = {
    borderRadius: 1,
    "&:hover, &.Mui-focusVisible": {
        bgcolor: "action.hover",
    },
}

/**
 * The filter panel's header: filter icon, "Filters", the count, Clear and the collapse button.
 *
 * Behaviour:
 *     - Clear is disabled while nothing is ticked.
 *     - Closed: only the expand button shows, centred in the narrow column.
 *     - The collapse button stays in place and changes its name, so focus isn't lost.
 *
 * Accessibility:
 *     - "Filters" is the h2 that names the panel; while closed it's hidden from sight, not removed.
 *     - The count is read out as "N filters applied" (the words are visually hidden).
 *     - The toggle is named "Collapse filters" or "Expand filters".
 *
 * Args:
 *     open: Whether the panel is open.
 *     appliedCount: How many filters are ticked, across all sections.
 *     onClear: Unticks every filter.
 *     onToggle: Opens or closes the panel.
 *
 * Returns:
 *     The header row.
 */
function FilesFilterHeader({
    open,
    appliedCount,
    onClear,
    onToggle
}) {
    return (
        //Header: icon + title + count, line underneath
        < Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                height: "48px",
                // Closed: no side padding, button in the middle of the strip
                px: open ? 1 : 0,
                justifyContent: open ? "flex-start" : "center",
                borderBottom: (theme) => theme.shape.borderWidth,
                borderColor: "divider",
            }
            }
        >
            {open && <FilterListIcon sx={{ fontSize: (theme) => theme.iconSize.small }} />}
            {/* Always there so the panel keeps its name; hidden from sight when closed */}
            <Typography
                id="files-filter-heading"
                variant="medium"
                component="h2"
                sx={open ? undefined : VISUALLY_HIDDEN}
            >
                Filters
            </Typography>
            {/* Count pill: the number shows, the words are for screen readers */}
            {
                open && (
                    <Typography
                        variant="small"
                        component="span"
                        sx={{
                            px: 0.75,
                            bgcolor: "action.selected",
                            borderRadius: "999px",
                        }}
                    >
                        {appliedCount}
                        <Box component="span" sx={VISUALLY_HIDDEN}> filters applied</Box>
                    </Typography>
                )
            }
            {/* Right side: Clear + toggle, pushed to the end */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, ml: open ? "auto" : 0 }}>
                {open && (
                    <Button
                        size="small"
                        onClick={onClear}
                        // Nothing to clear yet
                        disabled={appliedCount === 0}
                        sx={[HEADER_BUTTON_SX, { minWidth: 0 }]}
                    >
                        Clear
                    </Button>
                )}
                {/* One button for both: stays in place, so focus isn't lost */}
                <IconButton
                    size="small"
                    color="primary"
                    onClick={onToggle}
                    aria-label={open ? "Collapse filters" : "Expand filters"}
                    sx={HEADER_BUTTON_SX}
                >
                    {open
                        ? <KeyboardDoubleArrowLeftIcon sx={{ fontSize: (theme) => theme.iconSize.small }} />
                        : <KeyboardDoubleArrowRightIcon sx={{ fontSize: (theme) => theme.iconSize.small }} />}
                </IconButton>
            </Box>
        </Box >
    )
}

export default FilesFilterHeader
