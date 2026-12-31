// mui components
import Box from "@mui/material/Box"

/**
 * A box that scrolls its content when it's taller than the space it has.
 *
 * Using it:
 *     - Put it in a flex column: it fills the space left (flexGrow: 1).
 *     - Every flex box above it needs minHeight: 0, or it grows instead of scrolling
 *       (see MainLayout's page layout rules).
 *     - e.g. the filter panel's options: <ScrollArea label="Filter options">.
 *
 * Behaviour:
 *     - Thin scrollbar, always visible when there's something to scroll (theme.mixins.scrollbar)..
 *
 * Accessibility:
 *     - A region named by `label`, so screen readers announce it.
 *     - Reachable with Tab, so keyboard users can scroll it with the arrow keys.
 *     - Keyboard focus: green outline drawn inside the edge (not clipped).
 *
 * Args:
 *     label: The area's name for screen readers, e.g. "Filter options".
 *     children: The content to scroll.
 *
 * Returns:
 *     The scrolling region.
 */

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
