# Next steps

## Branch / code
- Branch: `feat/sidebar-responsive`
- Code: `frontend/src/layouts/sidebar/`

## Steps
- [x] User story in the README (3.3 Sidebar under UI Design)
- [x] Remember open/closed between page loads (`localStorage`)
- [x] Phone screens: choose design (closed = 64px icon strip, open = fills the screen, always start closed)
- [x] Phones: sidebar floats over the page (`position: fixed`), page keeps a 64px gap
- [x] Phones: open sidebar fills the screen width
- [x] Phones: always start closed
- [x] Phones don't save open/closed (so they don't change the desktop setting)
- [x] Fill out the longer-lasting docs from these notes
- [ ] PR to `main`

## Notes
- Save: `useEffect(() => { localStorage.setItem("sidebarOpen", JSON.stringify(open)) }, [open])`. `[open]` = run again whenever `open` changes.
- `localStorage` stores text only: `JSON.stringify` turns `true` into `"true"`. See it in dev tools (`F12`) → Application → Local Storage.
- Load: `useState(() => { ... })` (lazy initialisation: runs once, on first load). `getItem` gives `null` if nothing saved → default `true`. `JSON.parse` turns `"false"` back into `false`.
- Responsive values in `sx`: `{ xs: ..., sm: ... }` (xs = 0px up, sm = 600px up). Phones = `xs`.
- Phones: `nav` is `position: "fixed"` (`top: 0`, `left: 0`, `zIndex: "drawer"`) so it floats over the page; `main` gets `ml: 64px` so the page isn't under the icon strip.
- Test phone view: dev tools (`F12`) → `Ctrl+Shift+M` → pick a phone.
- Phones open width: `width: open ? { xs: "100vw", sm: SIDEBAR_WIDTH_OPEN } : SIDEBAR_WIDTH_CLOSED` (`100vw` = full screen width).
- Phone check: `useMediaQuery(theme.breakpoints.down("sm"), { noSsr: true })` (`theme` from `useTheme()`). `noSsr` = right answer on the first render, which `useState`'s start value needs.
- Save only on bigger screens: `if (!isPhone)` inside the `useEffect`, deps `[open, isPhone]` (every value the effect reads goes in the list).
