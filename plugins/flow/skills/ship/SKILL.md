---
description: Run a release review with the person - confirm the release's features are done, measure its success metrics, get an independent check against its goal and a first-use check of the running product, draft release notes, and, after approval, publish the GitHub release and close the milestone.
disable-model-invocation: true
argument-hint: "<release name or milestone number>"
---

# Release review

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`, `.flow/config.json`, the release plan in `docs/releases/`, and its milestone (`gh api repos/{owner}/{repo}/milestones`).

Release: $ARGUMENTS

1. **Done check.** List the milestone's open issues. If any feature or story is open, show them and stop, unless the person decides to move them to a later release.
2. **Measure** each success metric: run evals (the `evals` commands in `.flow/config.json`) and report the pass rate against the target; for anything measured by hand, ask the person for the number or give them the exact steps.
3. **Independent check.** Use the `plan-reviewer` agent on the release: goal met, metrics against targets, what was cut or deferred.
4. **First-use check.** Follow `${CLAUDE_PLUGIN_ROOT}/reference/first-use.md` in **app** mode with the `first-time-user` agent, on the running release, with goals that cover the release's features. Include its summary in the review.
5. **Release notes** from the milestone's merged pull requests, grouped by feature and written for users: what they can do now.
6. **Gate.** Show the person the review, the first-use summary, the metrics, the notes, and a step-by-step demo checklist for the live product. Ask whether to ship.
7. **Ship**, after a yes only:
   - `gh release create <tag> --title "<Release name>" --notes-file <file>`, with a tag chosen with the person, such as `v0.2.0`.
   - Close the milestone: `gh api -X PATCH repos/{owner}/{repo}/milestones/<n> -f state=closed`.
   - Record the outcome at the end of the release plan (date shipped, metrics achieved) on `plan/<release-slug>-shipped` and open a pull request.
8. **Next step:** the next release on the roadmap with `/flow:release`, or `/flow:roadmap` if the roadmap needs revisiting.
