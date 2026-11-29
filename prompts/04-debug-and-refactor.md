# 04 — Safe Debug & Refactor

Use these prompts to stop AI agents from entering "blind guess-and-break" loops.

---

## Prompt 4A: Root-Cause Debugging (Explain Before Fixing)

```text
I hit the following error/bug:

[Paste full error message, stack trace, or reproduction steps]

Follow this exact order:
1. Inspect the relevant files and reproduce the issue locally if possible.
2. Explain the root cause (with exact file:line references) and why it happens.
3. Propose the smallest, cleanest fix plus a regression test to prevent recurrence.

DO NOT edit code yet — wait for my go-ahead after step 3.
```

---

## Prompt 4B: Safe Behavior-Preserving Refactor

```text
Refactor [file or module path] with strict behavior preservation.

Requirements:
- Keep external API, types, and runtime behavior 100% identical.
- Improve readability, naming, and modularity; remove dead code.
- Do NOT introduce new libraries or change business logic.
- Run the existing test suite before and after the refactor and report both results.
```

---

## Prompt 4C: Deep-Dive Code Review Before Merge

```text
Review the current branch diff (`git diff main...HEAD`) as a skeptical staff engineer.

Focus on:
1. Logic bugs and unhandled edge cases (null, empty, race conditions, boundary values)
2. Missing tests or fragile mocks
3. Unnecessary complexity or scope creep
4. Security issues (auth, input validation, exposed secrets)

Return findings ranked by severity (Critical / High / Medium / Low) with exact file:line references and concrete fixes.
```
