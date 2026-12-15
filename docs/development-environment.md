# Development environment

## The containers
Defined in `.devcontainer/docker-compose.yml`. VS Code starts them all when you open the folder in the devcontainer.

| Container    | Purpose                               | Address              |
|--------------|---------------------------------------|----------------------|
| devcontainer | Where I work: VS Code, terminal, git  | –                    |
| backend      | Django (`backend/`)                   | localhost:8000       |
| frontend     | React + Vite (`frontend/`)            | localhost:5173       |
| db           | PostgreSQL 18                         | internal: db:5432    |
| redis        | Redis 8                               | internal: redis:6379 |

## Installing packages
Run these from `/workspace` in the devcontainer terminal.

Docker commands need `-p open-source-education_devcontainer` (the project name VS Code uses). Without it, compose won't find the running containers and may start a second set.

**Backend (Python, uv)**
- `cd backend && uv add <package> && cd ..`
- Then rebuild: `docker compose -p open-source-education_devcontainer -f .devcontainer/docker-compose.yml up -d --build backend`
- Why: the backend container installs packages when its image is built (into `/opt/venv`).

**Frontend (npm)**
- `cd frontend && npm install <package> && cd ..` (add `-D` for tools like linters and testing)
- Then: `docker compose -p open-source-education_devcontainer -f .devcontainer/docker-compose.yml restart frontend`
- Why: the frontend container runs `npm ci` each time it starts.
