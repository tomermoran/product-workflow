---
description: Report where each open release stands - features by stage, progress, what's waiting on the person, what's blocked - and how long pull requests take to merge. Use when asked for status, progress or what's next.
argument-hint: "[release name]"
---

# Status

Release, if named: $ARGUMENTS. Otherwise every open milestone.

## Gather

- Milestones: `gh api repos/{owner}/{repo}/milestones --jq '.[] | {number,title,open_issues,closed_issues}'`.
- Features and their stage labels: `gh issue list --milestone "<title>" --label feature --state all --json number,title,state,labels`.
- For features being built, the ticked and unticked tasks in their `specs/*/tasks.md`.
- Open pull requests: `gh pr list --json number,title,isDraft,createdAt,statusCheckRollup,url`.
- Merged in the last 30 days: `gh pr list --state merged --search "merged:>=<date 30 days ago>" --json number,createdAt,mergedAt`.

## Report

Short, per release:

- **Progress:** features done out of total; the milestone's share of issues closed.
- **By stage:** each open feature, its stage, and for features being built, tasks done out of total.
- **Waiting on you:** pull requests ready to merge with checks green, design reviews and plans to approve, with links.
- **Blocked:** failing checks, and anything untouched for more than a week.

Then one line: the median time from opening to merging a pull request over the last 30 days, and how many merged.

End with the single most useful next action for the person.
