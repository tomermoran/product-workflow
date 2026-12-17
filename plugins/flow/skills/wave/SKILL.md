---
description: Build the next wave of a feature whose stories are approved - work through its tasks in tasks.md, prove them with tests, review with /code-review, and open a pull request for the person to merge. Runs unattended in a cloud session; never merges.
disable-model-invocation: true
argument-hint: "<feature issue number> [wave number]"
---

# Build a wave

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`, `.flow/config.json`, the project's `CLAUDE.md`, and the feature folder `specs/NNN-<feature-slug>/`: `spec.md`, `design.md`, `plan.md` and `tasks.md`.

Arguments: $ARGUMENTS. The first is the feature issue; the second, if given, is the wave. Otherwise build the first wave in `tasks.md` with unticked tasks.

If the feature isn't labelled `stage:ready` or `stage:building`, or `tasks.md` has no waves, stop and tell the person which `/flow:feature` step is missing.

## Before you start

- Recommended model: `opusplan` (Opus plans, Sonnet writes the code). If the session runs on something else, mention it once and carry on.
- The wave is done when every task in it is ticked in `tasks.md` with a test proving its "done when", every command in `checks.beforeFinish` passes, `/code-review` has no Important findings left, and CI is green. Keep going until then; the Stop hook won't let you finish while the checks fail. (For unattended runs, the person can also set this as a `/goal` when starting the session.)
- Move the feature's label to `stage:building`.

## Build

1. Branch `wave/NNN-<feature-slug>-<n>` from the latest base branch.
2. Plan the wave in plan mode first, against the code as it is now. Then build each task, starting from the approved screens where a task has UI. Write the tests that prove each "done when", including edge cases. Tick the task in `tasks.md` in the same commit. One concern per commit.
3. Where a task has UI, run the app or the stories and compare what you built against the approved screens in `design.md`. `/verify` does this for a running app.
4. Run every command in `checks.beforeFinish` plus the full test suite and build, and fix what fails. The Stop hook also runs the checks, and won't let you finish on red.

## Review

1. Push and open a pull request "Wave <n>: <what it delivers>": what it delivers in product terms, the stories it advances (`Closes #<story>` only for a story whose last task is in this wave), how each task's "done when" was checked, and what the person should try on the preview.
2. Run `/code-review` on the pull request. Fix every Important finding, push, and review again until none remain. Note in the pull request any finding you chose not to fix, and why.
3. Wait for CI. Fix and push if it fails.

## Hand over

Tell the person what the wave delivers, the pull request and preview links, anything to check before merging, and that merging is their call. Name the next wave.

Never merge, approve or enable auto-merge yourself.

When the last wave is merged, every story is closed and the feature closes itself through the parent-closing workflow. Then say whether the release has features left or is ready for `/flow:ship`.
