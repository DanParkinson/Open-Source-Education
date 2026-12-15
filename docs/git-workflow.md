# Git workflow

Never commit straight to `main`. Every change goes through a branch and a pull request.

## Steps
1. Start from an up-to-date `main`:
   `git switch main && git pull`
2. Create a branch: `git switch -c <type>/<short-description>`
3. Make the change, update `docs/`, then commit (pre-commit runs).
4. Push: `git push -u origin <branch>` the first time, then just `git push`.
5. On GitHub, open a pull request into `main`, then merge it.
6. Clean up:
   `git switch main && git pull && git branch -d <branch>`

## Naming
- Branches: `type/short-description`, e.g. `docs/git-workflow`, `feat/resource-page`
- Commits: `type(scope): message`, all lowercase, e.g. `docs(git): add workflow doc`
- Types: `feat` (new feature), `fix` (bug fix), `docs`, `chore` (setup, tooling, config)

Run git commands from `/workspace`.
