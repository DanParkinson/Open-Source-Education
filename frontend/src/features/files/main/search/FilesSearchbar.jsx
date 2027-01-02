// mui components
import Box from "@mui/material/Box"
import InputBase from "@mui/material/InputBase"

// mui icons
import SearchIcon from "@mui/icons-material/Search"

// hooks
import useIsPhone from "../../../../hooks/useIsPhone"

/**
 * The Files page's search bar. It only reports what's typed; searchFiles finds the matches.
 *
 * Layout:
 *     - A pill: a "Search" label part, a line, then the search box.
 *     - Hover or typing: the outline, the line and the label turn green.
 *     - Phones: the label part shows only the icon.
 *
 * Accessibility:
 *     - In a search landmark (role="search").
 *     - The box is named "Search files"; the placeholder is only a hint.
 *
 * Args:
 *     value: The text in the search box.
 *     onChange: Called with the new text as the user types.
 *
 * Returns:
 *     The search bar.
 */
function FilesSearchbar({ value, onChange }) {
    // For icon / text shortening
    const isPhone = useIsPhone()
    return (
        <Box
            // Search landmark: screen readers can list it and jump straight to it
            role="search"
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                bgcolor: "background.default",
                // Space between the panel's edge and its content
                px: isPhone ? 0 : 2,
                py: 1,
                // White search field on the eggshell
                "& .MuiOutlinedInput-root": {
                    bgcolor: "background.paper",
                },
            }}
        >
            {/* One outline around the label and the input */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "stretch",
                    flexGrow: 1,
                    bgcolor: "background.paper",
                    border: (theme) => theme.shape.borderWidth,
                    borderColor: "divider",
                    borderRadius: "999px",
                    // Clip the label's fill to the rounded corners
                    overflow: "hidden",
                    // Hovered or typing in it: green outline, green dividing line, green label
                    "&:hover, &:focus-within": {
                        borderColor: "primary.main",
                        "& .search-label": {
                            bgcolor: "action.hover",
                            borderColor: "primary.main",
                        },
                    },
                }}
            >
                {/* Label part: not part of what you type */}
                <Box
                    className="search-label"
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 0.5,
                        // Phones: narrow, just room for the icon and the rounded end
                        pl: isPhone ? 1.5 : 5,
                        pr: isPhone ? 1 : 5,
                        color: "text.secondary",
                        typography: "small",
                        // Line between the label and the input
                        borderRight: (theme) => theme.shape.borderWidth,
                        borderColor: "divider",
                    }}
                >
                    <SearchIcon />
                    {!isPhone && "Search"}
                </Box>

                <InputBase
                    type="search"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder="File or folder name"
                    inputProps={{ "aria-label": "Search files" }}
                    sx={{ flexGrow: 1, px: 1.5, py: 0.5 }}
                />
            </Box>
        </Box >
    )
}

export default FilesSearchbar
