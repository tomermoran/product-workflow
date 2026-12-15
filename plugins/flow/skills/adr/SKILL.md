---
description: Record a product or technical decision as an architecture decision record (ADR) in docs/adr - its context, the decision and its consequences. Use when a significant decision is made or asked to be recorded.
argument-hint: "<the decision, in a sentence>"
---

# Record a decision

Decision: $ARGUMENTS

1. Find the next number: the highest `docs/adr/NNNN-*.md`, plus one, zero-padded to four digits.
2. Write `docs/adr/NNNN-<title-slug>.md` from `${CLAUDE_PLUGIN_ROOT}/templates/project/docs/adr/0000-template.md`:
   - **Context:** what forced the decision, in a few sentences.
   - **Decision:** what was decided, stated plainly.
   - **Alternatives considered:** each with the reason it lost.
   - **Consequences:** what gets easier, what gets harder, and what to revisit and when.
   - If it replaces an earlier decision, set that ADR's status to "Superseded by NNNN".
3. Show the person the ADR and ask them to confirm the wording.
4. Commit it on a `docs/adr-NNNN` branch and open a pull request, or add it to the pull request already in progress if the decision belongs to that work.
