# Sidebar

Collapsible sidebar, used by the main layout. Code in `frontend/src/layouts/sidebar/`.

## Files
- `Sidebar.jsx`: `open` state, header (logo + menu button), top and bottom item lists.
- `SidebarItem.jsx`: one sidebar button. Props: `open`, `icon`, `label`, `to` (optional: makes it a link).
- `SidebarConstants.jsx`: widths, transition, icon padding.

## Behaviour
- Open/closed is saved in `localStorage` (key `sidebarOpen`), on screens 600px and up.
- Phones (under 600px): closed = 64px icon strip, open = full screen, always start closed.
