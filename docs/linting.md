# Linting and formatting

| Tool       | What it checks                  | Config file                              |
|------------|---------------------------------|------------------------------------------|
| Ruff       | Python: lint + format           | `backend/pyproject.toml` (`[tool.ruff]`) |
| ESLint     | JavaScript/React: lint          | `frontend/eslint.config.js`              |
| pre-commit | Runs the checks on every commit | `.pre-commit-config.yaml`                |

VS Code extensions and editor settings: `.devcontainer/devcontainer.json`.

## In VS Code
- Files format on save: Python with Ruff, JSON and JavaScript with VS Code's built-in formatter.
- Lint problems are underlined as you type.
- Skip a Ruff rule on one line: add `# noqa: <rule>`, e.g. `# noqa: E501`.

## Run by hand (from `/workspace`)
- Python lint: `cd backend && uv run ruff check .`
- Python format: `cd backend && uv run ruff format .`
- JavaScript lint: `cd frontend && npm run lint`
- All pre-commit checks: `cd backend && uv run pre-commit run --all-files`

## pre-commit
- Runs on every `git commit`: trailing whitespace, end-of-file newline, valid YAML, leftover merge conflict markers, large files, Ruff check + format, ESLint.
- Also checks the commit message is `type(scope): message` (conventional commits). Runs after the file checks pass. Not run in CI.
- If a check fails or changes files, the commit stops: review the changes, `git add -A`, commit again.
- If you edit `.pre-commit-config.yaml`, stage it before committing.
- After a fresh clone, turn it on once: `cd backend && uv run pre-commit install`
