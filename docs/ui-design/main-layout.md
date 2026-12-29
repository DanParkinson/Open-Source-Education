# Main layout

Collapsible sidebar on the left, page content on the right. The app is exactly the screen's height: the window never scrolls, long pages scroll inside `main`. Code in `frontend/src/layouts/`.

## Files
- `MainLayout.jsx`: arranges the page, `<Sidebar />` + `main`. Used in `App.jsx`.
- `main` has no padding or width limit: pages set their own, so the page header can be full width.
- `main` scrolls (`overflowY: "auto"`). A page that fits the screen uses `height: "100%"` and scrolls inner areas with `ScrollArea` instead.
- `sidebar/`: see [sidebar](sidebar.md)

```jsx
// layout: exactly the screen's height
<Box sx={{ display: "flex", height: "100vh" }}>

// every flex box between the page and a scroll area may shrink
minHeight: 0

// clipping boxes: "clip", not "hidden"
overflow: "clip"

// the part that scrolls: components/common/ScrollArea.jsx (named region, Tab-reachable)
<ScrollArea label="Filter options">...</ScrollArea>
```
