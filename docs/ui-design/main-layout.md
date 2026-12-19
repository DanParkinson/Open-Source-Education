# Main layout

Collapsible sidebar on the left, page content on the right. Code in `frontend/src/layouts/`.

## Files
- `MainLayout.jsx`: arranges the page, `<Sidebar />` + `main`. Used in `App.jsx`.
- `sidebar/Sidebar.jsx`: the sidebar: `open` state, header (logo + menu button), top and bottom item lists.
- `sidebar/SidebarItem.jsx`: one sidebar button. Props: `open`, `icon`, `label`.
- `sidebar/SidebarConstants.jsx`: widths, transition, icon padding.
