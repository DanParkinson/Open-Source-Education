# Next steps

In the order we're working on them. Tick items off as they're done.

## Dev Environment
- [x] Devcontainer with backend, frontend, db and redis containers
- [x] Linting and formatting: Ruff, ESLint, format on save
- [x] pre-commit hooks

## Project setup
- [x] Git workflow: feature branches and pull requests
- [x] CI: GitHub Action that runs pre-commit on every push
- [x] Branch protection on `main`: CI must pass before merging

## Frontend
- [x] Styling: MUI (Material UI) with a custom theme
- [ ] Main layout: collapsible sidebar on the left, page content on the right
- [ ] React Router for separate pages (main layout for app pages, none for login)
- [ ] Folder structure: `src/pages/`, `src/components/`, `src/data/`
- [ ] Prettier (optional)
- [ ] Vitest + React Testing Library: one test, added to CI
- [ ] Build pages with fake data

## Backend (once the frontend pages settle)
- [ ] Custom user model. ⚠️ Do this before the first `migrate`.
- [ ] Move `SECRET_KEY`, `DEBUG` and `ALLOWED_HOSTS` into `.env`
- [ ] pytest + pytest-django: one test, added to CI
- [ ] Choose how to build the API, e.g. Django REST Framework
- [ ] Connect frontend to backend: Vite proxy

## Later
- [ ] Move the project from the Windows drive (`C:\`) into the WSL filesystem: faster, no file locks, no polling needed
- [ ] Code: decide public or private repo; if public, add an "all rights reserved" LICENSE
- [ ] Teaching resources: choose a Creative Commons license (needed before teachers can upload)
