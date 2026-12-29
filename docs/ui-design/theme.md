# Theme

The app is styled with MUI (Material UI). Colours, font and shapes are set once in the theme.

## Theme and colours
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
