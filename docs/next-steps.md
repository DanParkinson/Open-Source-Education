# Next steps

## Branch / code
- Branch: `feat/main-layout`
- Code: `frontend/src/layouts/MainLayout.jsx` (used in `App.jsx`), `frontend/src/layouts/Sidebar.jsx`, `SidebarItem.jsx`, `SidebarConstants.jsx`

## Steps
- [x] User story in the README (3.2 under UI Design)
- [x] Install `@mui/icons-material`
- [x] Black sidebar on the left, content area on the right
- [x] Header: logo on the left, menu button on the right; only the button when collapsed
- [x] Collapse/expand with a quick width animation
- [x] Home button: full width, icon stays still, text fades when collapsed, tooltip when collapsed
- [x] Hover: green bar on the left, lighter shade
- [x] Sidebar stays in view on long pages
- [x] Wide content doesn't break the layout
- [x] Keyboard focus shows the same style as hover
- [x] Commit and push the branch (backup)
- [x] `Sidebar` component, loaded by `MainLayout`
- [x] `SidebarItem` component, so styles are written once
- [x] Second sidebar button: Search
- [x] Profile and Settings buttons at the bottom of the sidebar
- [x] Icon turns green on hover / keyboard focus
- [x] Collapse button icon turns green on hover / keyboard focus
- [x] Content width: limit and centre page content on wide screens
- [x] Constants for repeated numbers (`240`, `64`, `150ms`, border + left padding = 20px)
- [x] Fill out the longer-lasting docs from these notes
- [ ] PR to `main`

## Notes
- Also on this branch: docs reorganised. README is the main doc (first-time setup, user stories);
  docs grouped into folders per user story (`architecture/`, `code-quality-and-version-control/`, `ui-design/`).
- Layout: outer `Box` is `display: flex`; `nav` (sidebar) on the left, `main` (page content) on the right.
- Sidebar width: `240` open, `64` collapsed, `open` state from `useState(true)`.
- Animation: `transition: "width 150ms ease-in-out"` on the `nav`, same timing for the text fade (`opacity`).
- `overflow: hidden` on the `nav` hides the text while it shrinks.
- Sticky sidebar: `position: "sticky"`, `top: 0`, `height: "100vh"` on the `nav`.
- `minWidth: 0` on `main` stops wide content pushing the sidebar off screen.
- Colours from the theme: sidebar `secondary.main`, hover `grey.800`, green bar `primary.light`.
- Icon stays still when collapsing: fixed `pl: "16px"` + `borderLeft: 4` = 20px, so the icon sits in the middle of the 64px sidebar.
- Green bar: `borderLeft` is always there but `transparent`; hover only changes its colour, so nothing moves.
- Hover and keyboard focus share one style: `"&:hover, &.Mui-focusVisible"`.
- Tooltip only when collapsed: `title={open ? "" : "Home"}` (an empty title shows nothing).
- `aria-label` on the menu button and Home button, for screen readers.
- Logo: `/android-chrome-192x192.png` from `frontend/public/`.
- Icons: `Menu` / `MenuOpen` / `Home` from `@mui/icons-material`.
- Constants at the top of `MainLayout.jsx` (outside the function, `CAPITALS`): `SIDEBAR_WIDTH_OPEN`, `SIDEBAR_WIDTH_CLOSED`,
  `SIDEBAR_TRANSITION`, `ICON_SIZE`, `BAR_WIDTH`, `ITEM_PADDING_LEFT`.
- `ITEM_PADDING_LEFT = (SIDEBAR_WIDTH_CLOSED - ICON_SIZE) / 2 - BAR_WIDTH` (= 16), used as `` pl: `${ITEM_PADDING_LEFT}px` ``.
- MUI `sx`: a plain number for spacing props (`p`, `pl`, `mr`) is spacing units (1 = 8px); for `borderLeft` it's pixels.
- Template literals (backticks + `${...}`) put a constant into a string, e.g. `` `width ${SIDEBAR_TRANSITION}` ``.
- `Sidebar.jsx` holds everything sidebar: constants, `open` state, `nav`. `MainLayout` only arranges the page (`<Sidebar />` + `main`).
- `open` state lives in `Sidebar`: `main` uses `flexGrow: 1`, so it never needs to know if the sidebar is open.
- Sidebar split into three files in `layouts/`: `Sidebar.jsx`, `SidebarItem.jsx`, `SidebarConstants.jsx` (constants `export`ed, imported where used).
- `SidebarItem` props: `open`, `icon`, `label`, e.g. `<SidebarItem open={open} icon={<HomeIcon />} label="Home" />`.
- Strings pass with quotes (`label="Home"`), anything else with braces (`icon={<HomeIcon />}`).
- Gotcha: forgetting the `open` prop isn't caught by ESLint, because browsers have a global `open` (`window.open`).
- Bottom items: `nav` is `display: "flex"` + `flexDirection: "column"`; second `List` has `mt: "auto"`, which takes all the leftover space above it.
- Comments: `//` outside JSX, `{/* */}` inside JSX (a `//` between tags shows as text on the page).
- Green icon on hover: `"& .MuiListItemIcon-root": { color: "primary.light" }` inside the hover block (`&` = the button, space = inside it). MUI class names show in browser dev tools (Inspect).
- Content width: inner `Box` in `main` with `maxWidth: "lg"` (MUI breakpoint, 1200px) + `mx: "auto"` (centres it). `main` still fills the space.
