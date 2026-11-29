# AGENTS.md — Project Constitution

> Universal instructions for AI coding agents (Claude Code, Codex CLI, Cursor, Gemini CLI, OpenCode, Copilot).
> Keep this file concise (<150 lines) so agents spend tokens on your code, not boilerplate.

## 1. Project Overview
- **Name:** `[Project Name]`
- **Goal:** `[One-sentence summary of what this product does and for whom]`
- **Stack:** `[e.g., Next.js App Router, TypeScript, Tailwind CSS, Supabase, Vercel]`

## 2. Essential Commands
```bash
npm run dev          # Start local dev server
npm run test         # Run test suite
npm run lint         # Run linter / typecheck
npm run build        # Verify production build
```

## 3. Repository Map
- `src/` — Application source code
- `specs/` — Feature specifications, technical plans, and atomic task lists (SDD)
- `memory-bank/` — Persistent project context (`progress.md`, `architecture.md`, `decisions.md`)
- `.agents/skills/` or `.claude/skills/` — Reusable on-demand agent skills (`SKILL.md`)

## 4. Engineering Standards (Non-Negotiable)
1. **Plan before editing:** For any non-trivial change, read `specs/` or `memory-bank/` first, outline your approach, and list affected files before writing code.
2. **Small, atomic diffs:** Implement one task at a time. Do not add unrequested features, abstractions, or refactors outside the current scope.
3. **Verify every change:** Run tests, typecheck, and build after edits. Never claim a change works without running verification.
4. **Security by default:**
   - Never hardcode secrets, tokens, or API keys; always use environment variables.
   - Validate and sanitize all untrusted inputs on the server side.
   - Never commit `.env*` files.
5. **Preserve clarity:** Prefer explicit, readable code over clever one-liners. Keep functions focused and typed.

## 5. Git & Commit Conventions
- Use **Conventional Commits**: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`.
- Commit after every working milestone. Never bundle unrelated changes in one commit.

## 6. Session Workflow
- **Start of session:** Read `memory-bank/progress.md` and the active file in `specs/`.
- **End of session:** Update `memory-bank/progress.md` with what shipped, blockers, and the exact next task.
