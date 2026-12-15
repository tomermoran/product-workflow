# product-workflow

A product development process for projects built mostly by AI agents, with a product manager making the calls. It's defined once, here, and every project adopts it through a Claude Code plugin called `flow`, so improving the process improves every project at once.

The process puts the product manager's judgement where it matters most:

- **Releases are the unit of planning.** Each has a goal, a success metric and 2 to 4 features, and progress is tracked against it.
- **Real screens before stories.** Every feature goes through a design review on screens built in code from the project's design system, not on written descriptions of flows.
- **Plan only as far ahead as is useful.** Specs come before the build; engineering tasks are written right before each wave, against the code as it is.
- **Rules are enforced by tools, not memory.** Hooks check every change while the agent works, CI checks every pull request, and Claude reviews each one against the project's own rules.
- **People decide; agents propose.** Every stage waits for approval, and only the product manager merges.

It combines current practice for working with coding agents: spec-driven development (agents build from a reviewed spec, not from chat), dual-track work (discovery runs just ahead of delivery) and shaping (each feature is scoped before it's committed to). [PROCESS.md](PROCESS.md) describes it in full.

## How it works

| Stage | Skill | Output | Approved by |
| --- | --- | --- | --- |
| 1. Roadmap | `/flow:roadmap` | `docs/roadmap.md`: outcomes as Now, Next, Later | The product manager |
| 2. Release plan | `/flow:release` | A release plan and a GitHub milestone with one issue per feature | The product manager |
| 3. Feature spec | `/flow:feature` | `docs/features/<feature>.md` | The product manager |
| 4. Design review | `/flow:feature` | Clickable screens in every state, an overview board, optional Figma capture | The product manager, in review rounds |
| 5. Stories | `/flow:feature` | Story issues written from the approved screens, checked by a reviewer agent | The product manager |
| 6. Tasks | `/flow:wave` | Task issues grouped into waves, planned against the current code | The product manager |
| 7. Build | `/flow:wave` | Pull requests that pass the hooks, CI and a Claude code review | The product manager merges |
| 8. Release review | `/flow:ship` | Metrics checked, release notes, a GitHub release, the milestone closed | The product manager |

Stages 3 to 6 run per feature, just ahead of the build. `/flow:status` reports where each release stands and what's waiting on you. `/flow:sync-spec` updates the issues when a plan changes, and `/flow:adr` records decisions.

## Install

**In Claude Code (terminal, desktop app or VS Code):**

```
/plugin install flow --marketplace tomermoran/product-workflow
```

**For cloud sessions at claude.ai/code:** add the marketplace `tomermoran/product-workflow` to your claude.ai account at [claude.ai/customize/plugins](https://claude.ai/customize/plugins) and turn on `flow`. Plugins added there also load in your terminal sessions.

**In a project:** run `/flow:init`. It adds `.flow/config.json` with the project's own check commands, the document templates, the labels, project settings that enable the plugin for collaborators, a `REVIEW.md`, and the CI and review workflows, all in one pull request.

## What's in this repository

| Path | What it is |
| --- | --- |
| `plugins/flow/skills/` | The skills you run, one folder each |
| `plugins/flow/agents/` | The agents the skills delegate to: strategist, feature planner, designer, story writer, tech lead, plan reviewer, code reviewer, change manager |
| `plugins/flow/hooks/`, `plugins/flow/scripts/` | The hooks: lint after each edit, the project's checks before the agent finishes, and a screen exporter for Figma |
| `plugins/flow/templates/project/` | What `/flow:init` adds to a project |
| `plugins/flow/reference/conventions.md` | The rules every skill follows: where things live, labels, branches, gates |
| `.github/workflows/` | Shared workflows projects call: Node CI, Claude review, closing finished parent issues |
| `tests/` | Tests for the hooks |

## Status

Version 0.1. [Tare](https://github.com/tomermoran/tare), an espresso journal, is the first project moving onto it; a local photo curator is the first project starting on it from scratch.
