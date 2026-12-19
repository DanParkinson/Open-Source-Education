# Next steps

## Branch / code
- Branch: `feat/react-router`
- Code: `frontend/src/main.jsx`, `frontend/src/App.jsx`, `frontend/src/pages/`, `frontend/src/layouts/`

## Steps
- [x] User story in the README (5. Navigation, 5.1)
- [x] Install `react-router`
- [x] `BrowserRouter` in `main.jsx`
- [x] Placeholder pages in `src/pages/`: Home, Profile, Settings
- [x] Routes in `App.jsx`, with `MainLayout` as a shared layout (`Outlet`)
- [x] Sidebar buttons go to their page (`to` prop on `SidebarItem`); Search stays without a page for now
- [x] Green bar marks the current page
- [x] "Page not found" page for unknown addresses
- [x] Fill out the longer-lasting docs from these notes
- [ ] PR to `main`

## Notes
- `react-router` v8 (no `react-router-dom` needed since v7). Client-side routing: the address bar decides which component shows, no page reload.
- `BrowserRouter` wraps `<App />` in `main.jsx` (a provider, like `ThemeProvider`): `Routes`, `NavLink` etc. only work inside it.
- Pages in `src/pages/`, named `<Name>Page.jsx`. `Typography`: `variant` = how it looks, `component` = which HTML tag (`h1` for the page heading).
- Search won't be a page: it will open a search modal (later work).
- Routes in `App.jsx`: `<Routes>` shows the one `<Route>` whose `path` matches. Outer `<Route element={<MainLayout />}>` has no `path` = layout route (wraps the pages, adds nothing to the address).
- `<Outlet />` in `MainLayout` = where the matched page goes (replaces `{children}`).
- `SidebarItem` `to` prop: `component={to ? NavLink : "div"}` + `to={to}`. MUI `component` changes the element but keeps the styles; `NavLink` = real `<a>`, no page reload. No `to` (Search) = plain button.
- Current page: `NavLink` adds class `active` when its `to` matches the address; `"&:hover, &.Mui-focusVisible, &.active"` shares one style. `/` only matches exactly.
- Not found: `<Route path="*" element={<NotFoundPage />} />`, last inside the layout route (`*` matches anything left over). Button home: `component={Link} to="/"`.
