# product-workflow

The home of the `flow` plugin and the shared GitHub workflows that projects
following the process use. `README.md` explains what it is; `PROCESS.md`
describes the process and why it's built this way.

## Layout

- `.claude-plugin/marketplace.json`: the marketplace, listing `flow`.
- `plugins/flow/`: the plugin. Skills in `skills/<name>/SKILL.md` (the
  `feature` skill keeps one guide per step beside it), the plan reviewer and the first-time user in
  `agents/`, the before-finish hook in `hooks/hooks.json` with its script in
  `scripts/`, shared rules in `reference/conventions.md`, and project
  templates in `templates/project/`.
- `.github/workflows/`: `node-ci.yml` and `close-finished-parents.yml` are
  reusable workflows projects call; `validate.yml` checks this repository.
- `watch/`: the guidance watcher's sources and the weekly triage instructions;
  the watcher itself is `.github/workflows/watch-guidance.yml` with its script
  in `.github/scripts/`. Snapshots live on the `watch-data` branch.
- `tests/`: tests for the hook and the watcher. `evals/`: scenarios for the
  skills.

## Checks

- `claude plugin validate .` and `claude plugin validate ./plugins/flow`
- `node --test tests/*.test.mjs`
- `node --check` on every script

CI runs all of these on every pull request. Run the relevant `evals/`
scenarios by hand before releasing a change to a skill.

## Rules

- Skills, the agent and templates are project-neutral. Anything specific to
  one project belongs in that project's `CLAUDE.md`, `.claude/rules/`,
  `REVIEW.md` or `.flow/config.json`.
- Keep `PROCESS.md`, `README.md` and `reference/conventions.md` consistent
  with each other and with the skills.
- Keep skills short: `SKILL.md` under 500 lines, details one file away.
- Don't add agents. A step runs in the main session unless independence is
  the point, as for the plan reviewer and the first-time user.
- The hook does nothing in a project without `.flow/config.json`, and never
  loops: it respects `stop_hook_active`.
- Write for a product manager: plain words, decisions in product terms.

## Releasing

`plugins/flow/.claude-plugin/plugin.json` pins `version`, so users stay on a
version until it changes. For each release, bump the version (semver), add an
entry to `CHANGELOG.md`, and create a matching GitHub release.

## Commits

Small and focused: one concern per commit, an imperative subject, a body that
says why. Changes reach `main` through pull requests.
