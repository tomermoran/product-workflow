---
description: Take one feature from idea to approved stories, one step per run - spec by interview, design on real screens, then stories, plan and tasks checked by an independent reviewer. Each step waits for the person's approval.
disable-model-invocation: true
argument-hint: "<feature issue number>"
---

# Take a feature from idea to approved stories

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` and `.flow/config.json`. Read the feature issue (`gh issue view $ARGUMENTS`) and its release plan in `docs/releases/`.

Feature issue: $ARGUMENTS

## Pick the step

Do **one** step per run, chosen by the feature's stage label:

| Label | Step | Guide |
| --- | --- | --- |
| `stage:spec` | 1. Spec by interview | [spec.md](spec.md) |
| `stage:design-review` | 2. Design on real screens | [design.md](design.md) |
| `stage:design-review`, screens approved | 3. Stories, plan and tasks | [stories-and-plan.md](stories-and-plan.md) |

Read the guide for the step, then follow it. If the label doesn't match what's on disk (for example `stage:spec` but `spec.md` is approved and merged), ask the person which step to run.

## Between steps

When a step's gate passes, tell the person what comes next and suggest starting it in a new session (`/clear`, then `/flow:feature $ARGUMENTS`). The next step reads everything it needs from the feature folder, so a fresh session costs less and stays focused.

After step 3, the feature is ready to build with `/flow:wave $ARGUMENTS`. The next feature in the release can start its spec in parallel, in another session.
