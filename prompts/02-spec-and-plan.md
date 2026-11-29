# 02 — Spec-Driven Development (Spec → Plan → Tasks)

Use these prompts **before writing code** for any non-trivial feature to prevent architectural drift and scope creep.

---

## Prompt 2A: Write a Feature Spec (EARS Format)

```text
Read AGENTS.md and memory-bank/ to understand the project.
Now write a Feature Specification in specs/[feature-name].md for:

Feature: [Describe the feature]

Include:
1. Problem & Goal
2. User Stories
3. Functional Requirements in EARS format:
   - WHEN [trigger], THE SYSTEM SHALL [behavior]
   - IF [edge case/error], THEN THE SYSTEM SHALL [safe behavior]
4. Strict In Scope vs. Out of Scope
5. Verifiable Acceptance Criteria

Do NOT write implementation code yet.
```

---

## Prompt 2B: Generate Technical Plan & Atomic Tasks

```text
Read specs/[feature-name].md and inspect the relevant files in src/.
Create:
1. A concise technical plan (files to create/modify, API/data contracts, security & edge cases, test strategy).
2. An ordered checklist of small, atomic tasks (each completable and verifiable independently).

Keep the design minimal and aligned with existing codebase conventions.
Wait for my approval before modifying code.
```
