# The process

One product development process for every project, built for AI agents doing most of the building and a product manager making the calls.

## Principles

- **Releases are the unit of planning.** Each has a goal, a success metric and the features in it; progress is tracked against it.
- **Real screens before stories.** Stories are written from screens the product manager approved, not from text descriptions of flows.
- **Plan only as far ahead as is useful.** Specs before the build; tasks right before building, against the real code; no hour estimates.
- **Rules that can be checked are enforced by tools.** Lint, CI and hooks check them; written guidance is kept for judgement calls.
- **One source of truth for each thing.** Code for screens, GitHub issues for status, git for history, the spec for intent.
- **Human approval at each gate.** The agents draft and build; nothing moves to the next stage without sign-off.

## Stages

| Stage | Output | Who drafts | Approval |
| --- | --- | --- | --- |
| 1. Roadmap | `docs/roadmap.md`: outcomes as Now, Next, Later | Strategist | The outcomes and their order |
| 2. Release plan | A GitHub milestone plus `docs/releases/<release>.md`: goal, success metric, 2 to 4 features | Strategist | The scope and the metric |
| 3. Feature spec | `docs/features/<feature>.md`: problem, users, scope, feature-level acceptance, screens to design | Feature planner | The spec |
| 4. Design review | Clickable screens, an overview board, optional Figma capture | Designer | The screens, after review rounds |
| 5. Stories | Sub-issues of the feature, written from the approved screens, checked by the plan reviewer | Story writer | The stories |
| 6. Tasks | Sub-issues of each story, in waves, written against the current code | Tech lead | The build order |
| 7. Build | Pull requests per wave, each passing the quality gates and a code review | The building agent, then the code reviewer | Each merge |
| 8. Release review | A demo against the goal, the metric checked, release notes, the milestone closed | Release skill and plan reviewer | That the release is done |

Stages 3 to 6 run per feature, just ahead of the build. While one feature is being built, the next is in spec or design review.

Decisions are recorded as ADRs in `docs/adr/`. The spec changes through pull requests, and `/flow:sync-spec` updates the issues a change affects.

## Design review

Code is the source of truth for screens; review surfaces are generated from it, never maintained by hand.

1. **Clickable preview.** The designer builds the feature's screens from real components with sample data, on a design branch whose pull request gets a preview link (with its own database of sample data, where the project has one).
2. **Overview board.** A Storybook page per flow lays out every screen across viewports, themes and states (empty, loading, error, full).
3. **Figma capture (optional).** For review rounds with other people, the approved flows are captured into a Figma file: a page per viewport or theme, a section per flow. Each capture is a dated snapshot for one round. On Figma's free plan, which allows only a few agent actions a month, captures are batched once per release, and the screen exporter produces images to drag in when the allowance runs out.

Each review round is logged at the end of the feature spec.

## Tracking progress

| Level | In GitHub | Progress shown by |
| --- | --- | --- |
| Release | Milestone, with the goal and metric in its description | The milestone's percentage of issues closed |
| Feature | Issue labelled `feature` plus a stage label, in the release's milestone | Its stage label, then its sub-issues closing |
| Story | Sub-issue of the feature, labelled `story` | Closed by the pull requests that deliver it |
| Task | Sub-issue of the story, labelled `task` | Closed by its pull request |

A parent closes itself when its last sub-issue closes. `/flow:status` reports each release's progress, what's waiting on the product manager, what's blocked, and how long pull requests take to merge.

## Quality gates

| Gate | When | What it checks |
| --- | --- | --- |
| Hooks | While the agent works | Lint on each edited file; the project's checks before the agent finishes, covering everything not yet on the base branch |
| CI | Every pull request | The project's lint, typecheck, tests, evals and build |
| Claude review | Every pull request | The project's `REVIEW.md` and `CLAUDE.md` rules and the stories' acceptance criteria |
| Branch protection | Merging to `main` | A pull request, with CI passing |
| Release review | Closing a milestone | The goal is met and the metric checked |

Evals have a pass mark: each AI or rule-based engine has a scenario suite with a target pass rate, run in CI.

## Where agents run

Anywhere Claude Code runs: the terminal, the desktop app, or cloud sessions at claude.ai/code that keep working when the computer is off. Cloud sessions load the plugin once it's added to the claude.ai account. Pull request reviews run in GitHub Actions on the product manager's Claude subscription.

## Decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Name | Repository `product-workflow`; plugin `flow` | A descriptive repository name; a short prefix for daily use |
| Merge rule | The product manager approves every merge | Merges to `main` deploy to production; revisit for docs and test changes once the gates have proven themselves |
| Release cadence | By scope, 2 to 4 features per release | Solo work with no outside commitments; small releases still give frequent finish lines |
| Previews | Each preview gets its own database of sample data | Design review judges real behaviour, not static screens |
| Plan reviewer | Runs on every feature before its stories are approved, with a fuller check at each release review | Gaps are cheapest to fix before the build |
| Project template | Lives inside the plugin and is applied by `/flow:init`, rather than a separate template repository | Works for existing projects as well as new ones, and stays versioned with the skills that rely on it |
