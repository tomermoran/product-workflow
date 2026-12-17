# Changelog

## 0.1.0

First version of the `flow` plugin and the shared workflows.

- Skills: `init`, `roadmap`, `release`, `feature` (spec by interview, design on real screens, stories with plan and tasks), `wave` (builds), `ship`, `status`, `sync-spec`, `adr`.
- One separate agent, the plan reviewer. Every other step runs in the main session; code review uses Claude Code's built-in `/code-review` with each project's `REVIEW.md`.
- One folder per feature, `specs/NNN-feature/`, in Spec Kit's layout; tasks are a checklist in `tasks.md`, not issues.
- A before-finish hook that runs each project's checks over committed and uncommitted work on the branch, remembered per state so it doesn't rerun needlessly.
- A screen exporter that saves Storybook screens as images for Figma.
- Shared workflows: Node CI and closing finished parent issues.
- A project template applied by `/flow:init`.
