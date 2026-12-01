---
name: test-first-tdd
description: Build features or bug fixes using strict Red -> Green -> Refactor Test-Driven Development so tests verify real behavior instead of tautologies. Use when implementing business logic, parsers, API routes, or fixing regressions.
---

# Test-First TDD Protocol for AI Agents

AI agents often write tests *after* code that merely mirror implementation bugs. Invert the order with strict Red → Green → Refactor:

## 1. RED — Write a Real Failing Test First
- Read the requirement from `specs/feature-spec.md` (or the bug report).
- Write focused tests covering:
  - 1 happy path
  - At least 1 concrete edge case (empty input, null/undefined, boundary value, invalid format, or unauthorized caller)
- Run the test command **now** and confirm the new tests fail for the expected reason (missing function, wrong return value, or missing error status).
- Do **not** mock away the core logic under test.

## 2. GREEN — Write the Minimal Implementation
- Write the cleanest, smallest production code required to make the failing tests pass.
- Do not add speculative features, unused options, or unrequested abstractions.
- Re-run the test suite and confirm all new and existing tests pass.

## 3. REFACTOR — Clean Without Changing Behavior
- Improve naming, extract cohesive helpers, and remove duplication.
- Re-run `lint`, `test`, and `build` after refactoring.
- Report: test cases added, initial failing signal, and final passing output.
