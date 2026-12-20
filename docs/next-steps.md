# Next steps

## Branch / code
- Branch: `test/existing-components`
- Code: `*.test.jsx` next to `SidebarItem.jsx`, `Sidebar.jsx`, `MainLayout.jsx`

## Steps
- [x] User story in the README (none needed: adds to 2.4 Frontend tests)
- [x] Install `@testing-library/user-event` (clicks, hovers)
- [x] SidebarItem: link with `to`, not a link without
- [x] SidebarItem: highlighted on its current page
- [x] SidebarItem: tooltip only when collapsed
- [x] Sidebar: menu button opens and closes it
- [x] Sidebar: saves open/closed, starts the way it was saved
- [x] Sidebar: phones start closed and don't save
- [x] MainLayout: shows the sidebar and the current page
- [x] `frontend-tests.md`: test lists removed (tests listed in each file instead)
- [ ] PR to `main`

## Notes
- `user-event`: `const user = userEvent.setup()`, then `await user.click(...)` / `await user.hover(...)`; tests using it are `async`.
- `NavLink` needs a router in tests: wrap in `<MemoryRouter>`. `getByRole("link", { name })` uses the accessible name (`aria-label`); `toHaveAttribute("href", ...)` checks where it goes.
- `getBy...` throws if missing (use when it should be there); `queryBy...` returns `null` (use with `.not.toBeInTheDocument()`).
- Current page: `MemoryRouter initialEntries={["/profile"]}` + `toHaveClass("active")`. Test the class, not the colour (jsdom doesn't fully work out CSS). Always test the opposite case too.
- Tooltip tests: `async` test, `const user = userEvent.setup()`, `await user.hover(...)`. `findBy...` waits up to 1s for something that appears after a delay. To prove something never appears, wait past its delay first (300ms > MUI's 100ms).
- Three query types: `getBy` (there now, throws if not), `queryBy` (maybe there, `null` if not), `findBy` (appears later, waits).
- `beforeEach(() => localStorage.clear())`: jsdom's `localStorage` lasts across tests in a file; clear it so tests don't depend on each other.
- Phone tests: `vi.stubGlobal("matchMedia", query => ({ matches: true, ... }))` fakes a phone screen (jsdom has no `matchMedia`); `afterEach(() => vi.unstubAllGlobals())` puts it back. Nested `describe` keeps the stub to the phone tests.
- Test shape: Arrange (set up), Act (click), Assert (expect).
- Each test file has a `/** */` list of its tests under the imports.
- MainLayout test: recreate the layout route in the test with a `<div>Test page</div>` page. `getByRole("navigation")` / `getByRole("main")` find the `nav` and `main` landmarks.
- NotFoundPage not tested yet: it's not built properly. Test it when it is.
