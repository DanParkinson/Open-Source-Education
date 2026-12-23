# Next steps

## Branch / code
- Branch: `refactor/theme-sizing`
- Code: `frontend/src/theme.js`, `frontend/src/layouts/sidebar/` (`Sidebar.jsx`, `SidebarItem.jsx`, `SidebarConstants.jsx`), `frontend/src/components/common/` (`PageHeader.jsx`, `infoSidebar/`)

## Steps
- [x] User story in the README (none needed: refactor)
- [x] Theme: go through the candidates (see Notes) one by one, decide each, move it if yes
- [x] Resize the left sidebar: smaller icons, smaller text, narrower (open and closed widths), using `theme.js` where it fits
- [x] Check the info sidebar and page header still line up with the new sizes
- [x] Run the tests, fix any that break
- [x] Fill out the longer-lasting docs from these notes
- [ ] PR to `main`

## Notes
- Theme candidates are decided one at a time (not all up front).
- Border width: yes. Added `theme.shape.borderWidth: 2` (next to MUI's `borderRadius`). Done: `PageHeader`, `InfoSidebar`, `InfoSidebarPanelHeader`, `InfoSidebarConstants` totals. `INFO_BORDER_WIDTH` removed (no constant copying a theme value).
- Highlight bar: yes. `theme.shape.highlightBarWidth: 4` replaces `BAR_WIDTH`; used in `SidebarItem`, `InfoSidebarTabButton`, and `ITEM_PADDING_LEFT` (imports the theme).
- Transition: yes, using MUI's built-in `theme.transitions` (already in every theme, no `theme.js` entry). `SIDEBAR_TRANSITION` removed; `Sidebar` and `InfoSidebar` width, `SidebarItem` label opacity use `theme.transitions.create("<property>", { duration: theme.transitions.duration.shortest })` (150ms).
- Highlight style: not moved (colours and "selected" selector differ per sidebar; bar width already shared).
- `64` (header height / closed sidebar width) and header text styles: decided as part of the resize.
- Icon sizes: `theme.iconSize` (`normal`, `large`), applied with `components.MuiSvgIcon.styleOverrides.root.variants` (`fontSize: "medium"` = default → normal, `fontSize="large"` → large). Large: menu button (`fontSize="large"`), page header icon (`"& .MuiSvgIcon-root"` in `PageHeader`, as the icon comes from the page), logo (`width`/`height`, images ignore `fontSize`).
- Sidebar widths: open 240 → 180, closed 64 → 48. `ICON_SIZE` removed; `ITEM_PADDING_LEFT` uses `theme.iconSize.normal` (now (48 − 20) / 2 − 4 = 10px).
- Text sizes: custom typography variants `small` (12px), `medium` (14px), `large` (16px) in `rem`, `lineHeight: 1.5`; `variantMapping` in `components.MuiTypography.defaultProps` makes them `<p>`. Headings keep MUI's `h1`–`h6`. Sidebar labels: `slotProps={{ primary: { variant: "small" } }}` on `ListItemText` (`slotProps` = props for a component's inner parts).
- Page header height stays `64` (not matched to the closed sidebar).
- Tests: 5 failed after the theme changes (tests rendered with MUI's default theme, no `iconSize`). Fix: `src/test-utils.jsx` exports a `render` that wraps in `ThemeProvider` with the app theme (`wrapper` option) and re-exports Testing Library; test files import `render, screen` from it.
- Padding: not moved; `sx` spacing (`p: 2` = 16px) already uses the theme's spacing scale (8px).
- `createTheme` fills in MUI defaults (transitions, breakpoints, spacing, zIndex); `theme.js` only lists what's changed or added.
- Reading the theme: in `sx` use `(theme) => theme.shape.borderWidth`; in plain JS (e.g. sums in a constants file) `import theme from ".../theme"`.
- Candidates for the theme (repeated values found in the code):
  - Border width `2`: `PageHeader` (`borderBottom`, divider `borderRightWidth`), `INFO_BORDER_WIDTH` (info sidebar, tab bar, panel header).
  - `SIDEBAR_TRANSITION` and `BAR_WIDTH`: defined in `SidebarConstants.jsx`, also imported by `InfoSidebar` and `InfoSidebarTabButton`.
  - Hover / focus / active highlight (grey background, `primary.light` bar, green icon): `SidebarItem` and `InfoSidebarTabButton` (dark vs light grey).
  - `64`: page header `height` and `SIDEBAR_WIDTH_CLOSED`.
  - Text: page header `h5` title; panel header `caption` + `subtitle1`.
