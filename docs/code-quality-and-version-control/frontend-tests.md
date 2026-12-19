# Frontend tests

Vitest + React Testing Library. Test files sit next to the code they test: `<Name>.test.jsx`.

## Commands
```bash
# run tests (watch mode, q to quit)
cd /workspace/frontend
npm test

# run once
npx vitest run

# coverage report, then open frontend/coverage/index.html
npm run coverage
```

## Setup
- `frontend/vite.config.js` (`test` section): fake browser (jsdom), setup file, coverage.
- `frontend/src/setupTests.js`: jest-dom checks, fresh page after each test.
- CI runs `npx vitest run` in the `pre-commit` job.

## Sidebar
- `layouts/sidebar/SidebarItem.test.jsx`
  - Shows its label, so a button is never blank.

## Routing
- `App.test.jsx` (pages are mocked: only checks address → page component)
  - Each address loads its page component: `/`, `/profile`, `/settings`.
  - An unknown address loads the "Page not found" page.
