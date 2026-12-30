---
description: Set up the current repository to follow the flow process - config, folders and templates, labels, project settings, review rules and CI - in one pull request. Use once per project, new or existing.
disable-model-invocation: true
argument-hint: "[notes about the project]"
---

# Set up a project for flow

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`. Templates are in `${CLAUDE_PLUGIN_ROOT}/templates/project/`.

Notes from the person: $ARGUMENTS

## 1. Look before changing anything

- Read `CLAUDE.md`, `AGENTS.md`, `README.md`, the package manifest (`package.json` or equivalent), `.claude/settings.json`, `.claude/rules/`, `.github/workflows/`, `docs/` and `REVIEW.md` if present.
- Find the project's real commands: lint, typecheck, unit tests, component or story tests, evals, build.
- Check the repository: `gh repo view --json nameWithOwner,visibility,defaultBranchRef`.

Show the person a short plan: files to add, files to change and how, labels to create, the commands for `.flow/config.json`, and any `CLAUDE.md` slimming (below). Wait for approval.

## 2. Add the files

On a branch `flow/init`. Never overwrite an existing file wholesale; merge into it.

| Template | Goes to | Notes |
| --- | --- | --- |
| `.flow/config.json` | same | `checks.beforeFinish`: lint, typecheck and the fast tests, not slow browser tests. `filePattern` matches the source files they cover. |
| `CLAUDE.md` | same | New projects only. For existing ones, add the "Process" section and slim the file (below). |
| `REVIEW.md` | same | Fill "Always check" with the project's rules that lint can't catch. The built-in `/code-review` reads it. |
| `.claude/settings.json` | same | Merge `permissions`, `extraKnownMarketplaces` and `enabledPlugins`; keep the project's own rules. |
| `docs/roadmap.md`, `docs/releases/`, `docs/adr/0000-template.md` | same | Planning documents. |
| `specs/` | `specs/` | Create the folder with a `README.md` saying it holds one folder per feature. Don't copy `_template`; the skills read it from the plugin. |
| `.github/workflows/ci.yml` | same | Only if the project has no CI. Set `checks` to the project's commands. |
| `.github/workflows/close-finished-parents.yml` | same | Closes stories and features once their sub-issues close. |
| `.mcp.json` | same | Projects with a user interface only: the browser the `first-time-user` agent uses. Merge into an existing file. Set `firstUse` in `.flow/config.json` to how the app starts locally with sample data (on a port of its own, never the real product's), or `enabled: false` with no interface. Where the app can show real people's data, set `requireText` to something only its test or sample mode shows. |

**Slim `CLAUDE.md` for existing projects.** It loads on every request, so it should stay under about 200 lines and hold only what Claude can't learn from the code. Propose moving rules that apply to one area into `.claude/rules/<area>.md` with a `paths:` filter, so they load only when Claude works there (for example design-system rules scoped to the components folder). Move multi-step procedures into skills. Keep every rule; only where it lives changes.

## 3. Labels

Create the missing ones with `gh label create`: `feature`, `story`, `stage:spec`, `stage:design-review`, `stage:ready`, `stage:building`.

## 4. Check and open the pull request

Validate every JSON file you touched, run each command in `.flow/config.json` once to prove it works, commit one concern per commit, push, and open "Adopt the flow process".

## 5. What only the person can do

List these with exact clicks in your final message:

1. **Merge the pull request.**
2. **Add the flow plugin to their claude.ai account** at claude.ai/customize/plugins (marketplace `tomermoran/product-workflow`), so cloud sessions load it too.
3. **Protect the base branch:** Settings → Rules → Rulesets → New branch ruleset, targeting the default branch: "Require a pull request before merging", "Require status checks to pass" (the CI check shows as `ci / check` after its first run, or `check` for a project's own CI), and "Block force pushes".
4. **Delete merged branches automatically:** Settings → General → "Automatically delete head branches".
5. **For the first-use check in cloud sessions:** make sure the cloud environment can run a browser: add `npx playwright install --with-deps chromium` to its setup script if the project doesn't install one already. On their own computer, approve the `playwright` server once when Claude Code asks.
