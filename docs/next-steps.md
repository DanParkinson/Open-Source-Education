# Next steps

## Branch / code
- Branch: `feat/files-page`
- Code: `frontend/src/pages/FilesPage.jsx`, `frontend/src/App.jsx`, `frontend/src/layouts/sidebar/Sidebar.jsx`

## Steps
- [x] User story in the README (none needed)
- [x] Files sidebar item linking to a Files page (+ routing test row)
- [x] Page header on Files: icon, thick black divider, then the page name
- [x] Refactor the page header into a reusable component (`components/common/PageHeader.jsx`)
- [x] Use `PageHeader` on Profile and Settings (not Home for now)
- [x] Test: `PageHeader` shows its icon and title
- [x] Under the header: content area + right sidebar, filling the rest of the screen
- [x] Right sidebar: vertical icon bar on its left side (information tabs)
- [x] Right sidebar: panel shows the clicked tab's content
- [x] Right sidebar: expand/collapse like the left sidebar (click a tab to open, click the active tab to close)
- [x] Tab panel header: tab name, file name under it, close button on the right, line underneath
- [x] Tab buttons: hover / focus / active highlight (green bar, grey), tooltips
- [x] Closed panel is `inert` (can't tab into it)
- [x] Refactor: move the right sidebar into `components/common/infoSidebar/InfoSidebar.jsx`
- [x] Refactor: name the sizes as constants (open, closed, icon bar, panel)
- [x] Refactor: tab presets by type (`<InfoSidebar type="file" />`), drawn with `.map`
- [x] Refactor: `InfoSidebarTabButton` component for one tab button
- [x] Info sidebar always starts closed (`useState(null)`, every screen size)
- [x] Phones: open info sidebar covers the content area up to the left sidebar (not the whole screen)
- [x] Refactor: `InfoSidebarPanelHeader` (tab name, file name, close)
- [x] Tests: info sidebar (`InfoSidebar`, `InfoSidebarTabButton`, `InfoSidebarPanelHeader`)
- [x] Test: Files page puts the pieces together
- [x] Fill out the longer-lasting docs from these notes
- [ ] PR to `main`

## Notes
- Files page: `pages/FilesPage.jsx`, route `/files`, sidebar item with `FolderIcon` under Home. Routing test has a `FilesPage` mock and a `/files` row.
- Content width moved out of `MainLayout` (it now only has `ml` + `<Outlet />`) so the page header can be full width. The content area under the header needs `p: 3`, `maxWidth: "lg"`, `mx: "auto"`.
- Page header: full-width `<Box component="header">`, flex row (`alignItems: "center"`, `gap: 1`), white (`background.paper`), `borderBottom: 2` in `divider` grey, `height: 64`. Icon (outlined, `fontSize: 40`), vertical `Divider` (`flexItem`, `borderRightWidth: 2`, `secondary.main`), title `Typography variant="h5" component="h1"`.
- MUI icon styles: plain name = filled; `...Outlined`, `...Rounded`, `...TwoTone`, `...Sharp`. Icons inherit the text colour.
- Vertical `Divider` is a right border: thicker = `borderRightWidth`, needs `flexItem` in a flex row.
- `PageHeader` props: `icon`, `title`, e.g. `<PageHeader icon={<FolderOutlinedIcon />} title="Files" />`. Icon size is a header style: `"& .MuiSvgIcon-root": { fontSize: 40 }`.
- Components folders: `components/common/` = used by many pages; feature folders (`components/files/` etc.) = one area of the app.
- PageHeader test: `getByRole("banner")` = the `<header>`; `toContainElement` checks it's inside; MUI icons have a built-in `data-testid` with their name (`getByTestId("FolderOutlinedIcon")`).
- Files page layout: outer `Box` column with `minHeight: "100vh"`; header, then a row with `flexGrow: 1` (fills the rest of the height). Row = content (`flexGrow: 1`, `minWidth: 0`, `p: 3`) + right sidebar (`component="aside"`, `width: 240`, `flexShrink: 0`, white, `borderLeft: 2` in `divider`).
- Right sidebar icon bar: `width: 40` column of `IconButton`s (Info, Tags, Lock, Flag, Sensors), each with an `aria-label`; full-width `Divider` (`width: "100%"`) under the last icon. A centred flex child with no content needs a width or it's 0px.
- Right sidebar open/close: one state, `activeTab` (`null` = closed). `handleTabClick(tab)`: `setActiveTab(activeTab === tab ? null : tab)`. Width `activeTab ? 360 : 42` with `SIDEBAR_TRANSITION`, `overflow: "hidden"`. Panel is a fixed `width: 320` so its text doesn't re-wrap while animating.
- `CssBaseline` sets `box-sizing: border-box`: width includes borders. Closed width 42 = 40px icon bar + the aside's 2px left border.
- Tab buttons: shared `tabButtonSx` (full-width square, `borderLeft: BAR_WIDTH` transparent; hover/focus/`[aria-pressed='true']` = `grey.200`, `primary.light` bar, `primary.main` icon). `aria-pressed` = toggle button state. Tooltips `placement="left"`.
- Panel `inert={!activeTab}`: clipped content is still focusable; `inert` switches it off (no focus, not read out) but keeps it drawn for the closing animation.
- Info sidebar decisions: used on several pages; the page decides the tabs; tabs show info about the selected object; Files page tabs stay as they are. Starting tab doesn't need remembering.
- `InfoSidebar` owns its `activeTab` state (only it uses it). Folder names lowercase (`infoSidebar/`); renaming only a capital letter on the Windows drive needs two steps (`mv X temp`, `mv temp x`), then "TypeScript: Restart TS Server" to clear the "differs only in casing" warning. `git status -uall` shows files inside new folders.
- A JSX comment as the first thing in `return (...)` breaks the file: `return` gives back one thing only.
- `InfoSidebarConstants.jsx`: `INFO_BORDER_WIDTH`, `INFO_TAB_BAR_WIDTH`, `INFO_PANEL_WIDTH`; totals worked out from the parts (open = border + bar + panel, closed = border + bar). Fixed a 2px clip: the old 360 didn't include the border.
- Tab presets: `InfoSidebarTabs.jsx` exports `INFO_SIDEBAR_TABS = { file: [{ id, label, icon }, ...] }`. `InfoSidebar({ type })` looks up `INFO_SIDEBAR_TABS[type]` (square brackets = key held in a variable), starts on `tabs[0].id`. Pages don't import tab icons.
- `.map` draws a list; each item needs a unique, stable `key` (e.g. `tab.id`).
- `InfoSidebarTabButton` props: `label`, `icon`, `active` (true/false, worked out by the parent), `onClick` (function from the parent). `key` stays on the `.map` in `InfoSidebar`.
- Phones: info sidebar open width `calc(100vw - 64px)` (`SIDEBAR_WIDTH_CLOSED` imported), panel `calc(100vw - 64px - 42px)` so it stays fixed while animating. `calc` = a sum the browser works out.
- Content area next to the info sidebar has no padding of its own (`flexGrow: 1, minWidth: 0, overflow: "hidden"`), so it can shrink to 0 on phones. Padding goes on an inner box when content is added (a box can't shrink below its padding).
- `InfoSidebarPanelHeader` props: `tabName`, `fileName` (placeholder for now), `onClose`.
- `vi.fn()` = mock function that records calls (`toHaveBeenCalledTimes(1)`). `getByRole("button", { pressed: true })` finds toggle buttons that are on. `{ hidden: true }` also finds elements hidden from screen readers.
