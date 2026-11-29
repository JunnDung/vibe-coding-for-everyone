---
name: spec-driven-feature
description: Build a new feature using Spec-Driven Development (SDD): Specify (EARS) -> Technical Plan -> Atomic Tasks -> Verified Implementation. Use whenever adding a non-trivial or multi-file feature.
---

# Spec-Driven Feature Workflow

Follow this 4-stage workflow strictly to avoid scope creep, architectural drift, and "vibe hangover."

## Stage 1: Context & Specify
1. Read `AGENTS.md`, `specs/constitution.md` (if present), and `memory-bank/progress.md` (if present).
2. Inspect the relevant existing files in the codebase before proposing anything.
3. Draft or update a feature spec containing:
   - Problem & User Stories
   - Functional Requirements in EARS format (`WHEN ... THE SYSTEM SHALL ...`, `IF ... THEN THE SYSTEM SHALL ...`)
   - Explicit **In Scope** and **Out of Scope** lists
   - Concrete **Acceptance Criteria**
4. If critical product decisions are ambiguous, ask up to 3 concise clarifying questions and pause for approval.

## Stage 2: Technical Plan
1. Produce a short technical plan listing:
   - Exact files to create or modify and their responsibilities
   - Data model / API contract changes
   - Security & edge-case handling (auth, validation, null/empty inputs, error states)
   - Verification strategy (tests + manual checks)
2. Keep the plan minimal. Do not introduce unnecessary packages or abstractions.

## Stage 3: Atomic Implementation
1. Break the plan into ordered, small tasks (each touching a focused responsibility).
2. Execute tasks one by one.
3. Write at least one happy-path test and one edge-case test for new logic.
4. Stay strictly inside the **In Scope** boundary.

## Stage 4: Verify & Sync
1. Run the repository's lint, typecheck, test, and build commands.
2. Fix any failures before reporting completion.
3. Summarize exact files changed, commands run, and test results.
4. Update `memory-bank/progress.md` if the repository uses a Memory Bank.
