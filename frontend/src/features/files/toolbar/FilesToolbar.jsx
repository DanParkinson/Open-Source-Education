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

// New button: light green fill, darker on hover and keyboard focus
const NEW_BUTTON_SX = {
    borderRadius: 1,
    bgcolor: "primary.light",
    color: "primary.contrastText",
    "&:hover, &.Mui-focusVisible": {
        bgcolor: "primary.main",
    },
}

function FilesToolbar({
    view,
    onViewChange,
    quickFiltersOpen,
    onShowQuickFilters,
    quickFilterActive
}) {
    // phones: buttons show icons only
    const isPhone = useIsPhone()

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
                                aria-controls="quick-filters"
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
                                aria-controls="quick-filters"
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
                        // Phones: just the icon
                        <IconButton size="small" aria-label="New" sx={NEW_BUTTON_SX}>
                            <AddIcon />
                        </IconButton>
                    ) : (
                        <Button
                            variant="contained"
                            size="small"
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
