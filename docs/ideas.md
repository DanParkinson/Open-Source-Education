# Ideas

Ideas for later work. Move an idea into `worknotes.md` when planning a branch.

## Now (this branch, before the PR)

Accessibility fixes from the Files page check (2026-12-25). One at a time, each with a test.

### Quick filters
- Give the section `id="quick-filters"`: the Hide and toolbar Quick filters buttons have `aria-controls="quick-filters"`, which points at nothing.
- Add `aria-expanded` to the Hide and Quick filters buttons, so screen readers hear open/closed.
- Don't lose focus when Hide or Quick filters is pressed (the button disappears): move focus to the other button or the opened section.
- Make the "Quick filters" title an `h2` (it's a `p`; the page only has the `h1` "Files"), and name the section with `aria-labelledby`.
- Radios: add `aria-describedby` pointing at each card's description (they're named by the title only).
- Clicking the chosen card again clears it, which isn't normal radio behaviour: consider a visible "Clear" button too.
- Toolbar Quick filters button shows a filter is on by colour only: add it to the name (e.g. `aria-label="Quick filters (1 on)"`) and/or show a dot or count.

### Search
- Wrap it in a search landmark (`role="search"`).
- Check the placeholder text contrast.

### Toolbar
- New button: white on `primary.light` is about 2.6:1 (needs 4.5:1 for small text).
- New button (both versions) does nothing yet: wire it up, or disable it until it does.
- Phone `IconButton`s (`size="small"`, ~30px): meet the 24px minimum, not the 44px best practice.

### Whole app
- Check dark mode contrast (e.g. `primary.main` text, `text.disabled`).
- Animations (sidebars, quick filters `Collapse`, border fade): respect `prefers-reduced-motion` (e.g. shorter or no transitions in the theme).

## Future work

### Files page
- Files path (`FilesPath` breadcrumbs) on phones: long paths and the New button won't fit on one row. Design not decided.
- View tabs: when the file table is built, give it `role="tabpanel"`, linked to the selected tab (`aria-labelledby` / tab `aria-controls`).

### Files filter panel
- Add filters button: open a list of less-used sections (e.g. last updated, subtopic) and add the chosen ones to the panel.
- Combine quick filters with the panel:
  - One central source in `FilesPage` that joins `quickFilter` and `selectedFilters` for the table (and the Django query).
  - Decide whether a quick filter counts in the panel's count and Clear.
  - If `FilesPage` gets crowded, group the filter state (an object or a `useFileFilters()` hook).
- Real sections from Django instead of `SAMPLE_FILTER_SECTIONS`, with loading, empty and error states.
- Other section types:
  - "Last updated": presets or a date range (via `type`).
  - Subtopic: options depend on the ticked topic.

### Tests
- Speed up frontend tests: they're getting slow (one timeout while rewriting the Files tests, not seen since). Slowest: tests that open menus or wait for `Collapse` (keyboard and `page:` tests).

### Devcontainer
- Run `git config --global --add safe.directory /workspace` automatically (e.g. `postCreateCommand` in `.devcontainer/devcontainer.json`), so the "dubious ownership" error doesn't come back after a rebuild. Own `chore` branch.

### Before the first deploy
Keep unfinished pages out of production. Pick one:
- **Option 1, a `develop` branch:**
  - Features merge into `develop` (optionally deployed to a staging site).
  - `develop` merges into `main` when a page is finished.
  - Needs CI, branch protection and PRs set up for `develop` too.
- **Option 2, feature flags:**
  - Everything merges into `main`.
  - Unfinished pages are hidden behind a switch (e.g. `VITE_SHOW_FILES`) on the route and the sidebar link.
  - Each page is released by flipping its switch.
