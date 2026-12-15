---
description: Plan a release - its goal, success metrics and 2 to 4 features - then create the GitHub milestone and one feature issue per feature after the person approves.
disable-model-invocation: true
argument-hint: "<release name from the roadmap>"
---

# Plan a release

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` first.

Release to plan: $ARGUMENTS

1. **Draft.** Use the strategist agent to write `docs/releases/<release-slug>.md` for this release, from the roadmap and the product spec.
2. **Gate.** Show the person the goal, the success metrics with their targets, the features in build order, what's out of the release, and the open questions. Ask them to approve or change it. Repeat until they approve.
3. **Create the tracking items**, only after approval:
   - The milestone: `gh api repos/{owner}/{repo}/milestones -f title="<Release name>" -f description="<goal> Metric: <metric and target>"`.
   - One issue per feature: title is the feature name, labels `feature` and `stage:spec`, milestone the release, and a body with the one-sentence description and `Spec: docs/features/<feature-slug>.md (to be written)`.
4. **Publish.** On a branch `plan/<release-slug>`, commit the release plan, push and open a pull request that links the milestone.
5. **Next step.** Tell the person the first feature to take through `/flow:feature <issue number>`, and that a second feature can be started while the first is being built.
