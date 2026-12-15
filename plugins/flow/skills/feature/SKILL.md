---
description: Take one feature from spec to approved stories - write the spec, build its screens in code for a design review on real screens, check the plan, then write the stories as GitHub issues. Each step waits for the person's approval.
disable-model-invocation: true
argument-hint: "<feature issue number>"
---

# Take a feature from spec to stories

Read `${CLAUDE_PLUGIN_ROOT}/reference/conventions.md` and `.flow/config.json` first.

Feature issue: $ARGUMENTS. Read it with `gh issue view`, and read its release plan in `docs/releases/`. Check the feature's stage label, and resume from the matching step below if earlier steps are already done.

## Step 1: Spec

1. Use the feature-planner agent to write `docs/features/<feature-slug>.md`.
2. **Gate.** Show the person the problem, scope in and out, the acceptance statements, the screens to design, and the open questions. Ask them to approve or change it, and repeat until they approve.
3. Update the feature issue body to point at the spec. Move its label from `stage:spec` to `stage:design-review`.

## Step 2: Design review on real screens

1. On a branch `design/<feature-slug>`, use the designer agent to build the screens, every state and the overview board, as the spec lists them.
2. Commit, push and open a **draft** pull request titled "Design: <feature>". Its body lists every screen and state, with links the person can open:
   - The preview deployment, if the repository gets preview links on pull requests (wait for it to appear, then link the Storybook or prototype page).
   - Otherwise, tell the person how to open the overview locally, for example `npm run storybook` and the `Screens/<Feature>` section.
3. **Figma, optional.** Only if `design.figma.enabled` is true in `.flow/config.json` and the person wants it for this round:
   - If a Figma tool that captures a running page into a Figma file is available, capture the approved flows into `design.figma.fileUrl`: a page per viewport or theme, a section per flow. Batch all the flows into one session, because free Figma plans allow only a few agent actions a month.
   - Otherwise, or when that allowance runs out, export the screens as images by running `node "${CLAUDE_PLUGIN_ROOT}/scripts/export-screens.mjs" --storybook <Storybook URL> --title "Screens/<Feature>" --out design-exports/<feature-slug>`. It saves one image per screen, state, viewport and theme into folders that mirror the Figma pages, for the person to drag in. Don't commit the images.
4. **Gate: design review rounds.** Ask the person to review the screens and give feedback. For each round:
   - Send the feedback to the designer agent, which updates the screens and logs the round in the spec's design review log.
   - If the designer proposes spec changes, show them to the person, and update the spec only for those they accept.
   - Push, and tell the person what changed and where to look.

   Repeat until the person approves the screens.

## Step 3: Check the plan, then write the stories

1. Use the story-writer agent to draft the stories from the spec and the approved screens.
2. Use the plan-reviewer agent on the spec, the screens and the draft stories. If its verdict is "Needs fixes", send each blocker to the agent that owns it (the feature-planner for the spec, the designer for screens, the story-writer for stories) and review again.
3. **Gate.** Show the person the stories (title, story, acceptance criteria, size) and the reviewer's verdict, with any Major findings. Ask them to approve or change them.
4. After approval:
   - Create one issue per story, labelled `story`, in the release's milestone, with a body that starts with `Spec: docs/features/<feature-slug>.md` and holds the story, its acceptance criteria and its screens. Link each as a sub-issue of the feature issue.
   - Mark the design pull request ready for review (`gh pr ready <n>`). It carries the approved screens, the spec and the review log. Merging it is the person's sign-off on the design.
   - Move the feature's label from `stage:design-review` to `stage:ready`.
5. **Next step.** Tell the person the feature is ready to build with `/flow:wave <feature issue number>`, and that the next feature in the release can start its spec in parallel.
