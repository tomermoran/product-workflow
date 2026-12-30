# First-use check

A check of whether the product explains itself. The `first-time-user` agent uses
the product with no knowledge of the project and reports how it understood it.
You then compare its understanding with what was intended.

It complements real users and doesn't replace them. AI testers decode standard
app patterns well, read wording literally, follow tidier paths than people and
lean positive. So a misunderstanding is strong evidence of a problem, while
"it understood everything" is weak evidence that there isn't one.

## When it runs

- **Feature step 2**, on the approved-to-be screens, before the person reviews
  them. Mode: **screens** when the screens are built in Storybook
  (`design.prototypes` is `storybook`); **app** on the design branch when
  they're built in the app itself (`design.prototypes` is `app`).
- **`/flow:ship`**, on the running release, before the person decides whether to
  ship. Mode: **app**.

Skip it when `firstUse.enabled` in `.flow/config.json` is false, or the project
has no user interface.

## Before you start

The agent's only tools are the browser in the project's `.mcp.json` (a server
named `playwright`). If that server isn't connected (`/mcp`), the agent can't
start: tell the person, point them to `/flow:init`, and skip the check.

Start what the agent will open:
- **screens:** Storybook (`design.prototypes` is `storybook`). Give the agent
  each screen's iframe address, such as
  `http://localhost:6006/iframe.html?id=screens-<feature>--<story>&viewMode=story`,
  never the Storybook sidebar: story names would tell it what things are.
- **app:** the address in `firstUse.appUrl`. When `firstUse.start` is set, run
  that command in the background first and wait until the address answers.
  When `appUrl` is empty, or the app can't run here (for example it needs
  secrets this session doesn't have), skip app mode, tell the person why, and
  offer screens mode on the release's screens instead. Never point the agent
  at production: it would create real accounts and data.

**Keep it away from real data.** Only start the agent on an app you started
yourself, in this session, from `firstUse.start`. If `firstUse.appUrl` already
answers before you start it, something else is running there (possibly the
real product with someone's real data): stop and tell the person instead of
using it. When `firstUse.requireText` is set, open the address yourself first
and check the page shows that text (for example "Test mode"); if not, stop.

## Brief the agent

Write the brief yourself and keep it naive. It contains:

- **Persona:** one paragraph from the spec's personas: who they are, what they
  know, why they'd open this product. Their situation, not the product's
  features.
- **Where to start:** the app address, or the ordered list of screen addresses.
- **What the persona already knows,** from `firstUse.brief` when it's set: facts
  a real user would have in hand, such as where their files are. Replace
  `{repo}` with the project's folder.
- **The required marker,** from `firstUse.requireText` when it's set: the
  agent stops at once if the first screen doesn't show it.
- **Goals:** two to four outcomes the persona wants, in the persona's words.
  "Keep a note of the coffee I just made and whether I liked it", not
  "Log a shot from the Brew screen".

Never include feature names, screen names, labels that appear in the product,
the spec, or what the product is for. If a goal can't be written without them,
that's a finding in itself: note it for the comparison.

Run the agent in the foreground and wait for its report.

Before comparing, note two things the agent can't know:
- **Limits of this environment:** features that can't work where the check
  ran (for example ones that need a particular operating system, hardware or
  secret keys). List them at the top of the write-up.
- **Steps not built yet,** when the check runs before a release is finished.

## Compare with intent

You know the intent, so this part is yours. Read the spec (for a release, the
release plan and its features' specs) and sort what the agent understood:

| Group | Meaning | Usually leads to |
| --- | --- | --- |
| **Understood as intended** | Its account matches the spec | Nothing |
| **Misunderstood** | It formed a wrong idea of what something is or does | Clearer copy, labels or flow |
| **Never discovered** | Something the spec cares about that it didn't notice | Discoverability, onboarding or an empty state |

Then check its problems. Look at the screens yourself and drop any you can't
see evidence for: AI testers sometimes report problems that aren't there. Also
drop, in a separate list, problems caused only by the environment's limits,
and mark goals that need a missing feature or an unbuilt step as **not
tested**, not as failures. Keep the rest with their severity, adjusting it
where the product already answers the problem elsewhere, and say why.

## Write it up

Save `first-use.md` with three parts:

1. **Summary:** goals completed, the misunderstood and never-discovered items,
   and the blocker and major problems, each with a suggested change.
2. **Compared with intent:** the table above, filled in, one row per point.
3. **The agent's report,** unedited.

Where it goes:
- **screens:** `specs/NNN-<feature-slug>/first-use.md`, committed on the design
  branch, with a link in `design.md`.
- **app:** `docs/releases/<release-slug>-first-use.md`, linked from the release
  review.

Show the person the summary. Suggested changes are proposals: the person
decides which to make. A change to scope also changes `spec.md`, with the
person's agreement.
