# Ideas

Ideas for later work. Move an idea into `worknotes.md` when planning a branch.

- Files path (`FilesPath` breadcrumbs) on small screens: long paths + the New button won't fit on a phone row; design not decided yet
- Devcontainer: run `git config --global --add safe.directory /workspace` automatically (e.g. `postCreateCommand` in `.devcontainer/devcontainer.json`) so the "dubious ownership" error doesn't come back after a rebuild
- Theme hover colour: `green.200` is copied as the hover/focus/selected fill in the view tabs, view dropdown + menu (`FilesViewSwitcher`), Quick filters button (`FilesToolbar`), Hide button (`FilesQuickFilters`), search label (`FilesSearchbar`), filter header count pill + buttons (`FilesFilterHeader`) and ticked option rows (`FilesFilterSection`); `green.50` is the lighter hover in the option rows and Add filters. Move them into the theme (e.g. `palette.hover`, or default hover styles in `components`) so they change in one place
- Files filter panel, future work:
  - Add filters button: open a list of less-used filter sections (e.g. last updated, subtopic) and add the chosen ones to the panel
  - Combine quick filters with the filter panel logic: one central source in `FilesPage` that joins `quickFilter` and `selectedFilters` for the table (and the Django query); decide whether a quick filter counts in the panel's count and Clear. If `FilesPage` gets crowded, group the filter state (object or a `useFileFilters()` hook)
  - Real filter sections from Django instead of `SAMPLE_FILTER_SECTIONS`, with loading / empty / error states
  - Other section types: "last updated" (presets or a date range, via `type`), subtopic options that depend on the ticked topic
- Speed up frontend tests: they're getting slow (a timeout came up once while rewriting the Files tests, then didn't come back). The slowest are the ones that open menus and wait for `Collapse` (keyboard + `page:` tests)
- Accessibility fixes (Files page check, 2026-12-25):
  - `aria-controls="quick-filters"` (Hide + toolbar Quick filters buttons) points at nothing: the section has no `id="quick-filters"`.
  - Focus is lost when Hide or Quick filters is pressed (the button disappears). Move focus to the other button / the opened section.
  - Hide / Quick filters buttons: add `aria-expanded` so screen readers hear open/closed.
  - "Quick filters" title is a `p`: make it an `h2` (page only has the `h1` "Files") and name the section with `aria-labelledby`.
  - Quick filter radios are named by title only: add `aria-describedby` pointing at the description.
  - Clicking the chosen quick filter again clears it: not standard radio behaviour, consider a visible "Clear" button too.
  - Focus looks the same as selected/hover on the view tabs (`green.200`), and only slightly darker on the dropdown + menu (`green.300`) and cards (`green.50` fill): give keyboard focus a clearer, distinct style (e.g. a 2px outline).
  - Search: wrap in a search landmark (`role="search"`); check the placeholder text contrast.
  - Contrast: white on `primary.light` (New button) is about 2.6:1, below the 4.5:1 guideline for small text.
  - View tabs have no `tabpanel`: when the file table is built, give it `role="tabpanel"` linked to the selected tab (`aria-labelledby` / tab `aria-controls`).
  - Animations (sidebars, quick filters `Collapse`, border fade): respect `prefers-reduced-motion` (e.g. shorter/no transitions in the theme).
  - Phone `IconButton`s (`size="small"`, ~30px) meet the 24px minimum target size but not the 44px best practice.
  - New button (both versions) does nothing yet: wire it up or mark it disabled until it does.
  - Toolbar Quick filters button shows a quick filter is on by colour only (pale green): add it to the name (e.g. `aria-label="Quick filters (1 on)"`) and/or a visible dot or count.
