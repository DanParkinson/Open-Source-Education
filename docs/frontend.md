# Frontend

React + Vite in `frontend/`. Runs at localhost:5173 and updates on save (Vite polls for changes, see `vite.config.js`).

## Styling: MUI (Material UI)
- Theme: `frontend/src/theme.js`, applied to the whole app in `main.jsx` (`ThemeProvider` + `CssBaseline`).
- Font: Roboto (`@fontsource/roboto`).
- Colour scales `green` and `neutral` (50 lightest → 900 darkest) are defined at the top of `theme.js`.

| Role             | Value              | Use in code                  |
|------------------|--------------------|------------------------------|
| Primary (green)  | `green.700`        | `color="primary"`            |
| Secondary (black)| `neutral.900`      | `color="secondary"`          |
| Page background  | `#f7f6f2` eggshell | automatic                    |
| Panels / cards   | `#ffffff`          | automatic                    |
| Any scale shade  | e.g. `green.100`   | `sx={{ bgcolor: 'green.100' }}` |
