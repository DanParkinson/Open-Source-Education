// react
import { useEffect, useRef } from "react"

// mui components
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import IconButton from "@mui/material/IconButton"
import FilterListIcon from "@mui/icons-material/FilterList"

// components
import FilesViewSwitcher from "./FilesViewSwitcher"
import FilesPath from "./FilesPath"

// mui icons
import AddIcon from "@mui/icons-material/Add"

//hooks
import useIsPhone from "../../../hooks/useIsPhone"

// constants
import { QUICK_FILTERS_ID } from "../main/quickfilters/FilesQuickFiltersConstants"

// Quick filters button: faint fill on hover and keyboard focus
const QUICK_FILTERS_BUTTON_SX = {
    borderRadius: 1,
    "&:hover, &.Mui-focusVisible": {
        bgcolor: "action.hover",
    },
}

// A quick filter is active: stronger fill, also on hover and focus
const QUICK_FILTERS_ACTIVE_SX = {
    bgcolor: "action.selected",
    "&:hover, &.Mui-focusVisible": {
        bgcolor: "action.selected",
    },
}

// New button: green fill (white text on primary.light was too faint), darker on hover and keyboard focus
const NEW_BUTTON_SX = {
    borderRadius: 1,
    bgcolor: "primary.main",
    color: "primary.contrastText",
    "&:hover, &.Mui-focusVisible": {
        bgcolor: "primary.dark",
    },
    // Disabled (no action yet): grey, like any disabled button (the icon version needs it set)
    "&.Mui-disabled": {
        bgcolor: "action.disabledBackground",
        color: "action.disabled",
    },
}

/**
 * The Files page's toolbar.
 *
 * Layout:
 *     - Row 1: the view switcher, centred.
 *     - Row 2: the file path on the left; Quick filters and New on the right.
 *
 * Quick filters button:
 *     - Only shows while the quick filters are hidden, and shows them again.
 *     - Stronger fill while a quick filter is chosen.
 *     - Gets focus when the quick filters are hidden (Hide disappears), but not on page load.
 *
 * New button:
 *     - Disabled until it does something.
 *
 * Phones:
 *     - Quick filters and New are icon-only buttons.
 *
 * Accessibility:
 *     - Quick filters: aria-controls the quick filters section, aria-expanded="false".
 *     - Icon-only buttons are named with aria-label.
 *
 * Args:
 *     view: The chosen view.
 *     onViewChange: Called with the newly chosen view.
 *     quickFiltersOpen: Whether the quick filters are showing.
 *     onShowQuickFilters: Shows the quick filters again.
 *     quickFilterActive: Whether a quick filter is chosen.
 *
 * Returns:
 *     The toolbar.
 */
function FilesToolbar({
    view,
    onViewChange,
    quickFiltersOpen,
    onShowQuickFilters,
    quickFilterActive
}) {
    // phones: buttons show icons only
    const isPhone = useIsPhone()
    // The Quick filters button (whichever version is showing), so we can focus it
    const quickFiltersButtonRef = useRef(null)
    // Were the quick filters open last time? Starts as they are now, so page load doesn't count
    const wasOpen = useRef(quickFiltersOpen)

    // Just hidden (open → closed): Hide disappeared, so move focus to this button
    useEffect(() => {
        if (wasOpen.current && !quickFiltersOpen) {
            quickFiltersButtonRef.current.focus()
        }
        wasOpen.current = quickFiltersOpen
    }, [quickFiltersOpen])

    return (
        <Box sx={{ pt: 1, mx: 2 }}>
            {/* Row 1: views (tabs, or a dropdown on phones) */}
            <FilesViewSwitcher view={view} onChange={onViewChange} />
            {/* Row 2: breadcrumb and new button */}
            <Box sx={{
                mt: 1,
                display: "flex",
                // Push the path and button to opposite ends
                justifyContent: "space-between",
                // Line up breadcrumb and button text
                alignItems: "center",
            }}
            >
                <FilesPath view={view} />
                {/* Right side: Quick filters (only while hidden) + New */}
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    {!quickFiltersOpen && (
                        isPhone ? (
                            // Phones: just the filter icon
                            <IconButton
                                size="small"
                                color="primary"
                                onClick={onShowQuickFilters}
                                aria-controls={QUICK_FILTERS_ID}
                                aria-expanded={quickFiltersOpen}
                                ref={quickFiltersButtonRef}
                                aria-label="Quick filters"
                                sx={[
                                    QUICK_FILTERS_BUTTON_SX,
                                    quickFilterActive && QUICK_FILTERS_ACTIVE_SX
                                ]}
                            >
                                <FilterListIcon />
                            </IconButton>
                        ) : (
                            <Button
                                size="small"
                                startIcon={<FilterListIcon />}
                                onClick={onShowQuickFilters}
                                aria-controls={QUICK_FILTERS_ID}
                                aria-expanded={quickFiltersOpen}
                                ref={quickFiltersButtonRef}
                                sx={[
                                    QUICK_FILTERS_BUTTON_SX,
                                    quickFilterActive && QUICK_FILTERS_ACTIVE_SX
                                ]}
                            >
                                Quick filters
                            </Button>
                        )
                    )}

                    {isPhone ? (
                        // Phones: just the icon. Disabled: no action yet
                        <IconButton size="small" aria-label="New" disabled sx={NEW_BUTTON_SX}>
                            <AddIcon />
                        </IconButton>
                    ) : (
                        <Button
                            variant="contained"
                            size="small"
                            // No action yet: disabled until New is built
                            disabled
                            startIcon={<AddIcon />}
                            sx={NEW_BUTTON_SX}
                        >
                            New
                        </Button>
                    )}
                </Box>

            </Box>
        </Box >
    )
}

export default FilesToolbar
