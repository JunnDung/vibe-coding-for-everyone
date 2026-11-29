# 01 — Idea to PRD & Tech Stack

Use these prompts at **Day 0** to turn a vague idea into a clear Product Requirements Document (PRD) and a simple, maintainable stack.

---

## Prompt 1A: Draft a Focused PRD

```text
Act as a senior product engineer. Write a concise Product Requirements Document (PRD) for:

- Product Name: [Name]
- Problem: [What pain point does it solve?]
- Target Users: [Who will use this?]
- Core Idea: [2-3 sentences]

Format:
1. Problem Statement
2. Proposed Solution
3. User Stories (3-5 stories)
4. MVP Core Features (strictly max 5)
5. Out of Scope for v1 (be ruthless)
6. Measurable Success Criteria

Before writing the final PRD, ask me up to 3 clarifying questions if anything critical is ambiguous.
```

---

## Prompt 1B: Choose the Simplest Production Stack

```text
Based on this project:
- Summary: [Paste 2-3 sentences or point to memory-bank/product-requirements.md]
- Team / Experience: [Solo / small team, experience level]
- Timeline: [e.g., 1 week MVP]
- Budget: [e.g., $0 free tiers]

Recommend the simplest, most AI-friendly tech stack that can ship to production quickly.
For each choice (frontend, styling, backend/DB, auth, hosting, testing):
1. Why this tool fits
2. Free-tier limits to watch out for
3. What we intentionally avoid to prevent over-engineering
```
