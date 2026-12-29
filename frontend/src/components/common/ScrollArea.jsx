// mui components
import Box from "@mui/material/Box"

// A box that scrolls its content when it's taller than the space it has.
// Shared across the app; the scrollbar's look comes from the theme.
function ScrollArea({ label, children }) {
    return (
        <Box
            // A named area screen readers can announce
            role="region"
            aria-label={label}
            // Reachable with Tab, so keyboard users can scroll it with the arrow keys
            tabIndex={0}
            sx={[
                // Scrollbar look from the theme
                (theme) => theme.mixins.scrollbar,
                {
                    // Take the space left in its column, and scroll anything that doesn't fit
                    flexGrow: 1,
                    minHeight: 0,
                    overflowY: "auto",
                    // Keyboard focus: a green outline drawn just inside the edge, so it isn't clipped
                    "&:focus-visible": {
                        outline: (theme) => `${theme.shape.borderWidth}px solid ${theme.vars.palette.primary.main}`,
                        outlineOffset: (theme) => -theme.shape.borderWidth,
                    },
                },
            ]}
        >
            {children}
        </Box >
    )
}

export default ScrollArea
