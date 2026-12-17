---
description: Draft or update the product roadmap - releases grouped as Now, Next and Later, each named for its outcome - with the person, for their approval.
disable-model-invocation: true
argument-hint: "[what changed or what to focus on]"
---

# Roadmap

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md`, the project's `CLAUDE.md`, its product brief (usually `docs/brief.md` or a spec under `docs/`), and `docs/roadmap.md` if it exists.

The person's notes for this run: $ARGUMENTS

1. **Ask before drafting** if the brief leaves the order of work open: what matters most to the person, and what has to exist first. One or two questions, not a questionnaire.
2. **Draft `docs/roadmap.md`** from `${CLAUDE_PLUGIN_ROOT}/templates/project/docs/roadmap.md`:
   - Releases grouped as Now, Next and Later, each named for its outcome, with one sentence on what the user can do when it ships.
   - Ordered by value and dependency.
   - Anything not yet placed goes in one line under Later. Gaps in the brief go under open questions; never invent requirements.
3. **Gate.** Show the person the roadmap and the open questions. Revise until they approve.
4. **Publish.** Commit on `plan/roadmap` with a body that says what changed and why, push, and open a pull request. Their merge is the approval on record.
5. **Next step:** the release under Now, planned with `/flow:release <name>`.
