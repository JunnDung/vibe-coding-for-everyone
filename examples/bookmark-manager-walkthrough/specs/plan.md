# Technical Plan: Tag Filtering & Quick Search

> Derived from `specs/feature-spec.md`. Reviewed and approved prior to implementation.

## 1. Architecture Overview
`SearchBar + TagFilterBar (Client)` → updates URL params (`?q=&tag=`) → fetches `GET /api/bookmarks` → `parseBookmarkQuery (Zod)` → `escapeLikePattern` → Supabase parameterized query filtered by `session.user.id` → JSON response.

## 2. Files to Create or Modify

| Action | File Path | Responsibility |
| --- | --- | --- |
| Create | `src/lib/bookmark-filter.ts` | Zod schema for `q` & `tag` + pure `escapeLikePattern()` helper |
| Modify | `src/app/api/bookmarks/route.ts` | Validate query params, require server session, apply safe `ilike` + tag filter |
| Create | `src/components/BookmarkFilterBar.tsx` | Debounced search input, tag pills, active filter reset button |
| Modify | `src/app/dashboard/page.tsx` | Wire filter bar to URL search params + loading/empty/error UI states |
| Create | `tests/bookmark-filter.test.ts` | Unit tests for valid params, >100 char rejection, wildcard escaping (`%`, `_`, `\`) |
| Create | `tests/api-bookmarks.test.ts` | Route tests verifying HTTP 401 when logged out, HTTP 400 on bad params, and user scoping |

## 3. API Contract
- **Endpoint:** `GET /api/bookmarks`
- **Query Params:**
  - `q` (optional string, trimmed, max 100 chars)
  - `tag` (optional lowercase slug `/^[a-z0-9-]{1,32}$/`)
- **Responses:**
  - `200 OK`: `{ items: Bookmark[], total: number }`
  - `400 Bad Request`: `{ error: "Invalid query parameters", details: [...] }`
  - `401 Unauthorized`: `{ error: "Authentication required" }`

## 4. Security & Edge Cases
- **Auth / IDOR:** Always call `supabase.auth.getUser()` server-side and enforce `.eq('user_id', user.id)` plus Postgres Row Level Security (RLS).
- **SQL Injection / Wildcard Abuse:** Never build raw SQL strings; use Supabase query builder + `escapeLikePattern()` so `%` and `_` cannot trigger full-table scans.
- **Empty / Rapid Typing:** Abort stale `fetch` requests with `AbortController` so older slow responses never overwrite newer search results.

## 5. Verification Strategy
- Automated: `npm test` (Vitest) + `npm run lint` + `npm run build`
- Manual smoke test: test empty input, `"100%"`, invalid `?tag=$$$`, browser Back/Forward, and 390px mobile layout.
