// react
import { useEffect, useRef } from "react"

// mui components
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import Button from "@mui/material/Button"
import RadioGroup from "@mui/material/RadioGroup"

// mui functions
import Collapse from "@mui/material/Collapse"
import { useTheme } from "@mui/material/styles"

// mui icons
import HistoryIcon from "@mui/icons-material/History"
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined"
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined"

//components
import FilesQuickFilterCard from "./FilesQuickFilterCard"

// constants
import { QUICK_FILTERS_ID, QUICK_FILTERS_HEADING_ID } from "./FilesQuickFiltersConstants"

// The quick filters, shown as cards
const QUICK_FILTERS = [
    { id: "recent", icon: <HistoryIcon />, title: "Recent", description: "Files changed in the last 7 days" },
    { id: "starred", icon: <StarBorderOutlinedIcon />, title: "Starred", description: "Files you've starred" },
    { id: "lessons", icon: <DescriptionOutlinedIcon />, title: "Lesson plans", description: "Your lesson plan documents" },
]

/**
 * The quick filters: a section of cards, one per common filter (Recent, Starred, Lesson plans).
 *
 * Behaviour:
 *     - Slides open and shut (Collapse); Hide closes it, the toolbar's Quick filters button opens it.
 *     - Choosing a card chooses its filter; clicking the chosen card again clears it.
 *     - Hide gets focus when the section opens (the toolbar button disappears), but not on page load.
 *     - Phones: one card per row.
 *
 * Accessibility:
 *     - A region named by its h2 "Quick filters"; its id is QUICK_FILTERS_ID for aria-controls.
 *     - Hide: aria-controls the section, aria-expanded.
 *     - The cards are a radio group named "Quick filters" (arrow keys move between them).
 *
 * Args:
 *     open: Whether the section is showing.
 *     onHide: Hides the section.
 *     selected: The chosen filter's id, or null.
 *     onSelect: Called with the chosen filter's id, or null when cleared.
 *
 * Returns:
 *     The quick filters section.
 */
function FilesQuickFilters({ open, onHide, selected, onSelect }) {
    const theme = useTheme()
    // The Hide button, so we can focus it
    const hideButtonRef = useRef(null)
    // Were the quick filters open last time? Starts as they are now, so page load doesn't count
    const wasOpen = useRef(open)

    // Just shown (closed → open): the toolbar's Quick filters button disappeared, so move focus to Hide
    useEffect(() => {
        if (!wasOpen.current && open) {
            hideButtonRef.current.focus()
        }
        wasOpen.current = open
    }, [open])

    return (
        // Slides the whole section up and down
        <Collapse in={open} timeout={theme.transitions.duration.shortest}>
            <Box
                component="section"
                id={QUICK_FILTERS_ID}
                // Named by its heading, so screen readers announce "Quick filters, region"
                aria-labelledby={QUICK_FILTERS_HEADING_ID}
                sx={{
                    bgcolor: "background.default",
                    borderRadius: 1,
                    px: 2,
                    pt: 1,
                }}
            >
                {/* Header: title on the left, Hide on the right */}
                <Box
                    sx={{
                        display: "flex",
                        // Push the title and Hide to opposite ends
                        justifyContent: "space-between",
                        alignItems: "center",
                        pb: 1,
                    }}
                >
                    <Typography id={QUICK_FILTERS_HEADING_ID} variant="small" component="h2">
                        Quick filters
                    </Typography>

                    {/* Hides this whole section (the toolbar shows it again) */}
                    <Button
                        size="small"
                        onClick={onHide}
                        aria-controls={QUICK_FILTERS_ID}
                        aria-expanded={open}
                        ref={hideButtonRef}
                        sx={{
                            borderRadius: 1,
                            // Faint fill on hover and keyboard focus
                            "&:hover, &.Mui-focusVisible": {
                                bgcolor: "action.hover",
                            },
                        }}
                    >
                        Hide
                    </Button>
                </Box>
                {/* The cards as one radio group: three equal columns, stacked on phones */}
                <RadioGroup
                    value={selected}
                    onChange={(event, newFilter) => onSelect(newFilter)}
                    // Clicking the chosen filter again clears it
                    onClick={(event) => {
                        if (event.target.value === selected) {
                            onSelect(null)
                        }
                    }}
                    aria-label="Quick filters"
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                        gap: 2,
                    }}
                >
                    {QUICK_FILTERS.map((filter) => (
                        <FilesQuickFilterCard
                            key={filter.id}
                            id={filter.id}
                            icon={filter.icon}
                            title={filter.title}
                            description={filter.description}
                        />
                    ))}
                </RadioGroup>
            </Box >
        </Collapse >
    )
}

export default FilesQuickFilters
