# Progress Log — DevMark

## Current Status
- **Active Phase:** Phase 2: Core MVP
- **Active Branch:** `main`
- **Next Task:** Draft `specs/feature-spec.md` for JSON/CSV Bookmark Export (Phase 2, Feature #3)

## Session Log

### 2026-11-30
- **Completed:**
  - Shipped **Tag Filtering & Quick Search** (Tasks T1–T4) across 4 atomic commits.
  - Caught and fixed SQL `ILIKE` wildcard bug (`"100%"` matching all rows) with regression test in `tests/bookmark-filter.test.ts`.
  - Passed `pre-ship-security-audit` and verified Vercel preview URL on mobile (390px) and desktop.
- **Decisions / Changes:**
  - Recorded ADR-002 in `memory-bank/decisions.md` explaining why URL query params were chosen over client-only React state for filters.
- **Blockers / Open Questions:** None.
- **Next Step:** Start a fresh session (`/clear`), read `AGENTS.md` + this file, and write the EARS spec for Bookmark Export.
