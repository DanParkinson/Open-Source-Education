# Git workflow

Never commit straight to `main`. Every change goes through a branch and a pull request.
Run git commands from `/workspace`.

## 1. Start from an up-to-date `main`
```bash
git switch main
git pull
```

## 2. Create a branch
```bash
git switch -c <type>/<short-description>
```

## 3. Make the change, update `docs/`, commit
```bash
git add -A
git commit -m "<type>(<scope>): <message>"
```
pre-commit runs on every commit. If it changes files, run both commands again.

## 4. Push
First push of a new branch:
```bash
git push -u origin <branch>
```
After that:
```bash
git push
```

## 5. Pull request on GitHub
1. Open the **Compare & pull request** banner (or **Pull requests → New pull request**).
2. Base: `main`. Compare: your branch.
3. Check the **Files changed** tab.
4. Merge with **Squash and merge**. Check the commit title follows the naming rules.

## 6. Clean up locally
```bash
git switch main
git pull
git branch -D <branch>
```
`-D` (capital) is needed because squash merges make a new commit, so git doesn't see the branch as merged.

## Naming
- Branches: `type/short-description`, e.g. `docs/git-workflow`, `feat/resource-page`
- Commits: `type(scope): message`, all lowercase, no space before `(`, e.g. `docs(git): add workflow doc`
  - Checked by a pre-commit hook. The **Squash and merge** title on GitHub is not checked: check it yourself.
- Types: `feat` (new feature), `fix` (bug fix), `docs`, `chore` (setup, tooling, config), `ci`, `test`, `refactor`

## Branch protection
Ruleset **Protect main** (GitHub: Settings → Rules → Rulesets).
- `main` only changes through a pull request. Direct pushes are rejected.
- The `pre-commit` CI check must pass before merging.
- `main` can't be deleted or force-pushed.

## Branch protection
Ruleset **Protect main** (GitHub: Settings → Rules → Rulesets).
- `main` only changes through a pull request. Direct pushes are rejected.
- The `pre-commit` CI check must pass before merging.
- `main` can't be deleted or force-pushed.

## Useful clean-up commands
List local branches (`*` marks the current one):
```bash
git branch
```

Remove local references to branches deleted on GitHub:
```bash
git fetch --prune
```

List local branches whose GitHub branch is gone (safe to delete):
```bash
git branch -vv
```
They show `[gone]`.

Delete a local branch:
```bash
git branch -D <branch>
```
