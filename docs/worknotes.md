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
- Keyboard: tab list and menus use arrow keys (Tab key enters/leaves once), Enter/Space selects, Escape closes the menu.

## Notes
- README: new unnumbered "Features" section in User stories; each feature gets its own user story (Files is the first).
- Toolbar: 2 sections. Top: tab list across the whole main content (All files, Your projects, Trash), no borders, floating text with icons.
- Folders: feature code goes in `src/features/<feature>/` (e.g. `features/files/`); `components/common/` stays for shared components, `pages/` for pages.
- Icons: check the name exists in `node_modules/@mui/icons-material/` (v9 has no `WorkOutline`/`DeleteOutline`; `WorkOutlined` is still solid, `WorkOutlineOutlined` is the outline briefcase).
- Changing state (`view`) is passed down as props from one owner; fixed data (`FILE_VIEWS`) and screen facts (`isPhone`) are imported/asked for where used.
- Names: `FILE_VIEWS` = all views, `option` = one item while looping (`.map`/`.find`), `view` = selected value string, `currentView` = selected view's whole object.
- Case-only rename on the Windows drive: two `mv`s via a temp name (e.g. `FIlesViews.jsx` → `FilesViews.jsx`).
- Tests check state (`aria-selected`, `aria-pressed`, `inert`), not colours: jsdom doesn't draw or apply `:hover`. Looks are checked in the browser.
- After moving a folder, restart the Vite dev server (Ctrl+C, `npm run dev`) and hard-reload (Ctrl+Shift+R) if the page stops loading.
