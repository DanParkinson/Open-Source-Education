# Browser tab & icons

How the app shows in browser tabs, bookmarks and on phone home screens.

## Files
- `frontend/index.html` (`<head>`): tab title, favicon links, manifest link, `theme-color` meta tag.
- `frontend/public/`: icon files.
- `frontend/public/site.webmanifest`: name, short name (`OSE`), Android icons, colours, `display: standalone`.

## Colours
- Hex copies of `theme.js`, so update by hand if the theme changes:
  - `site.webmanifest`: `theme_color` (`#2f6f51`, green.700), `background_color` (`#f7f6f2`, page background)
  - `index.html`: `theme-color` meta tag (`#2f6f51`)
