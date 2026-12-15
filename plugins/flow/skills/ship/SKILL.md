---
description: Run a release review - check the release's features are done, measure its success metrics, review it against its goal, draft release notes, and, with the person's approval, publish the GitHub release and close the milestone.
disable-model-invocation: true
argument-hint: "<release name or milestone number>"
---

# Release review

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` and `.flow/config.json` first.

Release: $ARGUMENTS. Read its plan in `docs/releases/` and its milestone (`gh api repos/{owner}/{repo}/milestones`).

1. **Done check.** List the milestone's open issues. If any feature, story or task is still open, show them to the person and stop unless they decide to move them to a later release. Moving an issue is their call.
2. **Measure.** For each success metric in the release plan:
   - An eval: run it (the `evals` commands in `.flow/config.json`) and report the pass rate against the target.
   - Anything measured by hand, such as time to complete a task: ask the person for the number, or give them the exact steps to measure it.
3. **Review.** Use the plan-reviewer agent on the release: whether the goal is met, each metric against its target, and what was cut or deferred.
4. **Release notes.** Draft them from the merged pull requests in the milestone, grouped by feature and written for users: what they can do now, not what the code does.
5. **Gate.** Show the person the review, the metrics and the draft notes, and a demo checklist: what to try on the live product, step by step. Ask whether to ship.
6. **Ship**, only after the person says yes:
   - Publish the GitHub release with the notes: `gh release create <tag> --title "<Release name>" --notes-file <file>`. Choose the tag with the person, such as `v0.2.0`.
   - Close the milestone: `gh api -X PATCH repos/{owner}/{repo}/milestones/<n> -f state=closed`.
   - Record the outcome at the end of the release plan (shipped date, metrics achieved), on a branch `plan/<release-slug>-shipped`, and open a pull request.
7. **Next step.** Point the person to the next release on the roadmap and `/flow:release`, or `/flow:roadmap` if the roadmap needs revisiting.
