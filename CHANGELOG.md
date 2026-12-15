# Changelog

## 0.1.0

First version of the `flow` plugin and the shared workflows.

- Skills: `init`, `roadmap`, `release`, `feature` (spec, design review on real screens, stories), `wave` (just-in-time tasks and builds), `review`, `ship`, `status`, `sync-spec`, `adr`.
- Agents: strategist, feature planner, designer, story writer, tech lead, plan reviewer, code reviewer, change manager.
- Hooks: lint after each edit; the project's checks before the agent finishes, covering committed and uncommitted work on the branch, remembered per state so they don't rerun needlessly.
- A screen exporter that saves Storybook screens as images for Figma.
- Shared workflows: Node CI, Claude pull request review, closing finished parent issues.
- A project template applied by `/flow:init`.
