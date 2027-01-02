// React
import { useState } from "react"

// mui components
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"

// components
import FilesSearchbar from "./search/FilesSearchbar"
import FilesQuickFilters from "./quickfilters/FilesQuickFilters"
import FilesFilterPanel from "./filters/FilesFilterPanel"
import FilesTable from "./table/FilesTable"
import ScrollArea from "../../../components/common/ScrollArea"

// hooks
import useIsPhone from "../../../hooks/useIsPhone"

// functions
import searchFiles from "./search/searchFiles"
import filterFiles from "./filters/filterFiles"

// sample data (until Django sends the real filters)
import { SAMPLE_FILTER_SECTIONS } from "../../../sampleData/FilterSections"
import { SAMPLE_FILE_ROWS } from "../../../sampleData/FileRows"

/**
 * The Files page's main area: quick filters and search on top, the white content box below.
 *
 * Layout:
 *     - Filter area (quick filters + search): its border only shows while the quick filters do,
 *       and it joins the white box below (square corners where they meet).
 *     - White box: the filter panel's column on the left, the files table fills the rest.
 *     - Filter column: 240px open (full width on phones), 48px collapsed (40px on phones).
 *     - Boxes use minHeight: 0 and overflow: "clip" so only the panel and the table scroll (MainLayout's rules).
 *
 * State:
 *     - filtersOpen: whether the filter panel is open; starts collapsed on phones.
 *       Kept here because it's layout; what's ticked and the active file live in FilesPage.
 *
 * Data:
 *     - Filter sections come from SAMPLE_FILTER_SECTIONS until Django sends real ones.
 *     - Table rows come from SAMPLE_FILE_ROWS, also until then; the search and filters narrow them.
 *     - None left: "No matches".
 * Args:
 *     quickFiltersOpen: Whether the quick filters are showing.
 *     onHideQuickFilters: Hides the quick filters.
 *     quickFilter: The chosen quick filter's id, or null.
 *     onQuickFilterChange: Called with the newly chosen quick filter (or null).
 *     selectedFilters: Ticked filters, one list per section.
 *     onFiltersChange: Called with (sectionId, values) when a section's ticks change.
 *     onClearFilters: Unticks every filter.
 *     selectedFileId: The active file's id, or null.
 *     searchText: What's typed in the search box.
 *     onSearchChange: Called with the new text as the user types.
 *     onFileSelect: Called with a file's id when its row is clicked.
 *
 * Returns:
 *     The main area.
 */
function FilesMain({
    quickFiltersOpen,
    onHideQuickFilters,
    quickFilter,
    onQuickFilterChange,
    selectedFilters,
    onFiltersChange,
    onClearFilters,
    selectedFileId,
    onFileSelect,
    searchText,
    onSearchChange,
}) {
    // Is the filter panel open?,
    // Start collapsed on phones, where it would cover the content
    const isPhone = useIsPhone()
    const [filtersOpen, setFiltersOpen] = useState(!isPhone)
    // Only the files that match both the search and the ticked filters
    const foundFiles = searchFiles(SAMPLE_FILE_ROWS, searchText)
    const files = filterFiles(foundFiles, selectedFilters)

    return (
        // Layout: filter area on top, main content below
        <Box
            sx={{
                flexGrow: 1,
                mt: 1,
                mx: 2,
                display: "flex",
                flexDirection: "column",
                // Allowed to shrink to the space left, instead of growing with the filter panel
                minHeight: 0,
            }}
        >
            {/* Filter area: quick filters + search. */}
            <Box
                sx={{
                    bgcolor: "background.default",
                    border: (theme) => theme.shape.borderWidth,
                    // borders only show when quick filters show
                    borderColor: quickFiltersOpen ? "divider" : "transparent",
                    borderRadius: 1,
                    // Clip what doesn't fit, but never let the browser scroll this box (it would hide the search bar)
                    overflow: "clip",
                    // Fade the border at the same speed as the slide
                    transition: (theme) =>
                        theme.transitions.create("border-color", {
                            duration: theme.transitions.duration.shortest,
                        }),
                    // The white box's top border is the line between them
                    borderBottom: 0,
                    // Square corners where it meets the white box
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                }}
            >
                <FilesQuickFilters
                    open={quickFiltersOpen}
                    onHide={onHideQuickFilters}
                    selected={quickFilter}
                    onSelect={onQuickFilterChange}

                />
                <FilesSearchbar value={searchText} onChange={onSearchChange} />
            </Box>

            {/* Main content: filter panel on the left, files table on the right */}
            <Box
                sx={{
                    flexGrow: 1,
                    display: "flex",
                    bgcolor: "background.paper",
                    border: (theme) => theme.shape.borderWidth,
                    borderColor: "divider",
                    borderRadius: 1,
                    // Allowed to shrink to the space left
                    minHeight: 0,
                    // Clip what doesn't fit, but never let the browser scroll this box (it would hide the search bar)
                    overflow: "clip",
                    // Join the filter area while it's showing; rounded top when it's hidden
                    borderTopLeftRadius: (theme) => (quickFiltersOpen ? 0 : theme.shape.borderRadius),
                    borderTopRightRadius: (theme) => (quickFiltersOpen ? 0 : theme.shape.borderRadius),
                }}
            >
                {/* Left column: fixed width, line on its right */}
                <Box
                    sx={{
                        // Open: fills the box on phones,
                        // Closed: just the expand button (thinner on phones)
                        width: filtersOpen ? { xs: "100%", sm: 240 } : { xs: 40, sm: 48 },
                        // Keep its width when the content next to it is wide
                        flexShrink: 0,
                        borderRight: (theme) => theme.shape.borderWidth,
                        borderColor: "divider",
                        // Slide between the two widths
                        transition: (theme) =>
                            theme.transitions.create("width", {
                                duration: theme.transitions.duration.shortest,
                            }),
                        // Hide anything wider than the column while it slides.
                        // Clip, not hidden: the browser can't scroll this box (it would hide the search bar)
                        overflow: "clip",
                    }}
                >
                    <FilesFilterPanel
                        open={filtersOpen}
                        onToggle={() => setFiltersOpen(!filtersOpen)}
                        sections={SAMPLE_FILTER_SECTIONS}
                        selectedFilters={selectedFilters}
                        onFiltersChange={onFiltersChange}
                        onClear={onClearFilters}
                    />
                </Box>
                {/* The table: takes the rest of the width */}
                <ScrollArea label="Files list">
                    <FilesTable
                        rows={files}
                        selectedId={selectedFileId}
                        onSelect={onFileSelect}
                    />
                    {/* Always drawn, so screen readers notice when the message appears in it */}
                    <Box role="status">
                        {files.length === 0 && (
                            <Typography variant="small" sx={{ color: "text.secondary", p: 2 }}>
                                No matches
                            </Typography>
                        )}
                    </Box>
                </ScrollArea>
            </Box>
        </Box>
    )
}

export default FilesMain
