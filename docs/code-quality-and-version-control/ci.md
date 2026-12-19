# CI (GitHub Actions)

Workflow: `.github/workflows/ci.yml`

## When it runs
- On every pull request
- On every push to `main` (after a PR is merged)

## What it runs
- pre-commit on all files: tidy-up checks, Ruff, ESLint (see `linting.md`)
- Frontend tests: `npx vitest run` (see `frontend-tests.md`)

## Checking results
- On GitHub: the **Actions** tab, or the checks section at the bottom of a PR
- If it fails, open the failed step to see the log
