// React
import { useState } from "react"

// mui components
import Box from "@mui/material/Box"
import Typography from "@mui/material/Typography"
import FormControlLabel from "@mui/material/FormControlLabel"
import Checkbox from "@mui/material/Checkbox"
import Button from "@mui/material/Button"
import InputBase from "@mui/material/InputBase"
import IconButton from "@mui/material/IconButton"

// mui icons
import SearchIcon from "@mui/icons-material/Search"


// constants
import { VISIBLE_OPTIONS } from "./FilesFilterConstants"

/**
 * One filter section: its name, its options as checkboxes, and tools for long lists.
 *
 * Show more:
 *     - Long sections (more than VISIBLE_OPTIONS) show the first few, then Show more / Show less.
 *     - Short sections show everything, with no button.
 *
 * Search:
 *     - Long sections only: the search button next to the name opens a search box.
 *     - Typing shows matching options, ignoring capitals and spaces at the ends;
 *       Show more hides while searching. Nothing matches: "No matches".
 *     - Closing the search clears it, so nothing stays filtered out of sight.
 *
 * Ticks:
 *     - The parent keeps what's ticked (`selected`); ticking or unticking sends the new list.
 *     - Ticks survive Show more/less and searching, because they live in the parent.
 *     - Clear (only while something's ticked) sends an empty list.
 *
 * Accessibility:
 *     - The name is an h3; the checkboxes are a group named by it.
 *     - The search button and the Clear button say which section, e.g. "Search Exam board".
 *     - The search button and Show more say whether they're open (aria-expanded).
 *     - The search box gets focus when it opens.
 *
 * Args:
 *     section: One section from the data: { id, label, type, options } (see sampleData/FilterSections.jsx).
 *     selected: Optional. The values ticked in this section; defaults to none.
 *     onChange: Called with the section's new list of ticked values.
 *
 * Returns:
 *     The section, with a line underneath.
 */

function FilesFilterSection({ section, selected = [], onChange }) {
    // A different id for each section, so its group can point at its own heading
    const headingId = `filter-${section.id}-heading`
    // Showing every option, or just the first few?
    const [showAll, setShowAll] = useState(false)
    // What's typed in this section's search box
    const [searchText, setSearchText] = useState("")
    // Is the search box open?
    const [searchOpen, setSearchOpen] = useState(false)
    // Only long sections need the Show more button
    const hasMore = section.options.length > VISIBLE_OPTIONS
    // What's typed, tidied: no spaces at the ends, all lower case
    const search = searchText.trim().toLowerCase()
    const isSearching = search !== ""
    // Options whose label contains the search, ignoring capitals
    const matchingOptions = section.options.filter((option) =>
        option.label.toLowerCase().includes(search)
    )

    // Searching: every match. Otherwise: the first few, or all after Show more
    const shownOptions = isSearching
        ? matchingOptions
        : showAll ? section.options : section.options.slice(0, VISIBLE_OPTIONS)


    // Open or close the search box; closing also clears the search, so nothing stays filtered out of sight
    function handleSearchToggle() {
        if (searchOpen) {
            setSearchText("")
        }
        setSearchOpen(!searchOpen)
    }

    // Ticking adds the value to the list, unticking takes it out; the parent keeps the list
    function handleToggle(value) {
        if (selected.includes(value)) {
            onChange(selected.filter((chosen) => chosen !== value))
        } else {
            onChange([...selected, value])
        }
    }

    return (
        // One filter section: its name, then its options
        <Box sx={{
            py: 1,
            borderBottom: (theme) => theme.shape.borderWidth,
            borderColor: "divider",
        }}>
            {/* Heading row: name + search on the left, Clear pushed to the right */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, px: 2 }}>
                <Typography id={headingId} variant="medium" component="h3">
                    {section.label}
                </Typography>
                {hasMore && (
                    <IconButton
                        size="small"
                        onClick={handleSearchToggle}
                        aria-label={`Search ${section.label}`}
                        aria-expanded={searchOpen}
                    >
                        <SearchIcon sx={{ fontSize: (theme) => theme.iconSize.small }} />
                    </IconButton>
                )}
                {selected.length > 0 && (
                    <Button
                        size="small"
                        onClick={() => onChange([])}
                        // Says which section, so it's clear among several Clear buttons
                        aria-label={`Clear ${section.label}`}
                        // Pushed to the right end of the row
                        sx={{ minWidth: 0, ml: "auto" }}
                    >
                        Clear
                    </Button>
                )}
            </Box>
            {/* Search this section's options (long sections only) */}
            {searchOpen && (
                <InputBase
                    autoFocus
                    type="search"
                    placeholder="Search"
                    value={searchText}
                    onChange={(event) => setSearchText(event.target.value)}
                    inputProps={{ "aria-label": `Search ${section.label}` }}
                    sx={{
                        display: "flex",
                        mx: 2,
                        my: 0.5,
                        px: 1,
                        typography: "small",
                        border: (theme) => theme.shape.borderWidth,
                        borderColor: "divider",
                        borderRadius: 1,
                        // Typing in it: green outline, like the main search bar
                        "&.Mui-focused": {
                            borderColor: "primary.main",
                        },
                    }}
                />
            )}
            {/* The options: one checkbox each, stacked */}
            <Box
                role="group"
                aria-labelledby={headingId}
                sx={{ display: "flex", flexDirection: "column" }}
            >
                {shownOptions.map((option) => (
                    <FormControlLabel
                        key={option.value}
                        control={
                            <Checkbox
                                size="small"
                                checked={selected.includes(option.value)}
                                onChange={() => handleToggle(option.value)}
                                // Less padding around the box: shorter rows
                                sx={{ p: 0.5 }}
                            />
                        }
                        label={<Typography variant="small">{option.label}</Typography>}
                        // Words first, checkbox after
                        labelPlacement="start"
                        sx={{
                            // Words on the left, checkbox pushed to the right end
                            justifyContent: "space-between",
                            // Hover or keyboard focus: faint fill
                            "&:hover, &:has(.Mui-focusVisible)": {
                                bgcolor: "action.hover",
                            },
                            // Ticked: stronger fill (comes after hover, so it wins when both apply)
                            "&:has(.Mui-checked)": {
                                bgcolor: "action.selected",
                            },
                            // Fill runs the full width of the panel; words keep the same indent as the heading
                            px: 2,
                            mx: 0,
                        }}
                    />
                ))}
                {/* Searched, but nothing fits */}
                {isSearching && matchingOptions.length === 0 && (
                    <Typography variant="small" color="text.secondary" sx={{ px: 2, py: 0.5 }}>
                        No matches
                    </Typography>
                )}
                {/* One button for both: its words change, so focus stays on it */}
                {hasMore && !isSearching && (
                    <Button
                        size="small"
                        onClick={() => setShowAll(!showAll)}
                        aria-expanded={showAll}
                        sx={{ alignSelf: "flex-start", mx: 1 }}
                    >
                        {showAll ? "Show less" : "Show more"}
                    </Button>
                )}
            </Box>

        </Box>
    )
}

export default FilesFilterSection
