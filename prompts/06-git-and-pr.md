# 06 — Git Commits, PR Descriptions & Repo Polish

Use these prompts to keep git history clean and pull requests effortless to review.

---

## Prompt 6A: Conventional Commit Message

```text
Inspect `git diff --staged` (or `git diff` if nothing is staged) and write a Conventional Commit message.

Rules:
- Format: `<type>(<optional-scope>): <imperative subject <= 50 chars>`
- Types: feat, fix, docs, refactor, test, chore, perf, ci
- Add a brief body explaining WHY (not just what) if the change is non-trivial.
- If multiple unrelated changes are mixed together, tell me how to split them into separate commits.
```

---

## Prompt 6B: High-Signal Pull Request Description

```text
Inspect `git log main..HEAD` and `git diff main...HEAD`, then draft a Pull Request description:

## Summary
- 2-4 concise bullet points on what changed and why

## Verification
- Exact commands run (lint, test, build) and their results
- Manual test steps or screenshots needed

## Risk & Rollback
- Any env vars, DB migrations, or breaking changes to watch for
```
