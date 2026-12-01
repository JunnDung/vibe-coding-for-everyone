# Architecture Decision Records (ADR) — DevMark

## ADR-001: Supabase + Postgres RLS for Auth & Storage
- **Date:** 2026-11-25
- **Decision:** Use Supabase Postgres with Row Level Security (RLS) enabled on every table plus explicit server-side `user_id` filters.
- **Why:** Defense in depth—even if a future API route forgets a `.eq('user_id', user.id)` clause, RLS blocks cross-user reads/writes at the database layer.
- **Trade-offs:** Requires keeping SQL migrations in `supabase/migrations/` reviewed on every schema change.

## ADR-002: Sync Search & Tag Filters in URL Query Params
- **Date:** 2026-11-30
- **Decision:** Store active search (`?q=`) and tag (`?tag=`) state in the URL rather than React `useState` alone.
- **Why:** Users can bookmark/share filtered views, refresh without losing state, and use browser Back/Forward naturally.
- **Trade-offs:** Input field keeps local state for smooth typing and debounces URL updates by 250ms.

## ADR-003: Defer Full-Text Search (`tsvector`) Until >5,000 Bookmarks/User
- **Date:** 2026-11-30
- **Decision:** Use escaped `ILIKE` on `title` and `url` for v1 instead of adding PostgreSQL full-text search indexes now.
- **Why:** Keeps schema and query logic simple and predictable while query latency stays <30ms for target MVP sizes.
- **Trade-offs:** Revisit with `pg_trgm` or `tsvector` if P95 latency exceeds 200ms in production telemetry.
