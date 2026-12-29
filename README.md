# Open-Source Education

A platform where teachers can find, use and contribute to an open collection of teaching resources.

What I'm working on right now: [Work notes](docs/worknotes.md)

# First-time setup

1. Install Docker and VS Code with the Dev Containers extension.
2. Clone the repo and open the folder in VS Code.
3. Create the environment file, then set a real `POSTGRES_PASSWORD`:
   ```bash
   cp .devcontainer/.env.example .devcontainer/.env
   ```
4. `Ctrl+Shift+P` → **Dev Containers: Reopen in Container**. This starts all the containers.
5. Turn on the pre-commit hooks:
   ```bash
   cd backend
   uv run pre-commit install
   ```

## Environment variables (`.devcontainer/.env`)

| Variable            | Used for                               |
|---------------------|----------------------------------------|
| `POSTGRES_DB`       | Database name                          |
| `POSTGRES_USER`     | Database user                          |
| `POSTGRES_PASSWORD` | Database password                      |
| `REDIS_URL`         | Redis address (not used by Django yet) |

- `.env` is gitignored. Never commit it. Add new variables to `.env.example` too.
- `POSTGRES_HOST` and `POSTGRES_PORT` are set in `docker-compose.yml`, not `.env`.

# User stories

## 1. Architecture

```
As a developer,
I want to know which services and dependencies the project runs on, and what each one is for,
So that I understand how the pieces fit together.
```

| US  | Component        | Status | Docs | Important files |
|-----|------------------|--------|------|-----------------|
| 1.1 | Devcontainer     | ✅ | [development-environment](docs/architecture/development-environment.md#the-containers) | [devcontainer.json](.devcontainer/devcontainer.json) · [Dockerfile](.devcontainer/Dockerfile) · [docker-compose.yml](.devcontainer/docker-compose.yml) |
| 1.2 | Django + uv      | ✅ |  | [Dockerfile.backend](backend/Dockerfile.backend) |
| 1.3 | PostgreSQL 18    | ✅ |  |  |
| 1.4 | Redis 8          | ✅ |  |  |
| 1.5 | React + Vite     | ✅ |  |  |

## 2. Code Quality & Version Control

```
As a developer,
I want my code checked automatically and every change to go through a branch and pull request,
So that mistakes are caught early and main always works.
```

| US  | Component            | Status | Docs | Important files |
|-----|----------------------|--------|------|-----------------|
| 2.1 | Linting, formatting & pre-commit | ✅ | [linting](docs/code-quality-and-version-control/linting.md) | [devcontainer.json](.devcontainer/devcontainer.json) · [.pre-commit-config.yaml](.pre-commit-config.yaml) |
| 2.2 | Git workflow & branch protection | ✅ | [git-workflow](docs/code-quality-and-version-control/git-workflow.md) |  |
| 2.3 | CI                   | ✅ | [ci](docs/code-quality-and-version-control/ci.md) | [ci.yml](.github/workflows/ci.yml) |
| 2.4 | Frontend tests       | ✅ | [frontend-tests](docs/code-quality-and-version-control/frontend-tests.md) | [vite.config.js](frontend/vite.config.js) · [setupTests.js](frontend/src/setupTests.js) · [test-utils.jsx](frontend/src/test-utils.jsx) |

## 3. UI Design

```
As a developer,
I want one theme (colour scheme, font, styles) and one main layout for the whole app,
So that every page looks consistent.
```

| US  | Component            | Status | Docs | Important files |
|-----|----------------------|--------|------|-----------------|
| 3.1 | MUI theme & colours  | ✅ | [theme](docs/ui-design/theme.md) | [theme.js](frontend/src/theme.js) |
| 3.2 | Main layout          | ✅ | [main-layout](docs/ui-design/main-layout.md) | [MainLayout.jsx](frontend/src/layouts/MainLayout.jsx) |
| 3.3 | Sidebar              | ✅ | [sidebar](docs/ui-design/sidebar.md) | [Sidebar.jsx](frontend/src/layouts/sidebar/Sidebar.jsx) · [SidebarItem.jsx](frontend/src/layouts/sidebar/SidebarItem.jsx) · [SidebarConstants.jsx](frontend/src/layouts/sidebar/SidebarConstants.jsx) |
| 3.4 | Info sidebar         | ✅ | [info-sidebar](docs/ui-design/info-sidebar.md) | [InfoSidebar.jsx](frontend/src/components/common/infoSidebar/InfoSidebar.jsx) |

## 4. Site Identity

```
As a user,
I want to see the app's name and icon in my browser tab and on my phone's home screen,
So that I can recognise it among my other tabs and apps.
```

| US  | Component            | Status | Docs | Important files |
|-----|----------------------|--------|------|-----------------|
| 4.1 | Browser tab & icons  | ✅ | [browser-tab](docs/site-identity/browser-tab.md) | [index.html](frontend/index.html) · [site.webmanifest](frontend/public/site.webmanifest) |

## 5. Navigation

```
As a user,
I want to move between the app's pages from the sidebar,
So that I can quickly get to what I need.
```

| US  | Component            | Status | Docs | Important files |
|-----|----------------------|--------|------|-----------------|
| 5.1 | React Router & pages | ✅ | [routing](docs/navigation/routing.md) | [main.jsx](frontend/src/main.jsx) · [App.jsx](frontend/src/App.jsx) · [pages/](frontend/src/pages/) |

## Features

### Files

```
As a teacher,
I want to browse my files and folders and see details about a file,
So that I can find and manage my teaching resources.
```

| Component            | Status | Docs | Important files |
|----------------------|--------|------|-----------------|
| Files page           | 🚧 | [files](docs/features/files.md) | [FilesPage.jsx](frontend/src/pages/FilesPage.jsx) · [features/files/](frontend/src/features/files/) |
