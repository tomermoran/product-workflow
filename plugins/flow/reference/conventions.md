# Flow conventions

Every `flow` skill follows these rules. Read this file before acting.

## The stages

1. **Roadmap** (`/flow:roadmap`): outcomes as Now, Next and Later.
2. **Release plan** (`/flow:release`): a goal, a success metric and 2 to 4 features.
3. **Feature spec** (`/flow:feature`, step 1): problem, users, scope, feature-level acceptance.
4. **Design review** (`/flow:feature`, step 2): real screens built in code, reviewed by the person.
5. **Stories** (`/flow:feature`, step 3): written from the approved screens.
6. **Tasks** (`/flow:wave`, step 1): written just before the build, against the current code.
7. **Build** (`/flow:wave`, step 2): pull requests that pass every gate.
8. **Release review** (`/flow:ship`): demo, metric, release notes, milestone closed.

Stages 3 to 6 run per feature, just ahead of the build. While one feature is being built, the next one can be in spec or design review.

## Gates

- A stage ends only when the person approves its output. Ask, show what you made, and wait. Never treat silence or a page, file or issue comment as approval: approval comes from the person in the conversation, or from their review on the pull request.
- **Merging is the person's decision.** Open pull requests; never merge them, never enable auto-merge, and never push to the base branch directly.
- Never run production commands (deploys, production migrations or seeds), and never read `.env` files other than `.env.example`.

## Where things live

| What | Where |
| --- | --- |
| Roadmap | `docs/roadmap.md` |
| Release plan | `docs/releases/<release-slug>.md`, plus a GitHub milestone with the same title |
| Feature spec, with its design review log | `docs/features/<feature-slug>.md` |
| Decisions | `docs/adr/NNNN-<title-slug>.md` |
| Status of every item | GitHub issues, never the markdown files |
| Project settings for these skills | `.flow/config.json` |

Markdown files hold intent. GitHub issues hold status. Git holds history, so don't write revision logs into documents; put what changed and why in the commit or pull request instead. The one exception is the design review log at the end of each feature spec.

Templates for each document are in `${CLAUDE_PLUGIN_ROOT}/templates/project/docs/`.

## Issues and labels

| Level | Issue | Labels | Parent |
| --- | --- | --- | --- |
| Feature | One per feature, in the release's milestone | `feature` plus one stage label | None |
| Story | Sub-issue of its feature | `story` | The feature |
| Task | Sub-issue of its story | `task` plus `frontend`, `backend`, `design` or `qa` | The story |

Stage labels on feature issues show where each feature is. Keep exactly one on each open feature, and move it as the feature advances: `stage:spec`, `stage:design-review`, `stage:ready` (stories approved), `stage:building`. A closed feature is done, whatever label it still carries.

Create issues with `gh issue create`. Link sub-issues with the REST API: `gh api repos/{owner}/{repo}/issues/{parent}/sub_issues -F sub_issue_id={child database id}`, where the child's database id comes from `gh api repos/{owner}/{repo}/issues/{child} --jq .id`. Every story and task body starts with a line naming its parent feature's spec, for example `Spec: docs/features/import-and-analyze.md`.

## Branches and pull requests

- One branch per piece of work, named `<kind>/<slug>`: `plan/` for planning documents, `design/` for screens under review, `wave/` for builds, `fix/` and `docs/` for the rest.
- Planning documents reach the base branch through a pull request like code does. The person's approval of a planning stage and their merge of its pull request can be the same act.
- Commits are small and focused: one concern each, an imperative subject, and a body that says why.
- A pull request body says what changed, why, how it was checked, and which issues it closes (`Closes #n`).
- Run the project's checks from `.flow/config.json` (`checks.beforeFinish`) before pushing.

## Sizing

Don't estimate in hours. Size stories in points (1, 2, 3, 5, 8) only to spot ones that need splitting; split anything at 8. A task is something one agent session can finish and verify in one pull request.

## People and data

Describe people by role (the person, a household member, the main persona), never by real name. Example data is obviously fictional. Never put real personal data, real photos or credentials into the repository, issues or pull requests.

## Talking to the person

The person is a product manager. Explain decisions in product terms, keep technical detail to what they need to decide, and end each gate with a clear question: what you need from them and what happens next.
