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
Run these from the devcontainer terminal.

**Backend (Python, uv)**
- `cd backend && uv add <package>`
- Then rebuild: `docker compose -f .devcontainer/docker-compose.yml up -d --build backend`
- Why: the backend container installs packages when its image is built (into `/opt/venv`).

**Frontend (npm)**
- `cd frontend && npm install <package>` (add `-D` for tools like linters and testing)
- Then: `docker compose -f .devcontainer/docker-compose.yml restart frontend`
- Why: the frontend container runs `npm ci` each time it starts.

## Useful commands
- See running containers: `docker ps`
