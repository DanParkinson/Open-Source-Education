# Frontend tests

Vitest + React Testing Library. Test files sit next to the code they test: `<Name>.test.jsx`.
Test first: write a failing test for the next small step, then the code that makes it pass.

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
- `frontend/src/test-utils.jsx`: `render` wrapped in the app theme. Tests import `render, screen` from it, not `@testing-library/react`.
- `@testing-library/user-event` for clicks and hovers.
- `frontend/src/sampleData/`: sample data shaped like the API, used by tests (and pages until real data).
- CI runs `npx vitest run` in the `pre-commit` job.
- Tests are listed at the top of each test file.
- Test names start with what they cover: `renders`, `actions`, `keyboard`, `accessibility`, `states`, `phone`, `page`, `bug` (e.g. `it("phone, actions: ...")`).
