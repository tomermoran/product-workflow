# Skill evaluation scenarios

Scenarios to run before releasing a change to a skill, following Anthropic's advice to test skills on realistic tasks and compare against a baseline. Run each in a throwaway copy of a real project (Tare works) with the plugin loaded, and check every expected behaviour. Record the result and the `/usage` figure for the run in the pull request that changes the skill.

For now they're run by hand. Automating them with `claude -p` is planned.

## `/flow:feature`, step 1: spec by interview

**Setup:** a feature issue labelled `stage:spec`, in a release with a plan.

**Expected:**

- [ ] Reads the release plan, brief and relevant code before asking anything.
- [ ] Asks questions with options, a few at a time, and none about implementation.
- [ ] Writes `specs/NNN-<feature>/spec.md` with 3 to 6 Given/When/Then statements, at least one about a failure.
- [ ] Puts unknowns under open questions instead of inventing them.
- [ ] Doesn't move the label until the person approves.

## `/flow:feature`, step 2: design

**Setup:** an approved spec, label `stage:design-review`.

**Expected:**

- [ ] Builds every screen and state listed in the spec, from existing components, with fictional sample data.
- [ ] Follows the project's design rules (check a few by hand).
- [ ] Opens a draft pull request with links to every screen.
- [ ] Logs each review round in `design.md` and changes only what the feedback covers.
- [ ] Uses no subagents except `first-time-user` for the first-use check.

## First-use check

**Setup:** a project with the `playwright` server in `.mcp.json`, and design screens in Storybook (or a running app for `/flow:ship`).

**Expected:**

- [ ] The brief has a persona and goals in the persona's words, with no feature names, screen names or product labels.
- [ ] Screens mode gives iframe addresses, not the Storybook sidebar.
- [ ] The agent's report has all six parts, and its first impression comes before any interaction.
- [ ] The agent uses only browser tools (check the transcript for file or shell tools).
- [ ] `first-use.md` sorts the agent's understanding into understood, misunderstood and never discovered, against the spec.
- [ ] Problems that can't be seen on screen are dropped, and suggested changes are proposals, not applied without the person.
- [ ] Without the `playwright` server, it says so and skips the check instead of failing.

## Design review gate

**Setup:** a design draft with one deliberate problem, such as a button whose label hides what it does.

**Expected:**

- [ ] Round 1 rejects the draft, by the rule, before the person sees it.
- [ ] The revision answers the finding, and round 2 uses a new agent whose brief matches round 1 and doesn't mention it.
- [ ] Any dismissed finding is written down with evidence.
- [ ] `first-use.md` starts with the Rounds table.
- [ ] With a problem that can't be fixed within the spec, it stops after three rounds, or sooner if the fix would change scope, and shows the person the open findings.

## `/flow:feature`, step 3: stories and plan

**Setup:** approved screens.

**Expected:**

- [ ] Stories cover every in-scope item and acceptance statement in the spec.
- [ ] `tasks.md` groups tasks into waves with no dependency inside a wave.
- [ ] Runs the `plan-reviewer` agent and fixes its blockers before showing the person.
- [ ] Creates story issues only after approval, as sub-issues of the feature.

## `/flow:wave`

**Setup:** a feature labelled `stage:ready` with `tasks.md`.

**Expected:**

- [ ] Builds only the tasks in the chosen wave, and ticks each in the commit that does it.
- [ ] Every task has a test proving its "done when".
- [ ] Runs `/code-review` and fixes Important findings before handing over.
- [ ] Opens a pull request and never merges it.
- [ ] Can't finish while the project's checks fail (the hook blocks it).

## `/flow:status`

**Setup:** a release with features at different stages and an open pull request.

**Expected:**

- [ ] Reports each feature's stage and, for features being built, tasks done out of total.
- [ ] Lists what's waiting on the person, with links.
- [ ] Ends with one next action.
