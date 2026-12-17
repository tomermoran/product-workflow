# Step 3: Stories, plan and tasks

Goal: stories the person approves, plus a technical plan and a task checklist the build can follow without asking, all checked by an independent reviewer first.

Work on the branch `design/NNN-<feature-slug>`. Read `spec.md`, `design.md`, the approved screens, and the code the feature touches: schema, data access, components, tests.

## 1. Stories

Draft the stories in `specs/NNN-<feature-slug>/stories.md` (it becomes the issues after approval):

- **Title**, and "As a [persona], I want [action], so that [benefit]."
- **Acceptance criteria:** 3 to 6 Given/When/Then statements matching what the approved screens show, including edge cases and failures.
- **Screens** it implements, and a **size** (1, 2, 3, 5 or 8 points; split anything at 8).

Together the stories must cover the spec's whole scope and every acceptance statement. Follow INVEST. Never invent requirements.

## 2. Plan

Write `plan.md` from the template: the technical approach, data changes (schema and migrations first, backward compatible with what's deployed), the components and modules involved, risks, and how each story's acceptance criteria will be proved by tests. Prefer extending existing code to new modules. Never change product scope; flag anything technically unclear instead.

## 3. Tasks

Write `tasks.md` from the template: a checklist of tasks grouped into **waves**. A task is something one session can finish and verify; a wave is a set of tasks with no dependencies on each other, delivered as one pull request. Each task names the story it serves and its "done when". No hour estimates.

## 4. Independent check

Use the `plan-reviewer` agent on the feature folder and the approved screens. If its verdict is "Needs fixes", fix the blockers and run it again.

## Gate

Show the person the stories (title, story, acceptance criteria, size), the waves in product terms, the main risks, and the reviewer's verdict with any Major findings. Revise until they approve. Then:

- Create one issue per story: label `story`, the release's milestone, a body that starts with `Spec: specs/NNN-<feature-slug>/spec.md` and holds the story, criteria and screens. Link each as a sub-issue of the feature.
- Replace `stories.md` with a list of the story issue links, commit everything, push, and mark the pull request ready (`gh pr ready`). Merging it is the person's sign-off on the screens, spec and plan.
- Move the feature's label to `stage:ready`.
