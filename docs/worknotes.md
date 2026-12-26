# Work notes

## Branch / code
- Branch: `feat/files-content`
- Code: `frontend/src/pages/FilesPage.jsx`, `frontend/src/features/files/`

## Done
- Planned: structure first for everything (toolbar, file table, folders, select a file), data added after.
- README: added `## Features` section with the Files user story (status 🚧).
- `features/files/FilesToolbar.jsx`: tab list (`Tabs` + `Tab`s with icons, `iconPosition="start"`), `tab` state; used in `FilesPage` main content.
- Tab styling: row `width: "fit-content"` + `mx: "auto"` (tabs at natural width, centred), smaller tabs (`minHeight: 0`, `minWidth: 0`, `py: 0.5`, `px: 1`, `typography: "small"`), `gap: 2` on `.MuiTabs-list`, no underline (`.MuiTabs-indicator` hidden), hover/focus/selected = `green.200` fill with `borderRadius: 2`. Toolbar `pt: 2` below the page header.
- Tabs now: All files, Your projects, Trash (Shared with you removed).
- Tried a border line under the tabs: removed (didn't look right).
- Views in a `FILE_VIEWS` list (`value`, `label`, `icon`), drawn with `.map`.
- Phones (`isPhone = useMediaQuery((theme) => theme.breakpoints.down("sm"))`): centred dropdown instead of the tabs; both share the `tab` state.
- Dropdown styling: plain `Select` (`variant="standard"`, `disableUnderline`, `aria-label="File views"`), looks like a selected tab (`green.200`, `borderRadius: 2`, small text); keyboard focus `green.300`. Menu options: rounded, `green.200` for hover/selected, `green.300` for keyboard focus.
- Toolbar row 2, left: `Breadcrumbs` path (`aria-label="File path"`, `NavigateNext` separator), starts with the current view (`FILE_VIEWS.find`), placeholder "Folder" crumb (`aria-current="page"`); small text, grey (Breadcrumbs default `text.secondary`), icons `theme.iconSize.small` (16, added to theme).
- Toolbar row 2: flex row (`justifyContent: "space-between"`, `alignItems: "center"`, `mt: 4`, `px: 2`), path left, "New" button right (`variant="contained"`, `startIcon={<AddIcon />}`, `primary.light`, `primary.main` on hover/focus, `borderRadius: 2`). Button does nothing yet.
- Refactor: `FILE_VIEWS` moved to `features/files/FilesViews.jsx` (exported, shared by the feature); tabs/dropdown moved to `features/files/toolbar/FilesViewSwitcher.jsx` (props `view`, `onChange`, owns `isPhone`); `FilesToolbar` moved into `features/files/toolbar/`.
- Lifted `view` state up to `FilesPage` (`useState("all")`), passed as `<FilesToolbar view={view} onViewChange={setView} />`; toolbar passes it on to the switcher (`tab` renamed to `view`).
- Refactor: breadcrumbs moved to `features/files/toolbar/FilesPath.jsx` (prop `view`, owns the `currentView` `.find`). `FilesToolbar` is now layout only: switcher, then path + New button.
- Theme: `shape.borderRadius` 2 → 4 (the 4px corners used everywhere); `sx` corners now `borderRadius: 1` (tabs, dropdown, menu options, New button).
- Tests: `FilesViewSwitcher.test.jsx`, `FilesPath.test.jsx`, `FilesToolbar.test.jsx`, new `FilesPage` test (switching view updates the path). Caught the phone dropdown's missing `aria-label` (put back with `inputProps={{ "aria-label": "File views" }}`). All pass.
- Docs: new `docs/features/files.md`; `theme.md` (corners, `iconSize.small`); README Files row linked.
- Commit 1 on this branch: toolbar. Branch continues (file table next), no PR yet.
- `features/files/main/FilesMain.jsx`: files main box under the toolbar in `FilesPage` (main content is now a flex column). `flexGrow: 1` (fills leftover height, grows taller than the screen), margins `mt`/`mx`/`mb: 2` (away from both sidebars), padding `p: 2`, white (`background.paper`), border `theme.shape.borderWidth` in `divider` grey, `borderRadius: 1`.
- Search bar (`main/FilesSearchbar.jsx`: Filters button + search field) built, then taken out of `FilesMain` for now.
- `main/FilesQuickFilters.jsx`: section at the top of `FilesMain`; header row "Quick filters" (left) + "Hide" button (right, not working yet).
- `main/FilesQuickFilterCard.jsx`: props `icon`, `title`, `description`; bordered box (`divider`, `borderRadius: 1`, `p: 1.5`), top row icon + title (`h3`, small icon) left and Apply button (not working yet) right, grey description under. Height from content.
- `FilesMain` is now layout only (column, margins): a filter area (eggshell, quick filters + search, border only while quick filters show, fades with `border-color` transition, `borderBottom: 0`) joined to a white main content box (bordered, `flexGrow: 1`, top corners square while joined). Table goes in the main content box.
- Search bar back under the quick filters: eggshell strip (`px: 2`, `py: 1`), pill-shaped group (`borderRadius: "999px"`, `&:focus-within` green border) with an eggshell "Search" label part and an `InputBase` (`aria-label="Search files"`).
- Quick filters hide/show: state `quickFiltersOpen` lifted to `FilesPage` (starts hidden on phones: `useState(!isPhone)`); `FilesQuickFilters` wraps the whole section in `Collapse` (`timeout` = `theme.transitions.duration.shortest`), Hide calls `onHide`; toolbar shows a "Quick filters" button only while hidden (`onShowQuickFilters`). Both buttons `aria-controls="quick-filters"`.
- Quick filter cards: Apply buttons replaced by radios; cards in a `RadioGroup` (grid), state `selectedFilter` (null = none) in `FilesQuickFilters`. Card is a `<label>` (whole card clickable); clicking the chosen card again clears it (group `onClick` compares `event.target.value`). Chosen = green border (`&:has(.Mui-checked)`), keyboard focus = `green.50` fill (`&:has(.Mui-focusVisible)`). Title/description are `span`s (no headings/paragraphs inside a label).
- Toolbar tightened (smaller `pt`/`mt`/`py`). Phones: New button shows only the + (word hidden, `aria-label="New"`); path skips the view crumb (the dropdown shows it).
- `src/hooks/useIsPhone`: shared `useMediaQuery` phone check, used by `Sidebar`, `FilesViewSwitcher`, `FilesPath`, `FilesPage`.
- Toolbar buttons use `isPhone` (`useIsPhone()`): phones get `IconButton`s (filter icon, + with `aria-label`), wider screens text `Button`s. `NEW_BUTTON_SX` shared by both New versions (light green fill, darker on hover/focus, white icon/text). Quick filters and Hide buttons: `green.200` hover/focus fill, `borderRadius: 1`, like the tabs.
- Search bar: `&:hover, &:focus-within` on the pill group turns the outline, the dividing line and the label part green (label targeted with `className="search-label"`). Phones (`isPhone`): label shows only the icon, narrower padding.
- Quick filter cards: hover border `primary.light` (rule placed before the chosen `primary.main` rule so the chosen card keeps the darker border).
- Chosen quick filter lifted to `FilesPage` (`quickFilter`, null = none): `FilesMain` passes `selected`/`onSelect` to `FilesQuickFilters`; toolbar gets `quickFilterActive` and keeps the Quick filters button `green.200` while a filter is on (`sx={[BASE_SX, condition && {...}]}`).
- Local Claude notes: `docs/claude/` (gitignored), `frontend_tests.md` = test conventions + UI accessibility checklist.
- Keyboard: tab list and menus use arrow keys (Tab key enters/leaves once), Enter/Space selects, Escape closes the menu.
- Rewrote `docs/claude/frontend_tests.md` together: what to check, file layout, general style (test names start with labels: `renders`, `actions`, `keyboard`, `accessibility`, `states`, `phone`, `page`, `bug`), accessibility checklist. `CLAUDE.md` points to it.
- Tests: `main/FilesQuickFilterCard.test.jsx` (6 tests: icon/title/description, radio value, radio name, starts not chosen, click the card, Tab + Space). All pass.
- Tests: `main/FilesQuickFilters.test.jsx` (9 tests: renders, group name, chosen/none, hidden when closed, click sends id, click again sends null, Hide, Tab + arrow keys). `renderQuickFilters(props)` pattern added to the test notes. All pass.
- Tests: `main/FilesSearchbar.test.jsx` (7 tests: icon/label/box, placeholder, name, typing, Tab, phone icon only, phone name). All pass.
- Tests: `main/FilesMain.test.jsx` (5 tests: both parts show, closed hides quick filters, chosen filter passed down, choosing and Hide reach the parent). All pass.
- Tests: `toolbar/FilesToolbar.test.jsx` rewritten in the new style (9 tests: renders, view passed down, view change, Quick filters button hidden/shown/clicked, Tab order, phone icon buttons + click). All pass.
- Tests: `toolbar/FilesPath.test.jsx` rewritten (5 tests: name, view crumb, folder crumb, `aria-current`, phone skips the view). All pass.
- Tests: `toolbar/FilesViewSwitcher.test.jsx` rewritten (10 tests: tabs + phone dropdown, each with renders, name, state, click, keyboard). All pass.
- Tests: `pages/FilesPage.test.jsx` rewritten (9 tests: header, one `h1`, info sidebar, `page:` tests for view → path, Hide / show quick filters, choose + clear a filter, phone starts hidden). All pass.
- A test timeout came up once, then didn't come back: added "speed up frontend tests" to `ideas.md`.
- Docs: `features/files.md` (state block with `quickFiltersOpen`/`quickFilter` + `useIsPhone`, toolbar buttons, new Main area table); README Files row links `useIsPhone.jsx`; `frontend-tests.md` notes the test name labels.
- Now test-driven: test first, then code, one small step at a time. Written into `docs/claude/frontend_tests.md` ("Test first") and `frontend-tests.md`. Whole test files are only rewritten when they don't meet the notes.

## Notes
- Plan after the toolbar: a files main box fills the rest of the Files page (full width, can grow taller than the screen) and holds search + filter, then the file table. Table rows point to objects that hold the actual files; columns for now: name, type, last updated.
- README: new unnumbered "Features" section in User stories; each feature gets its own user story (Files is the first).
- Toolbar: 2 sections. Top: tab list across the whole main content (All files, Your projects, Trash), no borders, floating text with icons.
- Folders: feature code goes in `src/features/<feature>/` (e.g. `features/files/`); `components/common/` stays for shared components, `pages/` for pages.
- Icons: check the name exists in `node_modules/@mui/icons-material/` (v9 has no `WorkOutline`/`DeleteOutline`; `WorkOutlined` is still solid, `WorkOutlineOutlined` is the outline briefcase).
- Changing state (`view`) is passed down as props from one owner; fixed data (`FILE_VIEWS`) and screen facts (`isPhone`) are imported/asked for where used.
- Names: `FILE_VIEWS` = all views, `option` = one item while looping (`.map`/`.find`), `view` = selected value string, `currentView` = selected view's whole object.
- Case-only rename on the Windows drive: two `mv`s via a temp name (e.g. `FIlesViews.jsx` → `FilesViews.jsx`).
- Tests check state (`aria-selected`, `aria-pressed`, `inert`), not colours: jsdom doesn't draw or apply `:hover`. Looks are checked in the browser.
- After moving a folder, restart the Vite dev server (Ctrl+C, `npm run dev`) and hard-reload (Ctrl+Shift+R) if the page stops loading.
