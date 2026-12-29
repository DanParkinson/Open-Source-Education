import theme from "../../theme"

/**
 * Sidebar sizes, in px.
 *
 * Constants:
 *     - SIDEBAR_WIDTH_OPEN: the sidebar's width when open (wider screens).
 *     - SIDEBAR_WIDTH_CLOSED: the icon strip's width when closed.
 *     - ITEM_PADDING_LEFT: centres each item's icon in the closed strip,
 *       allowing for the highlight bar on the item's left edge.
 *
 * Used by:
 *     - Sidebar and SidebarItem.
 *     - MainLayout: leaves room for the closed strip on phones.
 *     - InfoSidebar: fits beside the closed strip on phones.
 */

// Sidebar constants
export const SIDEBAR_WIDTH_OPEN = 180
export const SIDEBAR_WIDTH_CLOSED = 48

// Icon constants
export const ITEM_PADDING_LEFT =
    (SIDEBAR_WIDTH_CLOSED - theme.iconSize.normal) / 2 - theme.shape.highlightBarWidth
