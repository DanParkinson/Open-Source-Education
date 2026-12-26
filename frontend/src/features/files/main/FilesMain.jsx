// mui components
import Box from "@mui/material/Box"

// components
import FilesSearchbar from "./FilesSearchbar"
import FilesQuickFilters from "./FilesQuickFilters"

function FilesMain({
    quickFiltersOpen,
    onHideQuickFilters,
    quickFilter,
    onQuickFilterChange
}) {
    return (
        // Layout: filter area on top, main content below
        <Box
            sx={{
                flexGrow: 1,
                mt: 1,
                mx: 2,
                display: "flex",
                flexDirection: "column",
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
                    overflow: "hidden",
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
                <FilesSearchbar />
            </Box>

            {/* Main content: the file table will go here */}
            <Box
                sx={{
                    flexGrow: 1,
                    bgcolor: "background.paper",
                    border: (theme) => theme.shape.borderWidth,
                    borderColor: "divider",
                    borderRadius: 1,
                    overflow: "hidden",
                    // Join the filter area while it's showing; rounded top when it's hidden
                    borderTopLeftRadius: (theme) => (quickFiltersOpen ? 0 : theme.shape.borderRadius),
                    borderTopRightRadius: (theme) => (quickFiltersOpen ? 0 : theme.shape.borderRadius),
                }}
            />
        </Box>
    )
}

export default FilesMain
