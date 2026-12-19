# Next steps

In the order we're working on them. Tick items off as they're done.

## Currently working on: main layout
Branch `feat/main-layout` (not committed yet). Code: `frontend/src/layouts/MainLayout.jsx`, used in `App.jsx`.

Done so far:
- [x] Install `@mui/icons-material`
- [x] Black sidebar on the left, content area on the right
- [x] Header: logo on the left, menu button on the right; only the button when collapsed
- [x] Collapse/expand with a quick width animation
- [x] Home button: full width, icon stays still, text fades when collapsed, tooltip when collapsed
- [x] Hover: green bar on the left, lighter shade

To finish this branch:
- [x] Keep the sidebar in view on long pages: `position: "sticky"`, `top: 0`, `height: "100vh"` on the `nav`
- [x] Stop wide content breaking the layout: `minWidth: 0` on `main`
- [x] Keyboard focus shows the same style as hover (`"&.Mui-focusVisible"`)
- [ ] Docs: add the layout to `docs/frontend.md`, then commit, PR, squash and merge

Next, once the layout is merged:
- [ ] `SidebarItem` component, when adding a second sidebar button, so styles are written once
- [ ] Constants for repeated numbers (`240`, `64`, `150ms`, border + left padding = 20px)
- [ ] Browser tab: title "Open-Source Education" and favicons from `public/` in `index.html` (`/favicon.svg` doesn't exist)
- [ ] Fill in `public/site.webmanifest` (name and theme colour)

Later, when other parts exist:
- [ ] Green bar marks the current page (needs React Router)
- [ ] Phones: start collapsed, or slide the sidebar over the page
- [ ] Remember whether the sidebar is open between page loads

-------------------------------------------------------------------------

## Dev Environment
- [x] Devcontainer with backend, frontend, db and redis containers
- [x] Linting and formatting: Ruff, ESLint, format on save
- [x] pre-commit hooks

## Project setup
- [x] Git workflow: feature branches and pull requests
- [x] CI: GitHub Action that runs pre-commit on every push
- [x] Branch protection on `main`: CI must pass before merging

## Frontend
- [x] Styling: MUI (Material UI) with a custom theme
- [ ] Main layout: collapsible sidebar on the left, page content on the right
- [ ] React Router for separate pages (main layout for app pages, none for login)
- [ ] Folder structure: `src/pages/`, `src/components/`, `src/data/`
- [ ] Prettier (optional)
- [ ] Vitest + React Testing Library: one test, added to CI
- [ ] Build pages with fake data

## Backend (once the frontend pages settle)
- [ ] Custom user model. ⚠️ Do this before the first `migrate`.
- [ ] Move `SECRET_KEY`, `DEBUG` and `ALLOWED_HOSTS` into `.env`
- [ ] pytest + pytest-django: one test, added to CI
- [ ] Choose how to build the API, e.g. Django REST Framework
- [ ] Connect frontend to backend: Vite proxy

## Later
- [ ] Move the project from the Windows drive (`C:\`) into the WSL filesystem: faster, no file locks, no polling needed
- [ ] Code: decide public or private repo; if public, add an "all rights reserved" LICENSE
- [ ] Teaching resources: choose a Creative Commons license (needed before teachers can upload)
