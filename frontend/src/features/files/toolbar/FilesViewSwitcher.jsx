// mui components
import Box from "@mui/material/Box"
import Tabs from "@mui/material/Tabs"
import Tab from "@mui/material/Tab"
import Select from "@mui/material/Select"
import MenuItem from "@mui/material/MenuItem"
import useMediaQuery from "@mui/material/useMediaQuery"

// the views to switch between
import { FILE_VIEWS } from "../FilesViews"

function FilesViewSwitcher({ view, onChange }) {
    const isPhone = useMediaQuery((theme) => theme.breakpoints.down("sm"), { noSsr: true })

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
                        bgcolor: "green.200",
                        borderRadius: 1,
                        px: 1,
                        typography: "small",
                        // Keyboard focus: a shade darker
                        "&.Mui-focused": {
                            bgcolor: "green.300",
                        },
                        // Icon and text on one line, same height as a tab
                        "& .MuiSelect-select": {
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            py: 1,
                        },
                    }}
                >
                    {FILE_VIEWS.map((option) => (
                        <MenuItem key={option.value} value={option.value} sx={{
                            gap: 1,
                            mx: 0.5,
                            borderRadius: 1,
                            typography: "small",
                            "&:hover, &.Mui-focusVisible, &.Mui-selected, &.Mui-selected:hover": {
                                bgcolor: "green.200",
                            },
                            // Keyboard focus: a shade darker
                            "&.Mui-focusVisible": {
                                bgcolor: "green.300",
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
                            py: 1,
                            px: 1,
                            typography: "small",
                            borderRadius: 1,
                            "&:hover, &.Mui-focusVisible, &.Mui-selected": {
                                bgcolor: "green.200",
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
