---
description: Report where each open release stands - features by stage, what's done, what's blocked, what's waiting on the person - and how long pull requests take to merge. Use when asked for status, progress or what's next.
argument-hint: "[release name]"
---

# Status

Release to report on, if named: $ARGUMENTS. Otherwise report every open milestone.

## Gather

- Milestones: `gh api repos/{owner}/{repo}/milestones --jq '.[] | {number,title,open_issues,closed_issues,due_on}'`.
- Features per milestone with their stage labels: `gh issue list --milestone "<title>" --label feature --state all --json number,title,state,labels`.
- Open pull requests: `gh pr list --json number,title,isDraft,createdAt,reviewDecision,statusCheckRollup,url`.
- Pull requests merged in the last 30 days: `gh pr list --state merged --search "merged:>=<date 30 days ago>" --json number,title,createdAt,mergedAt`.

## Report

Keep it short. For each release:

- **Progress:** features done out of total, and the milestone's percentage of issues closed.
- **By stage:** each open feature and its stage (spec, design review, ready, building).
- **Waiting on you:** pull requests ready to merge with checks green, design reviews to give, plans to approve. Link each one.
- **Blocked:** pull requests with failing checks, and anything that has sat untouched for more than a week.

Then one line on flow: the median time from opening a pull request to merging it over the last 30 days, and how many merged.

End with the single most useful next action for the person.
