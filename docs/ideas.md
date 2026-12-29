# Ideas

Ideas for later work. Check it when planning a branch.

## Now (this branch, before the PR)

Docs move into the code: a Google style docstring at the top of each file (summary, description, `Args:`, `Returns:`). Paths are under `frontend/`. Tick off as we go.

### Layout and app
- [x] `src/main.jsx`
- [x] `src/App.jsx` (routing)
- [x] `src/layouts/MainLayout.jsx`
- [x] `src/layouts/sidebar/Sidebar.jsx`
- [x] `src/layouts/sidebar/SidebarItem.jsx`
- [x] `src/layouts/sidebar/SidebarConstants.jsx`
- [x] `index.html` (browser tab and icons)

### Theme and shared
- [x] `src/theme.js`
- [x] `src/hooks/useIsPhone.jsx`
- [x] `src/components/common/PageHeader.jsx`
- [x] `src/components/common/ScrollArea.jsx`

### Info sidebar
- [x] `src/components/common/infoSidebar/InfoSidebar.jsx`
- [x] `src/components/common/infoSidebar/InfoSidebarTabButton.jsx`
- [x] `src/components/common/infoSidebar/InfoSidebarPanelHeader.jsx`
- [x] `src/components/common/infoSidebar/InfoSidebarTabs.jsx`
- [x] `src/components/common/infoSidebar/InfoSidebarConstants.jsx`

### Pages
- [x] `src/pages/FilesPage.jsx`
- [x] `src/pages/HomePage.jsx`
- [x] `src/pages/ProfilePage.jsx`
- [x] `src/pages/SettingsPage.jsx`
- [x] `src/pages/NotFoundPage.jsx`

### Files feature
- [x] `src/features/files/FilesViews.jsx`
- [x] `src/features/files/toolbar/FilesToolbar.jsx`
- [x] `src/features/files/toolbar/FilesViewSwitcher.jsx`
- [x] `src/features/files/toolbar/FilesPath.jsx`
- [x] `src/features/files/main/FilesMain.jsx`
- [x] `src/features/files/main/FilesSearchbar.jsx`
- [x] `src/features/files/main/quickfilters/FilesQuickFilters.jsx`
- [x] `src/features/files/main/quickfilters/FilesQuickFilterCard.jsx`
- [x] `src/features/files/main/quickfilters/FilesQuickFiltersConstants.jsx`
- [x] `src/features/files/main/filters/FilesFilterPanel.jsx`
- [x] `src/features/files/main/filters/FilesFilterHeader.jsx`
- [x] `src/features/files/main/filters/FilesFilterSection.jsx`
- [x] `src/features/files/main/filters/FilesFilterConstants.jsx`

### Sample data and testing
- [x] `src/sampleData/FilterSections.jsx`
- [x] `src/test-utils.jsx`
- [x] `src/setupTests.js`

### After the files
- [x] README: user story tables drop the Docs column (or link only the docs that are left)
- [x] `CLAUDE.md`: Documentation rules (code explained in file docstrings; `docs/` only for external setup and decisions)

## Future work

### Files page
- Files path (`FilesPath` breadcrumbs) on phones: long paths and the New button won't fit on one row. Design not decided.
- New button: disabled until it does something. Build what it makes (new file, folder, collection…), then enable it.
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

### Accessibility
- Input borders: search boxes use `divider` (`neutral.200`) as their resting border, about 1.5:1 on white (inputs' edges need 3:1). E.g. `neutral.400` is 4.7:1. Dark mode's `divider` is about 1.3:1.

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
