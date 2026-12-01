# 02 — Context Engineering & Spec-Driven Development (SDD)

Pure "prompt and pray" vibe coding works great for weekend prototypes — until your codebase hits ~2,000 lines and suffers from the **"Vibe Hangover"**: architectural drift, duplicated patterns, forgotten decisions, and bugs that reappear every time you fix something else.

Modern developers solve this with two complementary practices:
1. **Context Engineering** — curating lean, version-controlled files that give every AI agent accurate project context automatically.
2. **Spec-Driven Development (SDD)** — shifting thinking *upfront* into lightweight Markdown specs before writing a single line of code.

---

## Vibe Coding vs. Agentic Engineering

| Dimension | Raw Vibe Coding | Context Engineering + SDD |
| --- | --- | --- |
| **Source of truth** | Ephemeral chat history | Version-controlled `AGENTS.md`, `specs/`, `memory-bank/` |
| **When planning happens** | Never (straight to code) | Before coding (`feature-spec.md` → `plan.md` → `tasks.md`) |
| **Diff size** | Massive, hard-to-review rewrites | Small, atomic, tested commits |
| **Context reset impact** | Agent forgets everything | Agent reads 2–3 files and resumes in seconds |
| **Best for** | Throwaway demos & hackathons | Real products & team repositories |

---

## The 4-Layer Context Architecture

When you run `npx github:JunnDung/vibe-coding-for-everyone init`, you get a clean 4-layer setup:

```text
your-project/
├── AGENTS.md                   # Layer 1: Universal constitution (<150 lines)
├── CLAUDE.md                   # Tool-specific pointer to AGENTS.md
├── .cursor/rules/              # Cursor always-on rules (.mdc)
├── specs/                      # Layer 2: Spec-Driven Development (per feature)
│   ├── constitution.md         # Non-negotiable engineering boundaries
│   ├── feature-spec.md         # EARS requirements + In/Out of Scope
│   ├── plan.md                 # Files, contracts, security, verification
│   └── tasks.md                # Atomic checklist
├── memory-bank/                # Layer 3: Persistent project memory
│   ├── product-requirements.md
│   ├── tech-stack.md
│   ├── implementation-plan.md
│   ├── progress.md             # Updated at end of every session
│   ├── architecture.md
│   └── decisions.md            # ADRs so AI never undoes settled choices
└── .agents/skills/             # Layer 4: On-demand SKILL.md workflows
```

### Golden Rule: Keep `AGENTS.md` Lean
Don't dump 800 lines of prose into `AGENTS.md` or `CLAUDE.md`. Keep it **under ~150 lines**:
- What the project is (3 lines)
- Exact commands (`dev`, `lint`, `test`, `build`)
- High-level directory map
- Non-negotiable guardrails (security, scope, verification)
- Pointers to `specs/` and `memory-bank/`

Detailed workflows belong in **on-demand `SKILL.md` files** so they only consume tokens when relevant.

---

## The SDD Execution Loop (Step by Step)

1. **Specify (`specs/feature-spec.md`)**
   Write requirements in **EARS format** so there is zero ambiguity:
   - `WHEN a user submits an invalid email, THE SYSTEM SHALL return HTTP 400 with a field-level validation message.`
   - `IF the database is unreachable, THEN THE SYSTEM SHALL log the error server-side and show a retryable error state.`
   Always include an explicit **Out of Scope** list — it stops agents from over-building.
2. **Plan (`specs/plan.md`)**
   Ask the agent to inspect the real codebase and produce a short plan: exact files to touch, API/data contracts, security checks, and test strategy. **Review and approve this plan before coding.**
3. **Break into Atomic Tasks (`specs/tasks.md`)**
   One task = one focused responsibility (e.g., *T1: Schema + validation*, *T2: API route + tests*, *T3: UI + states*).
4. **Build → Test → Commit (One Task at a Time)**
   Never let an agent run wild for 2 hours without committing.
   **Git is your save game:**
   ```bash
   git add -A
   git commit -m "feat(auth): validate signup payload with zod"
   ```
   If an agent iteration goes sideways, revert immediately (`git checkout -- .` or `/rewind`), tighten the prompt/spec, and retry cleanly.

---

## Context Hygiene (Preventing Context Rot)

Long chat sessions degrade model accuracy ("Context Rot") because dead stack traces, abandoned approaches, and irrelevant files crowd out your real rules.

```text
Context Fill Level     What Happens                        What To Do
─────────────────────────────────────────────────────────────────────────────
 0% ── 45%  [████░░░░] Sharp, fast, follows AGENTS.md      Keep building tasks
45% ── 65%  [██████░░] Slight drift on older constraints   Finish task → commit → /compact
65% ── 100% [████████] Repeats bugs, ignores conventions   Sync progress.md → /clear NOW
```

### Before vs. After: Prompting That Actually Scales

**Bad prompt (causes scope creep & silent bugs):**
```text
Add search and tags to my app and make the UI look really nice.
```
*Why it fails:* No file boundaries, no edge cases, no auth rules, no verification command—AI invents 12 files, skips validation, and breaks existing layout.

**Context-engineered SDD prompt (predictable & testable):**
```text
Read AGENTS.md, memory-bank/progress.md, and specs/feature-spec.md.
Implement ONLY Task T1 from specs/tasks.md (Zod query validator + pure filter helper).
- Do NOT touch UI components or unrelated files.
- Add 1 happy-path test and 2 edge-case tests (query > 100 chars, "%" wildcard escaping).
- Run `npm run lint && npm test` and paste the exact output.
```

> **Want to see every filled-out file from a real project?** Open our complete worked example: [`examples/bookmark-manager-walkthrough/`](../examples/bookmark-manager-walkthrough/README.md).

---

## Git Safety Net Cheat Sheet

Treat Git like **video-game save points**. Memorize these 6 recovery commands:

| Situation | Exact Command |
| --- | --- |
| Save working progress after a small task | `git add -A && git commit -m "feat(scope): short summary"` |
| AI ruined your unstaged edits — undo all changes since last commit | `git checkout -- .` (or `git restore .`) |
| Also delete untracked junk files AI just created | `git clean -fd` *(preview first with `git clean -fdn`)* |
| Try a risky refactor without touching `main` | `git checkout -b feat/experiment` |
| See exactly what AI changed before committing | `git diff --stat` and `git diff` |
| Undo the last commit cleanly while keeping files staged | `git reset --soft HEAD~1` |

---

← [01 — Agents & Setup](./01-agents-setup.md) | Next: [03 — Skills, MCP Servers, Hooks & Subagents →](./03-skills-mcp-hooks.md)
