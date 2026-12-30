# The process

One product development process for every project, built for AI agents doing most of the building and a product manager making the calls.

## Principles

- **A chain of steps with a human check between each.** Anthropic's guidance for fixed, decomposable work: simpler and more reliable than a team of agents.
- **One main session per step; files carry the work.** Each step starts fresh, reads the feature's folder, and writes its output there. Nothing depends on a long conversation.
- **Separate agents only where independence matters.** The plan reviewer and the code review haven't seen the work being made, and the first-time user knows nothing about the project; everything else runs in the main session with the product manager.
- **Real screens before stories.** Stories describe what the product manager approved on screen.
- **Plan only as far ahead as is useful.** Specs before the build; tasks right before it; no hour estimates.
- **Enforce with tools what must never bend.** Hooks, CI and branch protection for hard rules; written guidance for judgement.
- **One source of truth for each thing.** Code for screens, GitHub for status, git for history, the feature folder for intent.

## Stages

| Stage | Output | Runs in | Approval |
| --- | --- | --- | --- |
| 1. Roadmap | `docs/roadmap.md` | Main session, Opus | The outcomes and their order |
| 2. Release plan | `docs/releases/<release>.md`, a milestone, one issue per feature | Main session, Opus | Goal, metric and 2 to 4 features |
| 3. Spec | `specs/NNN-feature/spec.md`, from an interview | Main session, Opus | The spec |
| 4. Design | Clickable screens, an overview board, `design.md` with the review log | Main session, Opus | The screens, after review rounds |
| 5. Stories and plan | Story issues, `plan.md`, `tasks.md` in waves | Main session, Opus, then the plan reviewer | The stories and the plan |
| 6. Build | One pull request per wave | Cloud session, `opusplan` | The product manager merges |
| 7. Release review | Release notes, a GitHub release, the milestone closed | Main session, Opus, then the plan reviewer | Shipping |

Steps 3 to 5 run per feature, just ahead of the build. While one feature is being built, the next can be in spec or design, in another session.

## A feature's folder

```
specs/NNN-feature/
  spec.md      problem, users, scope, feature-level acceptance, screens to design
  design.md    the approved screens, new components, the design review log
  stories.md   links to the story issues
  plan.md      technical approach, data changes, how each criterion is proved, risks
  tasks.md     the checklist, grouped into waves; each wave is one pull request
```

The layout follows GitHub's Spec Kit, the most widely used spec-driven toolkit, so it's familiar to anyone who knows it.

## Design review

Code is the source of truth for screens; review surfaces are generated from it.

1. **Clickable preview.** Screens built from real components with sample data, on a design branch whose pull request gets a preview link where the project has preview deployments.
2. **Overview board.** A Storybook page per flow with every screen, state, viewport and theme.
3. **Figma capture, optional.** For review rounds with other people: a page per viewport or theme, a section per flow, each capture a dated snapshot. On Figma's free plan, captures are batched once per release, and a screen exporter produces images when the agent allowance runs out.

The designer is Claude in the main session, so the product manager's feedback reaches the work directly.

## First-use check

Before the product manager sees any design draft, and again before a release ships, a separate agent uses the product as a first-time user. It gets a persona and goals in the persona's own words, and sees only the product through a browser: no code, spec or design notes. It reports its first impression, how it tried each goal, how it understands the product, the words it wasn't sure about, and the problems it hit.

The main session, which knows the intent, then compares that understanding with the spec: what it understood as intended, what it misunderstood, and what it never discovered. Misunderstandings point to copy, labels or flow; things never discovered point to discoverability or onboarding. In design this is a gate: a draft with a blocking or major finding, or a misunderstanding of something the spec cares about, goes back to the designer, and a brand-new reviewer checks the revision, up to three rounds. The rule decides, not the designer; any finding the designer sets aside is written down with evidence for the product manager. The write-up is saved beside the feature's spec, or the release plan.

This complements real users and doesn't replace them. AI testers read wording literally, follow tidier paths than people and lean positive, so a misunderstanding is strong evidence and a clean result is weak evidence. The browser is a Playwright server in each project's `.mcp.json`, added by `/flow:init` for projects with a user interface.

## Building

- **Model:** `opusplan`, where Opus plans and Sonnet writes the code. Raise effort for risky waves such as schema changes.
- **Finish line:** every task in the wave ticked with a test proving it, the project's checks passing, no Important findings from `/code-review`, CI green. The Stop hook won't let a session finish while checks fail; for unattended runs, the product manager can also set the finish line as a `/goal`.
- **Unattended:** builds run in cloud sessions that keep going with the computer off. Branch protection on `main` and the product manager's merge are the final gates.

