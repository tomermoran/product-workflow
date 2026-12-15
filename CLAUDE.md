# product-workflow

The home of the `flow` plugin and the shared GitHub workflows that projects
following the process use. `README.md` explains what it is; `PROCESS.md`
describes the process itself.

## Layout

- `.claude-plugin/marketplace.json`: the marketplace, listing `flow`.
- `plugins/flow/`: the plugin. Skills in `skills/<name>/SKILL.md`, agents in
  `agents/`, hooks in `hooks/hooks.json` with their scripts in `scripts/`,
  shared rules in `reference/conventions.md`, and what `/flow:init` adds to a
  project in `templates/project/`.
- `.github/workflows/`: `node-ci.yml`, `claude-review.yml` and
  `close-finished-parents.yml` are reusable workflows that projects call;
  `validate.yml` checks this repository.
- `tests/`: tests for the hook scripts.

## Checks

- `claude plugin validate .` and `claude plugin validate ./plugins/flow`
- `node --test tests/*.test.mjs`
- `node --check` on every script

CI runs all of these on every pull request.

## Rules

- Skills, agents and templates are project-neutral. Anything specific to one
  project belongs in that project's `CLAUDE.md`, `REVIEW.md` or
  `.flow/config.json`, never here.
- Keep `PROCESS.md`, `README.md` and `reference/conventions.md` consistent
  with each other and with the skills.
- Hooks must do nothing in a project without `.flow/config.json`, and must
  never loop: a Stop hook respects `stop_hook_active`.
- Write for a product manager: plain words, decisions in product terms.

## Releasing

`plugins/flow/.claude-plugin/plugin.json` pins `version`, so users stay on a
version until it changes. For each release, bump the version (semver), add a
line to `CHANGELOG.md`, and create a matching GitHub release.

## Commits

Small and focused: one concern per commit, an imperative subject, a body that
says why. Changes reach `main` through pull requests.
