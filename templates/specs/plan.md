# Technical Plan: [Feature Name]

> Created from `specs/feature-spec.md`. Review and approve this plan before generating code.

## 1. Architecture Overview
Briefly describe how data flows from UI → API/Service → Database/External Service.

## 2. Files to Create or Modify
| Action | File Path | Responsibility |
| ------ | --------- | -------------- |
| Create | `src/...` | `[What this file does]` |
| Modify | `src/...` | `[Exact change needed]` |
| Create | `tests/...` | `[Happy-path & edge-case tests]` |

## 3. Data Model / API Contract
- **Schema changes:** `[New tables/columns or "None"]`
- **API routes / actions:** `[Method, path, request payload, response shape, error codes]`

## 4. Security & Edge Cases
- **Auth & Authorization:** `[Who can call this? Server-side checks]`
- **Validation:** `[Schema validation rules, e.g., Zod]`
- **Failure modes:** `[What happens on empty/null/malformed input or upstream outage?]`

## 5. Verification Strategy
- Unit/Integration tests: `[Command]`
- Manual smoke test: `[Steps to verify in browser/CLI]`
