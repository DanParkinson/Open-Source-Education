# Linting and formatting

Ruff checks and formats Python. ESLint checks JavaScript/React. pre-commit runs them on every commit.

## Commands
```bash
# python
cd /workspace/backend
uv run ruff check .
uv run ruff format .

# javascript
cd /workspace/frontend
npm run lint

# all pre-commit checks
cd /workspace/backend
uv run pre-commit run --all-files
```

## Config files
- Ruff: `backend/pyproject.toml` (`[tool.ruff]`)
- ESLint: `frontend/eslint.config.js`
- pre-commit: `.pre-commit-config.yaml`
- VS Code extensions and editor settings: `.devcontainer/devcontainer.json`

## In VS Code
- Files format on save: Python with Ruff, JSON and JavaScript with VS Code's built-in formatter.
- Lint problems are underlined as you type.
- Skip a Ruff rule on one line: `# noqa: <rule>`, e.g. `# noqa: E501`

## pre-commit
- Runs on every `git commit`: trailing whitespace, end-of-file newline, valid YAML, merge conflict markers, large files, Ruff check + format, ESLint.
- Then checks the commit message is `type(scope): message`. Not run in CI.
- If a check fails or changes files, the commit stops: review the changes, `git add -A`, commit again.
- After editing `.pre-commit-config.yaml`, stage it before committing.
