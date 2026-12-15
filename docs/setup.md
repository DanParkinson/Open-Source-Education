# First-time setup

1. Install Docker and VS Code with the Dev Containers extension.
2. Clone the repo and open the folder in VS Code.
3. Create the environment file:
   `cp .devcontainer/.env.example .devcontainer/.env`
   then set a real `POSTGRES_PASSWORD`.
4. `Ctrl+Shift+P` → **Dev Containers: Reopen in Container**. This starts all the containers.
5. Turn on the pre-commit hooks: `cd backend && uv run pre-commit install`

## Environment variables (`.devcontainer/.env`)
| Variable            | Used for                               |
|---------------------|----------------------------------------|
| `POSTGRES_DB`       | Database name                          |
| `POSTGRES_USER`     | Database user                          |
| `POSTGRES_PASSWORD` | Database password                      |
| `REDIS_URL`         | Redis address (not used by Django yet) |

- `.env` is gitignored. Never commit it. Add new variables to `.env.example` too.
- `POSTGRES_HOST` and `POSTGRES_PORT` are set in `docker-compose.yml`, not `.env`.
