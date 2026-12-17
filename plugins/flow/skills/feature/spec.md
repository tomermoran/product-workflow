# Step 1: Spec by interview

Goal: a `spec.md` the person approves, written from their answers rather than guessed from the release plan.

## Interview

1. Read the release plan, the product brief, and any code the feature touches, so you ask only what you can't find out yourself.
2. Interview the person with the question tool (`AskUserQuestion`), a few questions at a time, offering likely answers as options. Cover:
   - The user and the moment: who hits this problem, and when.
   - What success looks like for them, and how we'd know.
   - Scope edges: what's deliberately out.
   - Edge cases and failures: empty states, errors, slow or missing data.
   - Trade-offs they care about (speed versus completeness, simple versus flexible).
3. Stop when you could write every acceptance statement without guessing. Don't ask about implementation; that's the plan's job.

## Write the spec

Create `specs/NNN-<feature-slug>/spec.md` from `${CLAUDE_PLUGIN_ROOT}/templates/project/specs/_template/spec.md`:

- **Problem** in two or three sentences; **who it's for**, by persona.
- **In scope / out of scope**, as short bullets. Flag overlap with other features in the release.
- **Acceptance at the feature level:** 3 to 6 Given/When/Then statements about behaviour, covering the main path and at least one edge case or failure.
- **Screens to design:** each screen and its states (full, empty, loading, error, and any edge case from the acceptance statements).
- **Open questions** that remain.

Never invent requirements; unknowns stay open questions.

## Gate

Show the person the problem, scope, acceptance statements and screens. Revise until they approve. Then:

- Commit `spec.md` on a branch `design/NNN-<feature-slug>` (the design work continues on this branch) and push.
- Update the feature issue body to link the spec, and move its label from `stage:spec` to `stage:design-review`.
