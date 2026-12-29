# Theme

The app is styled with MUI (Material UI). Colours, font and shapes are set once in the theme.

## Theme and colours
- Theme: `frontend/src/theme.js`, applied to the whole app in `main.jsx` (`ThemeProvider` + `CssBaseline`).
- Font: Roboto (`@fontsource/roboto`).
- Colour scales `green` and `neutral` (50 lightest → 900 darkest) are defined at the top of `theme.js`.
- Colours always come from the theme by role name (`action.hover`), never a scale shade (`green.200`) or a hard-coded value.
- Light and dark: `colorSchemes.light` and `colorSchemes.dark` in `theme.js`, with the same role names. Dark = the light palette's shades mirrored (50 ↔ 900, 100 ↔ 800, 200 ↔ 700, 300 ↔ 600, 400 ↔ 500); all text white; the sidebar keeps its light values.
- `cssVariables: { colorSchemeSelector: 'class' }`: every colour is a CSS variable (`--mui-palette-action-hover`); `<html>` gets the class `light` or `dark`.
- Mode: MUI follows the computer's setting until the sidebar's Dark mode / Light mode button is used, then saves the choice in `localStorage`. Try a mode in DevTools by changing the class on `<html>`.

| Role | Light | Use |
|---|---|---|
| `primary.main` | `green.700` | green text, borders, focus outline, New button fill |
| `primary.dark` | `green.800` | New button hover |
| `primary.light` | `green.500` | quick filter card hover border |
| `secondary.main` | `neutral.900` | dark lines (page header divider) |
| `background.default` | `#f7f6f2` eggshell | page (automatic) |
| `background.paper` | `#ffffff` | panels, cards |
| `text.primary` / `text.secondary` | `neutral.900` / `neutral.500` | text, quiet text |
| `divider` | `neutral.200` | lines, resting borders |
| `action.hover` | `green.100` | hover and keyboard focus fill |
| `action.selected` | `green.200` | selected tab, ticked row, open tab, count pill |
| `sidebar.background` / `.text` / `.hover` / `.active` | `neutral.900` / white / `neutral.800` / `green.500` | the left sidebar (same in dark) |
| `scrollbar` | `neutral.300` | scrollbar thumb |

```jsx
// Roles in sx
sx={{ bgcolor: "action.hover", borderColor: "divider" }}

// Rule order: hover first, selected after (later rules win)
"&:hover, &.Mui-focusVisible": { bgcolor: "action.hover" },
"&.Mui-selected": { bgcolor: "action.selected" },

// Colours in a theme callback: theme.vars (switches with the mode), not theme.palette (light only)
outline: (theme) => `${theme.shape.borderWidth}px solid ${theme.vars.palette.primary.main}`

// Switch the mode in a component
const { colorScheme, setMode } = useColorScheme()   // from "@mui/material/styles"
setMode(colorScheme === "dark" ? "light" : "dark")
```

## Keyboard focus
- Every button (`MuiButtonBase` in `theme.js`): green outline, 2px outside, plus the `action.hover` fill in each component.
- Focus ripple off (`disableFocusRipple` defaultProps on `MuiButton`, `MuiIconButton`, `MuiTab`, `MuiCheckbox`, `MuiRadio`).
- Inside a box that hides overflow (tabs) or full width at an edge (sidebar items, info sidebar tabs): `"&.Mui-focusVisible": { outlineOffset: (theme) => -theme.shape.borderWidth }`.
- Inputs aren't buttons: give them their own outline or border on `&.Mui-focused` (view dropdown, search boxes).

## Accessibility
- Contrast: 4.5:1 for small text, 3:1 for icons and outlines. Light and dark both pass (checked 2026-12-29), except input borders (see `ideas.md`).
- Placeholders: light mode `opacity: { inputPlaceholder: 0.7 }` in `colorSchemes.light` (MUI's 0.42 was too faint).
- Reduced motion: `MuiCssBaseline` in `theme.js` makes every transition and animation finish instantly when the computer asks for less motion (`prefers-reduced-motion`).
- Dark sidebar: outline in `sidebar.active` (`outlineColor`).

## Sizes
- Read the theme in `sx`: `(theme) => theme.shape.borderWidth`. In plain JS (e.g. sums in a constants file): `import theme from ".../theme"`.
- `createTheme` fills in MUI's defaults (transitions, breakpoints, spacing, zIndex); `theme.js` only lists what's changed or added.

```jsx
// Corners: theme.shape.borderRadius = 4px; in sx a number is a multiple of it
borderRadius: 1        // 4px (MUI components use this by default)
borderRadius: 0        // square

// Borders and highlight bar (px)
borderBottom: (theme) => theme.shape.borderWidth            // 2
borderLeft: (theme) => theme.shape.highlightBarWidth        // 4

// Icons: theme.iconSize small (16), normal (20, default), large (28)
<HomeIcon />
<MenuIcon fontSize="large" />
"& .MuiSvgIcon-root": { fontSize: (theme) => theme.iconSize.small }

// Text: small, medium, large (body text; headings keep h1–h6)
<Typography variant="small">

// Transitions: MUI built-in
transition: (theme) => theme.transitions.create("width", { duration: theme.transitions.duration.shortest })

// Scrollbar: theme.mixins.scrollbar (thin, shows on hover / focus inside); ScrollArea uses it
sx={[(theme) => theme.mixins.scrollbar, { overflowY: "auto" }]}
```

## Icons and images
- Icons: `@mui/icons-material`, e.g. `import HomeIcon from "@mui/icons-material/Home"`. Browse at mui.com → Material Icons.
- Static files (logo, favicons) go in `frontend/public/` and are served from `/`, e.g. `src="/android-chrome-192x192.png"`.
