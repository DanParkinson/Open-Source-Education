# Development environment

Everything is defined in `.devcontainer/`. VS Code starts all the containers when you choose **Dev Containers: Reopen in Container**.

## Files in `.devcontainer/`

| File                 | What it does |
|----------------------|--------------|
| `devcontainer.json`  | VS Code setup: which container to open, tools (Python 3.12, Node 24, Docker), extensions, editor settings (format on save) |
| `Dockerfile`         | Image for the devcontainer: Ubuntu, plus `uv` and a folder for Claude Code's settings |
| `docker-compose.yml` | All five containers, how they connect, ports and volumes |
| `.env.example`       | Template for `.env` (database settings). See the README's first-time setup |

## The containers

| Container    | Purpose                              | Address              |
|--------------|--------------------------------------|----------------------|
| devcontainer | Where I work: VS Code, terminal, git | –                    |
| backend      | Django (`backend/`)                  | localhost:8000       |
| db           | PostgreSQL 18                        | internal: db:5432    |
| redis        | Redis 8                              | internal: redis:6379 |
| frontend     | React + Vite (`frontend/`)           | localhost:5173       |

- Ports are bound to `127.0.0.1`: only reachable from this computer.
- Containers reach each other by name, e.g. Django connects to `db`.

## Devcontainer
- Shares the whole repo at `/workspace`.
- Has Python, Node, `uv` and the Docker CLI, so it can control the other containers from the terminal.
- `claude_config` volume keeps Claude Code's history and settings between rebuilds.

## Backend

**backend (Django)**
- Built from `backend/Dockerfile.backend`. Python packages are installed into `/opt/venv` when the image is built.
- Shares `backend/`, so code changes reload automatically.
- Reads `.env`. `POSTGRES_HOST` and `POSTGRES_PORT` are set in `docker-compose.yml`.
- Waits for `db` and `redis` to be healthy before starting.

**db (PostgreSQL 18)**
- Data is kept in the `postgres_data` volume, so it survives rebuilds.
- Health check: `pg_isready`.

**redis (Redis 8)**
- Saves its data to the `redis_data` volume (`--appendonly yes`).
- Health check: `redis-cli ping`.
- Not used by Django yet.

## Frontend

**frontend (React + Vite)**
- Uses the ready-made `node:24-bookworm-slim` image (no Dockerfile).
- Runs as user `node` (UID 1000, same as `vscode`), so both can write to `node_modules`.
- On start: `npm ci`, then the Vite dev server at localhost:5173.
- Updates on save: Vite polls for changes (`vite.config.js`).
- Shares `frontend/`.

## Installing packages
Run these from `/workspace` in the devcontainer terminal.

**Backend (Python, uv)**
```bash
cd backend
uv add <package>
cd ..
docker compose -p open-source-education_devcontainer -f .devcontainer/docker-compose.yml up -d --build backend
```
The rebuild is needed because the backend container installs packages when its image is built.

**Frontend (npm)**
```bash
cd frontend
npm install <package>
```
- Add `-D` for tools like linters and testing.
- No restart needed: the frontend container shares `frontend/`, so new packages are picked up straight away.
- If Vite shows import errors, restart it:
  ```bash
  docker compose -p open-source-education_devcontainer -f .devcontainer/docker-compose.yml restart frontend
  ```
- Check for known security problems: `npm audit`. Fix with `npm audit fix` (stop the frontend container first).
