# <Project name>

<One paragraph: what the product is, who it's for, and its current stage.>
Product brief: `docs/brief.md`. Roadmap: `docs/roadmap.md`.

## Process

This project follows the flow process (the `flow` plugin from
tomermoran/product-workflow). Plan and build through its skills:
`/flow:roadmap`, `/flow:release`, `/flow:feature`, `/flow:wave`,
`/flow:review`, `/flow:ship`, `/flow:status`, `/flow:sync-spec` and
`/flow:adr`. Its project settings, including the checks run before
finishing, are in `.flow/config.json`.

- Status lives in GitHub issues; `docs/` holds intent.
- Every change reaches `main` through a pull request that passes CI.
  The person merges; agents never do.

## Stack

- <Framework, language, versions>
- <Database and where it lives locally>
- <UI library, design tokens, component stories>

## Commands

- `<dev command>`: <what it runs>
- `<test commands>`: <what each covers>
- `<lint, typecheck, build>`

Never run production commands (deploys, production migrations or seeds)
without the person's explicit go-ahead.

## Rules

### <Rule area, such as "No hardcoded strings">
- <Rule, stated so a reviewer can check it>

### No personal data in the repo
- Never put real people's names, emails, photos or other personal details
  in code, docs, fixtures, tests, stories or prompts.
- Example data must be obviously fictional or generic.

### Commits
- Small and focused: one concern per commit, an imperative subject, a body
  that says why.
