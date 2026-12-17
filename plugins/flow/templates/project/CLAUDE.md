# <Project name>

<One paragraph: what the product is, who it's for, and its current stage.>
Product brief: `docs/brief.md`. Roadmap: `docs/roadmap.md`.

## Process

This project follows the flow process (the `flow` plugin from
tomermoran/product-workflow): `/flow:roadmap`, `/flow:release`,
`/flow:feature`, `/flow:wave`, `/flow:ship`, `/flow:status`,
`/flow:sync-spec`, `/flow:adr`. Each feature's spec, design, plan and tasks
live in `specs/NNN-<feature>/`. Code review uses the built-in `/code-review`
with the rules in `REVIEW.md`.

- Status lives in GitHub; `docs/` and `specs/` hold intent.
- Every change reaches `main` through a pull request that passes CI. The
  person merges; agents never do.

## Commands

- `<dev command>`: <what it runs>
- `<test commands>`: <what each covers>
- `<lint, typecheck, build>`

Never run production commands (deploys, production migrations or seeds)
without the person's explicit go-ahead.

## Rules

Only what Claude can't learn from the code. Rules for one area of the code
go in `.claude/rules/<area>.md` with a `paths:` filter, so they load only
there.

### <Rule area, such as "No hardcoded strings">
- <Rule, stated so a reviewer can check it>

### No personal data in the repo
- Never put real people's names, emails, photos or other personal details
  in code, docs, fixtures, tests, stories or prompts. Example data is
  obviously fictional.

### Commits
- Small and focused: one concern per commit, an imperative subject, a body
  that says why.
