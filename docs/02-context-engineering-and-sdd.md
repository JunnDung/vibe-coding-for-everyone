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

Long chat sessions degrade model accuracy. Follow this simple rhythm:

- **One session = one task or feature.**
- **Watch context usage:** When a session gets long or switches topics, sync `memory-bank/progress.md`, then run `/compact` or `/clear`.
- **Fresh start prompt:**
  ```text
  Read AGENTS.md, memory-bank/progress.md, and git status.
  Tell me where we are and the exact next task before making any edits.
  ```

---

← [01 — Agents & Setup](./01-agents-setup.md) | Next: [03 — Skills, MCP Servers, Hooks & Subagents →](./03-skills-mcp-hooks.md)
