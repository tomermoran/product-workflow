---
description: After the product spec, roadmap, a release plan or a feature spec changes, find the open issues the change affects and propose the smallest set of updates, applying them after the person approves.
disable-model-invocation: true
argument-hint: "[git range or file, default: planning documents changed in the last merged pull request]"
---

# Sync a planning change to the issues

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` first.

What changed: $ARGUMENTS. If nothing is named, use the planning documents (`docs/`) changed by the most recently merged pull request.

1. Get the diff of the changed documents (`git diff <range> -- docs/`).
2. Use the change-manager agent with that diff to propose updates to the open issues.
3. **Gate.** Show the person the proposed actions as a table (item, action, reason), with anything that needs their decision first. Ask which to apply.
4. Apply only the approved actions with `gh issue edit`, `gh issue create` (linked as sub-issues) and `gh issue close --reason "not planned"`, with a comment on each issue saying which document change caused it.
5. Report what changed, with links.
