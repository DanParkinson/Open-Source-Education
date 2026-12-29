# Sidebar

Collapsible sidebar, used by the main layout. Code in `frontend/src/layouts/sidebar/`.

## Files
- `Sidebar.jsx`: `open` state, header (logo + menu button), top and bottom item lists. The `nav` is named "Main".
- `SidebarItem.jsx`: one sidebar button. Props: `open`, `icon`, `label`, `to` (optional: makes it a link), `onClick` (optional, for items that aren't links).
- `SidebarConstants.jsx`: widths, icon padding.

## Behaviour
- Open/closed is saved in `localStorage` (key `sidebarOpen`), on screens 600px and up.
- Phones (under 600px): closed = 48px icon strip, open = full screen, always start closed.
- Dark mode / Light mode item (bottom list): offers the opposite of the mode showing (`useColorScheme`); see `theme.md`.
