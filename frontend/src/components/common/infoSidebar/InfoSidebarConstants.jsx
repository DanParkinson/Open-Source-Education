/**
 * Info sidebar sizes, in px.
 *
 * Used by:
 *     - InfoSidebar.
 *     - The totals include the sidebar's left border (theme.shape.borderWidth).
 */
import theme from "../../../theme"

// Info sidebar sizes (px)
export const INFO_TAB_BAR_WIDTH = 40
export const INFO_PANEL_WIDTH = 320

// Total widths, including the left border
export const INFO_SIDEBAR_WIDTH_OPEN =
    theme.shape.borderWidth + INFO_TAB_BAR_WIDTH + INFO_PANEL_WIDTH
export const INFO_SIDEBAR_WIDTH_CLOSED =
    theme.shape.borderWidth + INFO_TAB_BAR_WIDTH
