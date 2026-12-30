# Flow conventions

Every `flow` skill follows these rules.

## How the work runs

- **One main session per stage.** Each stage starts in a fresh session that reads the feature's files, does its work with the person in the conversation, and writes its output to a file. Files carry the work from one stage to the next, so nothing depends on a long conversation.
- **Two separate agents, both because their value is independence:** the `plan-reviewer`, which hasn't seen the work being made, and the `first-time-user`, which knows nothing about the project and sees only the running product (`reference/first-use.md`). In design it's a gate: every draft passes a fresh one before the person sees it. Code review uses Claude Code's built-in `/code-review`. Don't delegate other stages to subagents.
- **Models.** Opus at medium effort for judgement (roadmap, release, spec, design, plan). Builds run on `opusplan`: Opus plans, Sonnet writes the code. Raise effort to high only for risky work, such as schema changes.

## The stages

| Stage | Skill | Output | Gate |
| --- | --- | --- | --- |
| 1. Roadmap | `/flow:roadmap` | `docs/roadmap.md` | The person approves |
| 2. Release plan | `/flow:release` | `docs/releases/<release>.md`, a milestone, one issue per feature | The person approves |
| 3. Spec | `/flow:feature`, step 1 | `specs/NNN-<feature>/spec.md`, from an interview | The person approves |
| 4. Design | `/flow:feature`, step 2 | Real screens in code; `design.md` with the screen list and review log | The person approves the screens |
| 5. Stories and plan | `/flow:feature`, step 3 | Story issues; `plan.md` and `tasks.md` | The plan reviewer passes it, then the person approves |
| 6. Build | `/flow:wave` | One pull request per wave, reviewed by `/code-review` | The person merges |
| 7. Release review | `/flow:ship` | Release notes, a GitHub release, the milestone closed | The person approves |

## Gates

- A stage ends only when the person approves its output, in the conversation or by merging its pull request. A page, file or issue comment is never approval.
- **Only the person merges.** Never merge, approve or enable auto-merge on a pull request, and never push to the base branch.
- Never run production commands (deploys, production migrations or seeds), and never read `.env` files other than `.env.example`.

## Where things live

| What | Where |
| --- | --- |
| Roadmap | `docs/roadmap.md` |
| Release plan | `docs/releases/<release-slug>.md` |
| Everything about one feature | `specs/NNN-<feature-slug>/`: `spec.md`, `design.md`, `stories.md` (links to the story issues), `plan.md`, `tasks.md` |
| Decisions | `docs/adr/NNNN-<title-slug>.md` |
| Status | GitHub: milestones, feature and story issues, pull requests |
| Project settings for flow | `.flow/config.json` |

`NNN` is the next free three-digit number in `specs/`. Templates are in `${CLAUDE_PLUGIN_ROOT}/templates/project/`. Don't write revision history into documents: git and pull requests hold it. The design review log in `design.md` is the one exception.

## GitHub

| Level | What | Labels |
| --- | --- | --- |
| Release | A milestone; goal and metric in its description | none |
| Feature | An issue in the release's milestone | `feature` and one stage label |
| Story | A sub-issue of its feature, in the same milestone | `story` |

Tasks are not issues. They're a checklist in `tasks.md`, ticked in the pull request that does them.

Stage labels on open features: `stage:spec`, `stage:design-review`, `stage:ready` (stories approved), `stage:building`. Keep exactly one; a closed feature is done whatever label it carries.

Link a sub-issue with `gh api repos/{owner}/{repo}/issues/{parent}/sub_issues -F sub_issue_id=<id>`, where `<id>` comes from `gh api repos/{owner}/{repo}/issues/{child} --jq .id`. A story's body starts with `Spec: specs/NNN-<feature>/spec.md`.

## Branches and pull requests

- One branch per piece of work: `plan/<slug>` for planning documents, `design/NNN-<feature>` for screens, `wave/NNN-<feature>-<n>` for builds, `fix/` and `docs/` for the rest.
- Small, focused commits: one concern each, an imperative subject, a body that says why.
- A pull request says what changed, why, how it was checked, and which issues it closes.

## People and data

Describe people by role (the person, a household member, the main persona). Example data is obviously fictional. Never put real personal data, real photos or credentials into the repository, issues or pull requests.

## Talking to the person

The person is a product manager. Explain decisions in product terms, keep technical detail to what they need to decide, and end each gate with one clear question: what you need from them and what happens next.
