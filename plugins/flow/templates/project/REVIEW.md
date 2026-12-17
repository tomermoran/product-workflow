# Review guide

How pull requests in this repository are reviewed, by Claude or by a person.
The project rules live in `CLAUDE.md`; this file says what matters most.

## Important

Mark a finding **Important** only when the change:

- **Breaks behaviour:** a user flow, an API, a query or a business rule no
  longer does what it did, or does the wrong thing. Includes acceptance
  criteria of the linked stories that aren't met.
- **Leaks data:** personal data in code, logs, fixtures, stories or prompts;
  data one user can reach that belongs to another; secrets.
- **Adds a migration that isn't backward compatible** with the code that's
  deployed.
- **Breaks a rule in `CLAUDE.md`** that lint doesn't catch.

## Always check

- <Project-specific rule, such as "new API routes have an integration test">

## Don't report

- Anything CI already enforces: lint, type errors, formatting, failing tests,
  evals, the build.
- Planning documents under `docs/` and `specs/`, unless the pull request is about them.

## Evidence

Every finding cites `file:line` and says what goes wrong. Don't infer
behaviour from names alone.

## Nits

At most **five** nits per review. Pick the ones most worth fixing.
