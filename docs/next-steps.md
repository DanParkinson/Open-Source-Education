# Next steps

## Branch / code
- Branch: `feat/browser-tab`
- Code: `frontend/index.html`, `frontend/public/site.webmanifest`

## Steps
- [x] User story in the README (4. Site Identity, 4.1)
- [x] Tab title: "Open-Source Education"
- [x] Favicon links in `index.html` (remove `/favicon.svg`, which doesn't exist)
- [x] Link `site.webmanifest` in `index.html`
- [x] Fill in `site.webmanifest`: name, short name, colours from `theme.js`
- [x] `theme-color` meta tag (colours the browser bar on phones)
- [x] Fill out the longer-lasting docs from these notes
- [ ] PR to `main`

## Notes
- `index.html` is the only real HTML page; React draws inside `<div id="root">`. The `<head>` (title, icons, meta tags) comes from this file.
- Favicons: `<link rel="icon">` for 16 + 32px PNGs, `apple-touch-icon` for iPhone home screen. `favicon.ico` needs no link (browsers ask for it by themselves).
- Manifest: `<link rel="manifest" href="/site.webmanifest" />`. Android icons are listed inside the manifest. Check in dev tools → Application → Manifest.
- HTML comments are `<!-- -->` (`/* */` in the `<head>` shows as text on the page).
- Manifest: `name` "Open-Source Education", `short_name` "OSE" (under the home-screen icon, ~12 chars max), `theme_color` `#2f6f51` (green.700), `background_color` `#f7f6f2` (page background).
- Hex copies of `theme.js` colours (the browser reads these, not MUI), update by hand if the theme changes: manifest `theme_color` + `background_color`, `theme-color` meta tag in `index.html`.
- Manifest `"display": "standalone"`: opens from the home screen like an app, no address bar.
- `<meta name="theme-color">`: browser bar colour on phones (normal browsing). Manifest `theme_color` only applies from the home screen.
