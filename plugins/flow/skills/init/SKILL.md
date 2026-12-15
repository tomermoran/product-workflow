---
description: Set up the current repository to follow the flow process - config, document templates, labels, project settings, review guide and CI. Use once per project, new or existing.
disable-model-invocation: true
argument-hint: "[notes about the project]"
---

# Set up a project for flow

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` first. Templates live in `${CLAUDE_PLUGIN_ROOT}/templates/project/`.

Notes from the person, if any: $ARGUMENTS

## 1. Look before changing anything

- Read `CLAUDE.md`, `AGENTS.md`, `README.md`, `package.json` (or the equivalent for the stack), existing `.claude/settings.json`, `.github/workflows/`, `docs/` and `REVIEW.md` if present.
- Work out the project's real commands: lint, typecheck, unit tests, component or story tests, evals, build.
- Check the GitHub repository: `gh repo view --json nameWithOwner,visibility,defaultBranchRef`.

Then show the person a short plan: which files you'll add, which you'll change (and how), which labels you'll create, and the commands you'll put in `.flow/config.json`. Wait for their approval.

## 2. Add the files

Work on a branch named `flow/init`. Never overwrite an existing file wholesale: merge into it and keep everything the project already has.

| Template | Goes to | Notes |
| --- | --- | --- |
| `.flow/config.json` | `.flow/config.json` | Fill `checks` with the project's real commands. `filePattern` matches the source files those checks cover. `beforeFinish` runs typecheck and the fast tests, not the slow browser tests. |
| `CLAUDE.md` | `CLAUDE.md` | New projects only. For an existing one, add a short "Process" section pointing to the flow skills and leave the rest as it is. |
| `REVIEW.md` | `REVIEW.md` | Fill the project-specific rules from `CLAUDE.md` into "Always check". |
| `.claude/settings.json` | `.claude/settings.json` | Merge `permissions` and `enabledPlugins`. Keep the project's own rules. |
| `docs/` templates | `docs/` | Only the folders: `docs/roadmap.md` (from the template), `docs/releases/`, `docs/features/`, `docs/adr/` with the template ADR. |
| `.github/workflows/ci.yml` | same path | Only if the project has no CI yet. It calls the shared workflow; set the `checks` input to the project's commands. |
| `.github/workflows/claude-review.yml` | same path | Adds an automatic Claude review to every pull request. |
| `.github/workflows/close-finished-parents.yml` | same path | Closes features and stories once all their sub-issues close. |

Add `.flow/drafts/` to `.gitignore`.

## 3. Create the labels

Create any that don't exist yet (`gh label create <name> --color <hex> --description <text>`, skipping ones that already exist):

`feature`, `story`, `task`, `design`, `frontend`, `backend`, `qa`, `stage:spec`, `stage:design-review`, `stage:ready`, `stage:building`.

## 4. Check and open a pull request

- Validate every JSON file you touched.
- Run the commands you put in `.flow/config.json` once, to prove they work.
- Commit one concern per commit, push, and open a pull request titled "Adopt the flow process".

## 5. Tell the person what only they can do

List these, with the exact clicks, in your final message:

1. **Merge the pull request** after reviewing it.
2. **Add the review secret**, if the review workflow was added: run `claude setup-token` in a terminal, then add the token as a repository secret named `CLAUDE_CODE_OAUTH_TOKEN` (Settings → Secrets and variables → Actions → New repository secret).
3. **Protect the base branch:** Settings → Rules → Rulesets → New branch ruleset, targeting the default branch, with "Require a pull request before merging" and "Require status checks to pass", and "Block force pushes". The CI check to require appears as `ci / check` once CI has run on a pull request (or `check` if the project kept its own CI workflow).
4. **Turn on automatic branch deletion:** Settings → General → "Automatically delete head branches".
