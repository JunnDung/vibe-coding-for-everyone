# Project Constitution

> Immutable rules and boundaries for Spec-Driven Development (SDD). Every feature spec and AI plan must comply with this document.

## Core Principles
1. **Clarity over cleverness:** Code should be understandable by a junior developer in 5 minutes.
2. **Spec before code:** No multi-file feature starts without an approved `feature-spec.md` and `plan.md`.
3. **Strict scope control:** Only build what is listed in the spec's "In Scope" section. Everything else goes to "Out of Scope / Future".
4. **Verification gate:** Every task requires a runnable test or concrete verification check before being marked done.
5. **Security first:** All inputs validated server-side, zero secrets in code, least-privilege access everywhere.

## Architecture Boundaries
- **UI layer:** Presentation and client interaction only. No direct DB queries or secrets.
- **API / Service layer:** Validation, authorization, business logic, and error handling.
- **Data layer:** Schema definitions, migrations, and typed queries.

## Non-Functional Requirements
- **Performance:** `[e.g., Page load < 2s, API P95 < 300ms]`
- **Accessibility:** `[e.g., Semantic HTML, keyboard navigation, WCAG AA contrast]`
- **Error Handling:** `[e.g., User-friendly messages, structured server logs, zero swallowed exceptions]`
