# AGENTS.md — DevMark Project Constitution

## 1. Project Overview
- **Name:** DevMark (Developer Bookmark Manager)
- **Goal:** Save, tag, and instantly search technical links without browser bookmark clutter.
- **Stack:** Next.js 15 (App Router), TypeScript (strict), Tailwind CSS, Supabase (Postgres + Auth), Vitest, Vercel.

## 2. Essential Commands
```bash
npm run dev          # Local dev server on http://localhost:3000
npm test             # Run Vitest unit & API handler tests
npm run lint         # ESLint + TypeScript typecheck (`tsc --noEmit`)
npm run build        # Verify production Next.js build
```

## 3. Repository Map
- `src/app/` — App Router pages and Route Handlers (`/api/bookmarks`)
- `src/components/` — Presentational React components (no direct DB imports)
- `src/lib/` — Pure helpers, Zod schemas, and server-only Supabase client
- `tests/` — Unit and route tests matching `src/` structure
- `specs/` — Active feature specs, plans, and task checklists
- `memory-bank/` — Persistent session log (`progress.md`) and ADRs (`decisions.md`)

## 4. Non-Negotiable Engineering Rules
1. **Plan before editing:** Read `specs/` and `memory-bank/progress.md` first. Never start multi-file edits without an approved plan.
2. **Server-side ownership (No IDOR):** Every bookmark read/write/delete MUST derive `user.id` from the verified Supabase server session—never accept `userId` from request body or query params.
3. **Validate all input:** Parse every query param and JSON payload with Zod before touching the database.
4. **Atomic verified commits:** Implement one task from `specs/tasks.md`, add 1 happy-path + 1 edge-case test, and verify `npm run lint && npm test`.
5. **Zero secrets in code:** Only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` may be exposed to the browser; `SUPABASE_SERVICE_ROLE_KEY` is strictly forbidden in client files.

## 5. Session Discipline
- **Start:** Read `memory-bank/progress.md` and run `git status`.
- **End:** Update `memory-bank/progress.md` with completed work, blockers, and the next task.
