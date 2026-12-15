---
description: Review a pull request, or the current branch, against the project's REVIEW.md and CLAUDE.md and the linked stories' acceptance criteria. Use when asked to review code or a pull request. With --comment, posts the findings on the pull request.
argument-hint: "[pull request number or owner/repo/pull/n] [--comment]"
---

# Review a pull request

Arguments: $ARGUMENTS

1. Work out what to review: the pull request named in the arguments, or the current branch against the base branch (`baseBranch` in `.flow/config.json`, otherwise `main`).
2. Skip a draft or closed pull request, and say why.
3. Use the code-reviewer agent on it. Give it the pull request number (or branch), the issues the pull request closes, and the project's `REVIEW.md`.
4. Report the verdict and the findings, most severe first.

## With --comment

Post the review on the pull request, so it can run unattended in CI:

- For each finding, post an inline comment on its line with the inline comment tool if it's available (`mcp__github_inline_comment__create_inline_comment`). Start each with its severity in bold.
- Post one summary comment with `gh pr comment <n> --body <text>`: the verdict, the number of findings by severity, and one line per finding.
- If there are no findings, post only a summary that says so.
- Don't approve or request changes, and never merge.
