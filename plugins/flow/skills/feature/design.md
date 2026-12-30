# Step 2: Design on real screens

Goal: screens the person has clicked through and approved, built in code from the project's design system. You build them in this session, so the person's feedback reaches the work directly.

## Build the screens

Work on the branch `design/NNN-<feature-slug>`. Read the project's `CLAUDE.md` design rules (they're non-negotiable), `spec.md`, the `design` settings in `.flow/config.json`, and the existing tokens, components and stories.

1. **Screens** for every item under "Screens to design", assembled from existing components with realistic, obviously fictional sample data. Every state the spec lists.
2. **An overview board:** where `design.prototypes` is `storybook`, one story file per flow under the title `Screens/<Feature>`, one story per screen and state, working at every viewport in `design.viewports` and theme in `design.themes`.
3. **New components** only when nothing existing fits, each with its own story. List them for the person.

Screens are presentational: data comes in as props, with no data access or business logic. They become the starting point of the build.

Check your work before showing it: run the checks in `checks.beforeFinish` and the story tests, and look at the screens yourself (screenshots of the stories) against the spec.

### Design review gate

No draft reaches the person until it passes the design review gate in `${CLAUDE_PLUGIN_ROOT}/reference/first-use.md` ("Design review gate"): a fresh `first-time-user` agent reviews the draft, you revise what it rejects, and a new agent reviews again, up to three rounds. This applies to the first draft and to every revision after the person's feedback.

## Show the person

Commit, push, and open a **draft** pull request "Design: <feature>" that lists every screen and state with links:

- The preview deployment, if the repository gets one for pull requests (link the Storybook or prototype page once it's up).
- Otherwise, how to open it locally, for example `npm run storybook` and the `Screens/<Feature>` section.

Write `specs/NNN-<feature-slug>/design.md` from the template: the screen list with links, new components, a link to `first-use.md` (the gate's rounds), and the review log.

### Figma, optional

Only if `design.figma.enabled` is true and the person wants it for this round:

- With a Figma tool that captures a running page, capture the flows into `design.figma.fileUrl`: a page per viewport or theme, a section per flow. Batch all flows into one session, because free Figma plans allow only a few agent actions a month.
- Otherwise, or when the allowance runs out, export images with `node "${CLAUDE_PLUGIN_ROOT}/scripts/export-screens.mjs" --storybook <Storybook URL> --title "Screens/<Feature>" --out design-exports/NNN-<feature-slug>`, for the person to drag in. Don't commit the images.

## Review rounds

Ask the person to review the screens, with the gate's summary. For each round: apply the feedback, log it in `design.md` (date, feedback, what changed), pass the design review gate again, push, and say what changed, where to look and the gate's result. If the design shows the spec should change, say so and update `spec.md` only with the person's agreement.

## Gate

When the person approves the screens, record the approval in the review log and push. Keep the pull request as a draft: it carries the stories and plan next. The label stays `stage:design-review` until stories are approved.
