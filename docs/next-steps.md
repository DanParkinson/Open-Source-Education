# Next steps

In the order we're working on them. Tick items off as they're done.

## Dev Environment
- [x] Devcontainer with backend, frontend, db and redis containers
- [x] Linting and formatting: Ruff, ESLint, format on save
- [x] pre-commit hooks

## Project setup
- [x] Git workflow: feature branches and pull requests
- [x] CI: GitHub Action that runs pre-commit on every push
<<<<<<< HEAD
- [x] Branch protection on `main`: CI must pass before merging
=======
- [ ] Branch protection on `main`: CI must pass before merging
>>>>>>> origin/main
- [ ] LICENSE: one for the code, one for the teaching resources

## Frontend
- [ ] Choose a styling approach: CSS Modules, Tailwind or a component library
- [ ] React Router for separate pages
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
