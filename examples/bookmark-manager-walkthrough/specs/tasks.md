# Atomic Task Breakdown: Tag Filtering & Quick Search

> Each task below corresponds to one small, tested, independently revertible Git commit.

## Phase 1: Pure Validation & Helpers
- [x] **T1:** Create `src/lib/bookmark-filter.ts` (Zod query schema + `escapeLikePattern`) and `tests/bookmark-filter.test.ts`
  - *Verify:* `npm test -- bookmark-filter` passes (happy path, >100 chars, `"100%"` escaping)
  - *Commit:* `feat(bookmarks): add validated query parser and filter helper`

## Phase 2: Authenticated API Route
- [x] **T2:** Update `GET /api/bookmarks` to enforce server session auth, apply validated `q`/`tag` filters, and add `tests/api-bookmarks.test.ts`
  - *Verify:* 401 unauthenticated, 400 invalid tag, 200 user-scoped filtered results
  - *Commit:* `feat(api): support authenticated search and tag filtering on bookmarks`

## Phase 3: UI & URL Sync
- [x] **T3:** Build `BookmarkFilterBar.tsx` with 250ms debounce, `AbortController`, tag pills, and empty/error states in `dashboard/page.tsx`
  - *Verify:* Manual test on desktop & 390px mobile; URL params persist on reload
  - *Commit:* `feat(ui): add debounced search bar and URL-synced tag filters`

## Phase 4: Hardening & Ship
- [x] **T4:** Run `pre-ship-security-audit`, `npm run lint && npm test && npm run build`, and update `memory-bank/progress.md`
  - *Verify:* Zero lint/build errors, zero critical `npm audit` advisories, preview deployment verified
  - *Commit:* `docs(memory): record completion of tag filtering and search feature`
