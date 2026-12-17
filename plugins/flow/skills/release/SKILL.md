---
description: Plan a release with the person - its goal, success metrics and 2 to 4 features - then create the GitHub milestone and one issue per feature after they approve.
disable-model-invocation: true
argument-hint: "<release name from the roadmap>"
---

# Plan a release

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`, `docs/roadmap.md`, the product brief, and earlier release plans in `docs/releases/`.

Release: $ARGUMENTS

1. **Draft `docs/releases/<release-slug>.md`** from `${CLAUDE_PLUGIN_ROOT}/templates/project/docs/releases/_template.md`:
   - **Goal:** one sentence on the outcome for the user.
   - **Success metrics** with targets. Where an AI or rule-based engine is involved, one metric is an eval with a pass rate, run in CI.
   - **2 to 4 features**, in build order, each a slice a user can see or use end to end, never a technical layer such as "backend". If more seem necessary, propose splitting the release.
   - **Out of this release**, dependencies and open questions. Never invent requirements.
2. **Gate.** Show the person the goal, metrics with targets, features in order, and open questions. Revise until they approve.
3. **Create the tracking items**, after approval only:
   - The milestone: `gh api repos/{owner}/{repo}/milestones -f title="<Release name>" -f description="<goal> Metric: <metric and target>"`.
   - One issue per feature: labels `feature` and `stage:spec`, the milestone, and a body with its one-sentence description.
4. **Publish** the plan on `plan/<release-slug>`: commit, push, open a pull request that links the milestone.
5. **Next step:** the first feature, with `/flow:feature <issue number>`. Tell the person the next feature can start its spec while the first is being built.
