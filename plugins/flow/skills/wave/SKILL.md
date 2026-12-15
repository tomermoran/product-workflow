---
description: Build a feature whose stories are approved - plan its tasks against the current code, then build them wave by wave as pull requests that pass every check and a code review. Never merges; the person merges each pull request.
disable-model-invocation: true
argument-hint: "<feature issue number> [wave number]"
---

# Build a feature in waves

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`, `.flow/config.json`, the project's `CLAUDE.md` and `AGENTS.md` first.

Arguments: $ARGUMENTS. The first is the feature issue. The second, if given, is the wave to build; otherwise build the next unbuilt wave.

The feature must be labelled `stage:ready` or `stage:building`, with its stories as sub-issues. If it isn't, stop and tell the person which `/flow:feature` step is missing.

## Step 1: Plan the tasks (first wave only)

If the stories have no task sub-issues yet:

1. Use the tech-lead agent to plan tasks and waves against the current code.
2. **Gate.** Show the person the waves: what each delivers in product terms, the tasks in it, and the risks. Ask them to approve or change the plan.
3. After approval, create one issue per task, labelled `task` plus its discipline, in the release's milestone, as a sub-issue of its story, with "Done when" and "Depends on" in the body and the wave number in the title, such as "[Wave 1] Add the photos table". Move the feature's label to `stage:building`.

## Step 2: Build one wave

1. Branch `wave/<feature-slug>-<n>` from the latest base branch (`baseBranch` in `.flow/config.json`).
2. Build every task in the wave. Start from the approved screens where a task has UI. Write the tests that prove each task's "Done when", including the edge cases. Commit one concern per commit.
3. Run every command in `checks.beforeFinish`, plus the project's full test suite and build, and fix anything that fails. The before-finish hook also runs these checks.
4. Push and open a pull request: title "Wave <n>: <what it delivers>", a body listing each task with `Closes #<task>`, how each "Done when" was checked, and anything the person should try on the preview.
5. Use the code-reviewer agent on the pull request. Fix every Important finding, push, and review again until none remain. Note in the pull request body any Nit you chose not to fix, and why.
6. Wait for CI. If it fails, fix it and push.

## Step 3: Hand over

Tell the person:

- What the wave delivers, in product terms, and the link to the pull request and its preview.
- What to check before merging, if anything needs their eye.
- That merging is their call, and what the next wave is.

Never merge, approve or enable auto-merge on the pull request yourself.

When the last wave's pull request is merged and every story is closed, the feature closes itself through the parent-closing workflow. Tell the person the feature is done, and whether the release has other features left or is ready for `/flow:ship`.
