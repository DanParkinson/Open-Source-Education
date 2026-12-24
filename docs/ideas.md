# Ideas

Ideas for later work. Move an idea into `worknotes.md` when planning a branch.

- Info sidebar stays in view on long pages (sticky, like the left sidebar)
- `useIsPhone()` hook (e.g. `src/hooks/useIsPhone.js`) for the repeated `useMediaQuery((theme) => theme.breakpoints.down("sm"), { noSsr: true })` (in `Sidebar.jsx` and `FilesViewSwitcher.jsx`); worth it once a third component needs it
- Files path (`FilesPath` breadcrumbs) on small screens: long paths + the New button won't fit on a phone row; design not decided yet
- Devcontainer: run `git config --global --add safe.directory /workspace` automatically (e.g. `postCreateCommand` in `.devcontainer/devcontainer.json`) so the "dubious ownership" error doesn't come back after a rebuild
