---
description: Draft or update the product roadmap - outcomes grouped as Now, Next and Later - for the person's approval.
disable-model-invocation: true
argument-hint: "[what changed or what to focus on]"
---

# Roadmap

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` first.

What the person wants from this run: $ARGUMENTS

1. **Draft.** Use the strategist agent to write or update `docs/roadmap.md`. Pass it the person's notes above.
2. **Gate.** Show the person the roadmap (Now, Next, Later, one line each) and the strategist's open questions. Ask them to approve or change it. Apply their changes and show the result again until they approve.
3. **Publish.** On a branch `plan/roadmap`, commit the roadmap with a body that says what changed and why. Push and open a pull request. Merging it is the person's approval on record.
4. **Next step.** Tell the person the next release on the roadmap, and that `/flow:release <name>` plans it.