## Tracking progress

| Level | In GitHub | Progress shown by |
| --- | --- | --- |
| Release | A milestone, with goal and metric | Its share of issues closed |
| Feature | An issue with a stage label (`stage:spec`, `stage:design-review`, `stage:ready`, `stage:building`) | Its stage, then its stories closing |
| Story | A sub-issue of the feature | Closed by the pull request that finishes it |
| Task | A line in `tasks.md` | Ticked in the pull request that does it |

A parent issue closes itself when its last sub-issue closes. `/flow:status` reports progress, what's waiting on the product manager, what's blocked, and how long pull requests take to merge.

## Quality gates

| Gate | When | What it checks |
| --- | --- | --- |
| Before-finish hook | Before Claude finishes any turn with code changes | The project's lint, typecheck and fast tests, over everything not yet on the base branch |
| Plan reviewer | Before stories are approved; at release review | Coverage, scope, story quality, plan risks |
| `/code-review` | Before each pull request is handed over | The project's `REVIEW.md` and `CLAUDE.md` rules and the stories' acceptance criteria |
| CI | Every pull request | Lint, typecheck, tests, evals, build |
| Branch protection | Merging to `main` | A pull request with CI passing |

## Cost

On a subscription, cost is how fast you reach your usage limits, which chat shares. The process keeps it down by running one main session instead of many agents, reviewing each pull request once, writing code with Sonnet, starting each step with a fresh, small context, and keeping `CLAUDE.md` short with area rules in `.claude/rules/`. Check `/usage` weekly: it breaks usage down by skill and subagent.

## Keeping up with guidance

Claude Code ships several releases a week, and the guidance this process rests on keeps moving. Two pieces keep the process current without asking for daily attention:

- **The watcher** (`.github/workflows/watch-guidance.yml`) runs daily on GitHub Actions, free on a public repository and with no AI. It checks the sources in `watch/sources.json` (the Claude Code changelog, the docs pages the process depends on, API pricing, Anthropic's engineering articles and Spec Kit's releases) and adds what changed to an open `guidance-inbox` issue.
- **The weekly triage** is a cloud scheduled task that follows `watch/triage.md`. It sorts each change into one of three tiers:
  - **Critical:** something the process relies on breaks, or prices move enough to change a choice. It gets its own issue that notifies the product manager, plus a draft pull request when the fix is clear.
  - **Worth knowing:** one line in the month's `guidance-digest` issue, read in the monthly process review.
  - **Noise:** logged only.

Nothing changes the process automatically: fixes arrive as pull requests the product manager merges. Dependabot keeps the GitHub Actions versions current. The rhythm on top is a monthly review (the digest, `/usage`, `/insights`) and a deeper review each quarter.

## Decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Name | Repository `product-workflow`; plugin `flow` | A descriptive repository name; a short prefix for daily use |
| Merge rule | The product manager approves every merge | Merges to `main` deploy to production |
| Release cadence | By scope, 2 to 4 features per release | Solo work with no outside commitments; small releases still give frequent finish lines |
| Previews | Each preview gets its own database of sample data | Design review judges real behaviour |
| Plan reviewer | On every feature, and at each release review | Gaps are cheapest to fix before the build |
| Agents | One main session per step; separate agents only for the plan reviewer, the first-time user and code review | Sequential work is cleaner in one session, and multi-agent runs cost 3 to 10 times the tokens (Anthropic) |
| Code review | Built-in `/code-review`, once per pull request, before handover | Already reads `REVIEW.md`, runs in a fresh context, works on any plan; reviewing every push doubled the cost |
| Tasks | A checklist in `tasks.md`, not issues | Tare created 620 task issues for 105 merged pull requests |
| Feature folders | `specs/NNN-feature/`, Spec Kit's layout | Familiar, and keeps everything about a feature together and versioned |
| Build model | `opusplan` for the first two features, then decide from the numbers | Sonnet costs half as much as Opus |
| Project template | Lives in the plugin and is applied by `/flow:init` | Works for existing projects too, and stays versioned with the skills |
| First-use check | A naive agent on the running release before shipping, and a gate on every design draft: rejected drafts are revised and re-checked by a fresh agent, up to 3 rounds; never per pull request | Drafts reach the product manager already understandable to a newcomer; a fresh agent each round avoids anchoring on the last report; the cap bounds cost, since each round is a screenshot walkthrough |
| Guidance updates | A free daily watcher, a weekly AI triage, and a notification only for critical changes | Changes land almost daily, but only a few a year need action; weekly triage costs about 4 short runs a month |
