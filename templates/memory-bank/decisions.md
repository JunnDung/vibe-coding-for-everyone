# Architecture Decision Records (ADR)

> Log important decisions here so AI agents never accidentally undo them or re-debate settled choices.

## ADR-001: Project Foundation
- **Date:** `YYYY-MM-DD`
- **Decision:** `[e.g., Use Next.js App Router + Supabase + Vercel]`
- **Context / Why:** `[Fast iteration, built-in Postgres + Auth, zero-config preview deploys]`
- **Trade-offs / Consequences:** `[Tight coupling to serverless runtime; keep business logic portable in src/services/]`
