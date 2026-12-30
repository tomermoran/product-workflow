# Changelog

## 0.3.0

- **Design review gate.** In feature step 2 every design draft, including each revision after the product manager's feedback, passes the first-use check before the product manager sees it.
  - A draft is rejected by rule: a Blocker or Major problem, a goal it should support that the tester gave up on, or a misunderstanding of something the spec cares about.
  - A rejected draft is revised and checked again by a brand-new reviewer that knows nothing of earlier rounds, up to three rounds.
  - Findings the designer sets aside are written down with evidence, and `first-use.md` starts with a Rounds table.

## 0.2.2

From the first trial run, on Regaim:

- The first-time user moves at the persona's pace and, on long repetitive tasks, does a representative part and says so, instead of rushing to the end (which created a false problem).
- The write-up lists what can't work where the check ran and the steps not built yet. It drops problems caused only by those, and marks the goals they block as not tested rather than failed.

## 0.2.1

- The first-use check works for projects that build their design screens in the app itself (`design.prototypes: "app"`), not only in Storybook.
- Safeguards against real data: the check only uses an app it started itself, stops if something else already answers at the address, and can require a marker on screen (`firstUse.requireText`, such as "Test mode") before the agent does anything.
- `firstUse.brief` gives the persona facts a real user would know, such as where their files are.

## 0.2.0

- New agent, `first-time-user`: uses the product as someone who knows nothing about the project, through a browser only, and reports its first impression, how it tried each goal, how it understands the product, unclear words and the problems it hit.
- The first-use check (`reference/first-use.md`) runs it on the screens in design review and on the running release in `/flow:ship`, then compares its understanding with the spec: understood, misunderstood, never discovered.
- `/flow:init` adds a Playwright browser server to `.mcp.json` for projects with a user interface, and a `firstUse` section to `.flow/config.json`.

## 0.1.0

First version of the `flow` plugin and the shared workflows.

- Skills: `init`, `roadmap`, `release`, `feature` (spec by interview, design on real screens, stories with plan and tasks), `wave` (builds), `ship`, `status`, `sync-spec`, `adr`.
- One separate agent, the plan reviewer. Every other step runs in the main session; code review uses Claude Code's built-in `/code-review` with each project's `REVIEW.md`.
- One folder per feature, `specs/NNN-feature/`, in Spec Kit's layout; tasks are a checklist in `tasks.md`, not issues.
- A before-finish hook that runs each project's checks over committed and uncommitted work on the branch, remembered per state so it doesn't rerun needlessly.
- A screen exporter that saves Storybook screens as images for Figma.
- Shared workflows: Node CI and closing finished parent issues.
- A project template applied by `/flow:init`.
