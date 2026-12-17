# Weekly guidance triage

Instructions for the weekly scheduled task. The daily watcher
(`.github/workflows/watch-guidance.yml`) adds raw changes to the open issue
labelled `guidance-inbox`. This triage decides which ones matter to the
process in `PROCESS.md`, and only bothers the owner when something is
critical.

## Steps

1. Find the open issue labelled `guidance-inbox` in
   `tomermoran/product-workflow`. If there is none, or it has no comments,
   stop and finish with "Nothing to triage."
2. Read `PROCESS.md`, `plugins/flow/reference/conventions.md` and the skills
   the changes might touch. Then read every comment on the inbox issue.
3. Sort each change into one tier, using the definitions below. When a change
   is unclear, open the source page to check before deciding.
4. Act on each tier as described below.
5. Comment on the inbox issue with a short summary (counts per tier, links to
   any issues you opened), then close it. The watcher opens a new one.

## Tiers

**Critical.** The owner must hear about it this week. Any of:
- Something the process relies on is removed, renamed, deprecated with a
  deadline, or now behaves differently: skills, the plan-reviewer subagent,
  hooks (including the Stop hook's input or output format), plugins and how
  they load in cloud sessions, `/code-review`, `/verify`, `/goal`,
  `opusplan`, scheduled tasks, `.claude/rules` with `paths:`, settings deny
  rules.
- Prices or plan limits change enough that a model or step choice in
  `PROCESS.md` should change.
- A security issue that affects how agents run in these projects.

**Worth knowing.** Could improve a step, but nothing breaks if it waits a
month: a new feature, a new or changed recommendation, a relevant
engineering article, a Spec Kit release.

**Noise.** Bug fixes, wording edits, features the process doesn't use.

## Actions

**Critical:** open one issue per change, labelled `guidance-critical`,
titled with the change in plain words. The body says what changed (link the
source), which part of the process it affects, and what you recommend. Start
the body with `@tomermoran` so the owner is notified. When the fix is clear,
also open a draft pull request from a `claude/` branch that makes it, and
link it from the issue.

**Worth knowing:** add one line per item to this month's digest issue,
labelled `guidance-digest` and titled `Guidance digest YYYY-MM`. Create it if
it doesn't exist. Each line: what changed, why it might matter, the link. The
owner reads the digest in the monthly process review.

**Noise:** list it in the summary comment only.

## Rules

- Write for a product manager: plain words, the impact in product terms.
- Never merge, approve or enable auto-merge. Pull requests are drafts.
- Change files only in draft pull requests, never on `main`.
- Create a label with `gh label create` if it's missing.
- End your final message with one line: `Critical: N` with the issue links,
  or `Critical: none`.
