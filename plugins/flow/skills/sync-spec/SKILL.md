---
description: After the roadmap, a release plan or a feature's spec changes, find the open issues and plans the change affects and propose the smallest set of updates, applying them after the person approves.
disable-model-invocation: true
argument-hint: "[git range or file; default: planning documents changed in the last merged pull request]"
---

# Sync a planning change

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`.

What changed: $ARGUMENTS. If nothing is named, use the files under `docs/` and `specs/` changed by the most recently merged pull request.

1. **Read the change:** `git diff <range> -- docs/ specs/`. For each change, say whether it changes meaning or only wording; wording-only changes need nothing.
2. **Find what it affects:** open features and stories (`gh issue list --state open --json number,title,labels,body,milestone --limit 500`), and the `plan.md` and `tasks.md` of features not yet built.
3. **Propose** one action per affected item: update (what changes), add (with its parent), close (why), or no change (why). Prefer the smallest change. Anything being built, or with an open pull request, needs the person's decision before you propose closing it.
4. **Gate.** Show the proposals as a table (item, action, reason), decisions needed first. Ask which to apply.
5. **Apply** only the approved ones: `gh issue edit`, `gh issue create` linked as a sub-issue, `gh issue close --reason "not planned"`, with a comment naming the change that caused it, and edits to the affected `plan.md` and `tasks.md` on a `plan/` branch with a pull request.
6. **Report** what changed, with links.
