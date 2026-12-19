# Frontend

React + Vite in `frontend/`. Runs at localhost:5173 and updates on save (Vite polls for changes, see `vite.config.js`).

## Styling: MUI (Material UI)
- Theme: `frontend/src/theme.js`, applied to the whole app in `main.jsx` (`ThemeProvider` + `CssBaseline`).
- Font: Roboto (`@fontsource/roboto`).
- Colour scales `green` and `neutral` (50 lightest → 900 darkest) are defined at the top of `theme.js`.
- Colours always come from the theme, by name. Never hard-code colour values in components.
- `neutral` is also available as `grey`, e.g. `grey.800` (MUI only understands its own palette names in `sx`).

| Role             | Value              | Use in code                  |
|------------------|--------------------|------------------------------|
| Primary (green)  | `green.700`        | `color="primary"`            |
| Secondary (black)| `neutral.900`      | `color="secondary"`          |
| Page background  | `#f7f6f2` eggshell | automatic                    |
| Panels / cards   | `#ffffff`          | automatic                    |
| Any scale shade  | e.g. `green.100`   | `sx={{ bgcolor: 'green.100' }}` |

## Icons and images
- Icons: `@mui/icons-material`, e.g. `import HomeIcon from "@mui/icons-material/Home"`. Browse at mui.com → Material Icons.
- Static files (logo, favicons) go in `frontend/public/` and are served from `/`, e.g. `src="/android-chrome-192x192.png"`.

## Main layout
`frontend/src/layouts/MainLayout.jsx`. Wrap a page in `<MainLayout>...</MainLayout>`: the page content goes in the main area on the right.

Sidebar numbers to keep in step:
- Width: `240` open, `64` closed. Animation: `150ms`.
- Sidebar buttons: left border + left padding = 20px (centres a 24px icon in the 64px closed sidebar). Currently `borderLeft: 4` + `pl: "16px"`.

Features:
- [x] Black sidebar (`secondary.main`), content area on the right (eggshell)
- [x] Collapse/expand with the menu button; width animates
- [x] Header: logo left, menu button right; only the button when collapsed
- [x] Sidebar button (Home): full width, icon stays still, text fades when collapsed
- [x] Tooltip on sidebar buttons when collapsed
- [x] Hover and keyboard focus: green bar on the left (`primary.light`), lighter shade (`grey.800`)
- [x] Sidebar stays in view on long pages (`position: "sticky"`)
- [x] Wide content scrolls inside the main area, not the whole page (`minWidth: 0` on `main`)
- [x] Screen reader labels on icon-only buttons (`aria-label`)
- [ ] Sidebar buttons don't link anywhere yet (needs React Router)
- [ ] Green bar doesn't mark the current page yet (needs React Router)
- [ ] Not set up for phones yet
- [ ] Open/closed resets on page reload
