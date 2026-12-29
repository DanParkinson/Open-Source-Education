// mui components
import Box from "@mui/material/Box"
import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"

// hooks
import useIsPhone from "../../../hooks/useIsPhone"

// the views to switch between
import { FILE_VIEWS } from "../FilesViews"

/**
 * Switches between the Files page's views (All files, Your projects, Trash).
 *
 * Layout:
 *     - Wider screens: tabs, the chosen one filled (action.selected).
 *     - Phones: a dropdown styled like a chosen tab.
 *
 * Accessibility:
 *     - Both versions are named "File views".
 *     - Tabs use the arrow keys; the dropdown opens with Enter/Space and closes with Escape.
 *     - Tabs draw their focus outline inside (the tab row clips anything outside).
 *
 * Args:
 *     view: The chosen view's value.
 *     onChange: Called with the newly chosen view's value.
 *
 * Returns:
 *     The tabs, or the dropdown on phones.
 */
function FilesViewSwitcher({ view, onChange }) {
    const isPhone = useIsPhone()

    return (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
            {isPhone ? (
                <Select
                    variant="standard"
                    disableUnderline
                    inputProps={{ "aria-label": "File views" }}
                    value={view}
                    onChange={(event) => onChange(event.target.value)}
                    sx={{
                        // Looks like a selected tab
                        bgcolor: "action.selected",
                        borderRadius: 1,
                        px: 1,
                        typography: "small",
                        // Focus: green outline (Select isn't a button, so the theme's outline doesn't reach it)
                        "&.Mui-focused": {
                            outline: (theme) => `${theme.shape.borderWidth}px solid ${theme.vars.palette.primary.main}`,
                            outlineOffset: 2,
                        },
                        // Icon and text on one line,
                        "& .MuiSelect-select": {
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            py: 0.5,
                        },
                    }}
                >
                    {FILE_VIEWS.map((option) => (
                        <MenuItem key={option.value} value={option.value} sx={{
                            gap: 1,
                            mx: 0.5,
                            borderRadius: 1,
                            typography: "small",
                            "&:hover": {
                                bgcolor: "action.hover",
                            },
                            // Chosen option.
                            "&.Mui-selected, &.Mui-selected:hover": {
                                bgcolor: "action.selected",
                            },
                        }}>
                            {option.icon}
                            {option.label}
                        </MenuItem>
                    ))}
                </Select>
            ) : (
                <Tabs
                    value={view}
                    onChange={(event, newView) => onChange(newView)}
                    aria-label="File views"
                    sx={{
                        width: "fit-content",
                        mx: "auto",
                        minHeight: 0,
                        // Gap between the tabs
                        "& .MuiTabs-list": {
                            gap: 2,
                        },
                        // Each tab: smaller
                        "& .MuiTab-root": {
                            minHeight: 0,
                            minWidth: 0,
                            py: 0.5,
                            px: 1,
                            typography: "small",
                            borderRadius: 1,
                            // Faint fill on hover or keyboard focus
                            "&:hover, &.Mui-focusVisible": {
                                bgcolor: "action.hover",
                            },
                            // Chosen tab: stronger fill, stays on hover
                            "&.Mui-selected": {
                                bgcolor: "action.selected",
                            },
                            // Tabs sit in a box that hides overflow, so draw the focus outline inside the tab
                            "&.Mui-focusVisible": {
                                outlineOffset: (theme) => -theme.shape.borderWidth,
                            },
                        },
                        // No underline on the selected tab
                        "& .MuiTabs-indicator": {
                            display: "none",
                        },
                    }}
                >
                    {FILE_VIEWS.map((option) => (
                        <Tab
                            key={option.value}
                            value={option.value}
                            label={option.label}
                            icon={option.icon}
                            iconPosition="start"
                        />
                    ))}
                </Tabs>
            )
            }
        </Box>
    )
}

export default FilesViewSwitcher
