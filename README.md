# product-workflow

A product development process for projects built mostly by AI agents, with a product manager making the calls. It's defined once, here, and each project adopts it through a Claude Code plugin called `flow`, so improving the process improves every project at once.

The process puts the product manager's judgement where it matters most, and lets tools handle the rest:

- **Releases are the unit of planning.** Each has a goal, a success metric and 2 to 4 features, and progress is tracked against it.
- **Specs come from an interview.** Claude asks the product manager questions until the spec can be written without guessing.
- **Real screens before stories.** Every feature goes through a design review on clickable screens built from the project's design system.
- **Plan only as far ahead as is useful.** Tasks are written just before the build, against the code as it is.
- **Rules are enforced by tools, not memory.** A hook won't let Claude finish while checks fail, CI checks every pull request, and Claude Code's built-in review checks each one against the project's own rules.
- **People decide; agents propose.** Every stage waits for approval, and only the product manager merges.

It follows current guidance for working with coding agents: spec-driven development (agents build from a reviewed spec, not from chat), a fixed chain of steps with a human check between each, one main session per step with files carrying the work between them, and separate agents only where independence matters. [PROCESS.md](PROCESS.md) describes it in full, including why it's built this way.

## How it works

| Stage | Skill | Output | Approved by |
| --- | --- | --- | --- |
| 1. Roadmap | `/flow:roadmap` | `docs/roadmap.md`: releases as Now, Next, Later | The product manager |
| 2. Release plan | `/flow:release` | A release plan, a GitHub milestone, one issue per feature | The product manager |
| 3. Spec | `/flow:feature` | `specs/NNN-feature/spec.md`, written from an interview | The product manager |
| 4. Design | `/flow:feature` | Clickable screens in every state, an overview board, optional Figma capture | The product manager, in review rounds |
| 5. Stories and plan | `/flow:feature` | Story issues, `plan.md` and `tasks.md`, checked by an independent reviewer | The product manager |
| 6. Build | `/flow:wave` | A pull request per wave, checked by tests, `/code-review` and CI | The product manager merges |
| 7. Release review | `/flow:ship` | Metrics checked, release notes, a GitHub release, the milestone closed | The product manager |

Steps 3 to 5 run per feature, just ahead of the build, each in a fresh session that reads the feature's folder. `/flow:status` reports where each release stands and what's waiting on you. `/flow:sync-spec` updates issues and plans when a plan changes, and `/flow:adr` records decisions.

## Install

**In Claude Code (terminal, desktop app or VS Code):**

```
/plugin marketplace add tomermoran/product-workflow
/plugin install flow@product-workflow
```

**For cloud sessions at claude.ai/code:** add the marketplace `tomermoran/product-workflow` to your claude.ai account at [claude.ai/customize/plugins](https://claude.ai/customize/plugins) and turn on `flow`. Plugins added there load in cloud sessions and in your terminal.

**In a project:** run `/flow:init`. It adds `.flow/config.json` with the project's own check commands, the planning folders, labels, project settings that enable the plugin for collaborators, a `REVIEW.md` for `/code-review`, and the CI workflows, all in one pull request.

## What's in this repository

| Path | What it is |
| --- | --- |
| `plugins/flow/skills/` | The skills you run, one folder each. `feature` loads one guide per step |
| `plugins/flow/agents/` | The two separate agents: the plan reviewer, an independent check of each feature's plan and each release; and the first-time user, which uses the product with no knowledge of the project |
| `plugins/flow/hooks/`, `plugins/flow/scripts/` | The before-finish check, and a screen exporter for Figma |
| `plugins/flow/templates/project/` | What `/flow:init` adds to a project, and the templates the skills write from |
| `plugins/flow/reference/` | The rules every skill follows, and how to run the first-use check |
| `.github/workflows/` | Shared workflows projects call: Node CI and closing finished parent issues |
| `watch/`, `.github/workflows/watch-guidance.yml` | The guidance watcher's sources and the weekly triage instructions (see `PROCESS.md`) |
| `tests/`, `evals/` | Tests for the hook and the watcher, and evaluation scenarios for the skills |

## Status

Version 0.1. [Tare](https://github.com/tomermoran/tare), an espresso journal, is the first project moving onto it; a local photo curator is the first project starting on it from scratch.
