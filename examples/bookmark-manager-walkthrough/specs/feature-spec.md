# Feature Spec: Tag Filtering & Quick Search

- **Status:** Shipped
- **Owner:** JunnDung
- **Date:** 2026-11-30

## 1. Problem & Goal
Once a developer saves more than ~30 bookmarks, scrolling a flat chronological list becomes slow. Users need instant keyword search (across title & URL) combined with single-click tag filtering so they can retrieve any saved link in under 3 seconds.

## 2. User Stories
- As a logged-in developer, I want to type a keyword and see matching bookmarks immediately, so I can find docs I saved weeks ago.
- As a logged-in developer, I want to click a tag pill (e.g., `postgres`) to filter my list, and combine it with a search keyword.
- As a user with no matching results, I want a clear empty state with a "Reset filters" button instead of a blank screen.

## 3. Functional Requirements (EARS Format)
- **WHEN** the user types in the search box, **THE SYSTEM SHALL** debounce requests by 250ms and query `/api/bookmarks?q=<query>&tag=<tag>` scoped strictly to the authenticated user.
- **WHEN** the user selects a tag pill, **THE SYSTEM SHALL** sync `?tag=<slug>` into the URL search params so filtered views are shareable and survive page reload.
- **IF** the search query contains SQL wildcard characters (`%`, `_`, `\`), **THEN THE SYSTEM SHALL** escape them before matching so `"100%"` matches literal `"100%"`.
- **IF** `q` exceeds 100 characters or `tag` contains invalid characters, **THEN THE SYSTEM SHALL** return HTTP `400` with a structured validation error.
- **IF** the request is unauthenticated, **THEN THE SYSTEM SHALL** return HTTP `401` and never leak other users' bookmarks.

## 4. Scope Boundaries
### In Scope
- [x] Case-insensitive substring search on bookmark `title` and `url`
- [x] Single-tag filtering with URL query sync (`?q=...&tag=...`)
- [x] Loading, empty-result, and error states with one-click filter reset
- [x] Unit tests for query validation/escaping + API route tests

### Out of Scope (Do NOT build in this iteration)
- Multi-tag boolean logic (`AND` / `OR` combinations)
- AI auto-tagging or scraping remote page contents
- Public/shared bookmark collections
- Full-text PostgreSQL `tsvector` ranking (evaluate only when users exceed 5,000 bookmarks)

## 5. Acceptance Criteria
- [x] Typing `"postgres"` filters visible bookmarks within <300ms locally.
- [x] Reloading `/dashboard?tag=sql&q=index` preserves both active filters.
- [x] Searching `"100%"` returns only bookmarks literally containing `"100%"`.
- [x] `npm run lint`, `npm test`, and `npm run build` all pass with zero warnings.
