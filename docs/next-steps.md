# Next steps

## Branch / code
- Branch: `feat/frontend-tests`
- Code: `frontend/vite.config.js`, `frontend/package.json`, test files next to the code they test, `.github/workflows/ci.yml`

## Steps
- [x] User story in the README (2.4 Frontend tests)
- [x] Install Vitest, React Testing Library and jsdom (dev dependencies)
- [x] Configure Vitest in `vite.config.js`, add `npm test`
- [x] Test: `SidebarItem` shows its label
- [x] Test: unknown address shows "Page not found"
- [x] Test: each address loads the right page component (mocked pages)
- [x] Test coverage report (`npm run coverage`)
- [x] Run the tests in CI (step in the `pre-commit` job)
- [x] Fill out the longer-lasting docs from these notes, including a tests doc: each test, grouped by concept, saying what it checks
- [ ] PR to `main`

## Notes
- Dev dependencies (`npm install --save-dev`): `vitest` (runs tests), `jsdom` (fake browser in Node), `@testing-library/react` (`render`, `screen`), `@testing-library/dom` (needed by the React one), `@testing-library/jest-dom` (`toBeInTheDocument()` etc.).
- Config: `test` section at the top level of `vite.config.js` (not inside `server`, or it's ignored): `environment: "jsdom"`, `setupFiles: "./src/setupTests.js"`.
- `setupTests.js`: adds jest-dom checks to `expect`, `cleanup()` after each test (fresh page every test).
- `npm test` = watch mode (re-runs on save, `q` to quit). `vitest run` = once (for CI).
- Tests sit next to the code: `<Name>.test.jsx`. `describe` groups, `it("does X")` is one test, `render` draws, `screen.getByText` finds (throws if missing), `expect(...).toBeInTheDocument()` checks.
- Make a new test fail once on purpose, to prove it checks something.
- Coverage: `@vitest/coverage-v8` (same version as `vitest`), `coverage.include: ["src/**"]` so untested files show as 0%. `npm run coverage` → terminal table + `frontend/coverage/index.html` (gitignored).
- Coverage = which code ran, not whether it was checked. Use it to find untested code; don't chase 100%.
- Routing tests: `MemoryRouter initialEntries={["/banana"]}` around `<App />` (fake address, no browser address bar). `getByRole("heading", { name })` is stricter than `getByText` and the recommended first choice.
- Routing test mocks the pages: `vi.mock("./pages/ProfilePage", () => ({ default: () => <div>ProfilePage</div> }))`. Tests only "address → component"; whether a page draws properly belongs in that page's own test.
- `it.each([[...], ...])("%s loads %s", ...)` runs one test per row; `%s` fills in the name.
- CI: last step in the `pre-commit` job, `npx vitest run` in `frontend` (runs once; `npm test` would hang in watch mode). Already a required check, so failing tests block the merge.
