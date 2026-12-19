# Git workflow

Never commit straight to `main`. Every change goes through a branch and a pull request.
Run git commands from `/workspace`.

## Workflow commands
```bash
# branching
git switch main
git pull
git switch -c <type>/<short-description>

# committing
git add -A
git commit -m "<type>(<scope>): <message>"
# pre-commit runs here

# Pushing
git push -u origin <branch>

# local branch cleanup
git switch main
git pull
git branch -D <branch>
```

## Naming Conventions
- Branches: `type/short-description`, e.g. `docs/git-workflow`, `feat/resource-page`
- Commits: `type(scope): message`, all lowercase, no space before `(`, e.g. `docs(git): add workflow doc`
  - Checked by a pre-commit hook. The **Squash and merge** title on GitHub is not checked: check it yourself.
- Types: `feat` (new feature), `fix` (bug fix), `docs`, `chore` (setup, tooling, config), `ci`, `test`, `refactor`

## Branch protection
Ruleset **Protect main** (GitHub: Settings → Rules → Rulesets).
- `main` only changes through a pull request. Direct pushes are rejected.
- The `pre-commit` CI check must pass before merging.
- `main` can't be deleted or force-pushed.

## Useful clean-up commands

```bash
# List local branches (`*` marks the current one):
git branch

# Remove local references to branches deleted on GitHub:
git fetch --prune

# List local branches whose GitHub branch is gone (safe to delete):
git branch -vv

# Delete a local branch:
git branch -D <branch>
```
