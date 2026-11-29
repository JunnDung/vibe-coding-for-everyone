# 03 — Step-by-Step Build & Context Hygiene

Use these prompts during daily coding sessions to keep diffs small, tested, and aligned with your spec.

---

## Prompt 3A: Execute One Atomic Task

```text
Read AGENTS.md, memory-bank/progress.md, and specs/[feature-name].md.
Implement ONLY Task [T#]: [Task description].

Rules:
- Stay strictly inside the task scope. Do NOT add unrequested features or refactors.
- First state your approach and the exact files you will create or edit.
- Write clean, typed code matching existing conventions.
- Add at least one happy-path test and one edge-case test.
- Run lint, tests, and build, and report the exact output.
```

---

## Prompt 3B: Resume After Context Reset (`/clear` or New Session)

```text
Context has been reset. Read AGENTS.md, memory-bank/progress.md, and check `git status` + `git log -n 5 --oneline`.

Summarize concisely:
1. Current project phase and branch
2. What was completed recently
3. Any uncommitted work or discrepancies
4. The exact next task to execute

Wait for my confirmation before writing code.
```

---

## Prompt 3C: End-of-Session Memory Sync

```text
Review `git diff --stat` and commits from this session.
Update memory-bank/progress.md with:
- Completed work
- Key decisions (and add an ADR to memory-bank/decisions.md if architectural)
- Open blockers
- Exact next task for tomorrow

Keep updates crisp and prune outdated notes.
```
