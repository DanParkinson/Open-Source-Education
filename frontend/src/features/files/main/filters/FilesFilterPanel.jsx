// mui components
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"

// mui icons
import AddIcon from "@mui/icons-material/Add"

// components
import FilesFilterHeader from "./FilesFilterHeader"
import FilesFilterSection from "./FilesFilterSection"
import ScrollArea from "../../../../components/common/ScrollArea"

function FilesFilterPanel({
    open = true,
    onClear, onToggle,
    sections = [],
    selectedFilters = {},
    onFiltersChange,
}) {
    // How many options are ticked, across every section
    const appliedCount = Object.values(selectedFilters).flat().length
    return (
        // named area outer shell
        <Box
            component="section"
            aria-labelledby="files-filter-heading"
            sx={{
                // Full height of the filter column: header on top, scroll area fills the rest
                display: "flex",
                flexDirection: "column",
                height: "100%",
            }}
        >
            <FilesFilterHeader
                open={open}
                appliedCount={appliedCount}
                onClear={onClear}
                onToggle={onToggle}
            />
            {/* One section per filter, only while the panel is open */}
            {/* Only while open: the sections, then Add filters at the bottom */}
            {open && (
                <ScrollArea label="Filter options">
                    {sections.map((section) => (
                        <FilesFilterSection
                            key={section.id}
                            section={section}
                            // This section's ticked values (none yet if it has no entry)
                            selected={selectedFilters[section.id] ?? []}
                            // Tell the parent which section changed, and its new list
                            onChange={(values) => onFiltersChange(section.id, values)}
                        />
                    ))}

                    {/* Less-used filters (no action yet) */}
                    <Box sx={{ px: 2, py: 1 }}>
                        <Button
                            variant="outlined"
                            fullWidth
                            size="small"
                            startIcon={<AddIcon />}
                            sx={{
                                borderRadius: 1,
                                // Resting: grey, like the panel's lines and quiet text
                                color: "text.secondary",
                                borderColor: "divider",
                                // Hover and keyboard focus: green border, words and a faint fill
                                "&:hover, &.Mui-focusVisible": {
                                    color: "primary.main",
                                    borderColor: "primary.main",
                                    bgcolor: "action.hover",
                                },
                            }}
                        >
                            Add filters
                        </Button>
                    </Box>
                </ScrollArea >
            )}


        </Box>
    )
}

export default FilesFilterPanel
