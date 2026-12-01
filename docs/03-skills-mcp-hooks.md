# 03 — Portable Skills (`SKILL.md`), MCP Servers, Hooks & Subagents

Don't try to adopt every advanced feature on Day 1. Layer them in gradually:

```text
Week 1:  AGENTS.md + Specs + Memory Bank + Git commits
Week 2:  Portable SKILL.md skills (spec, debug, security)
Week 3:  2–3 high-value MCP servers (Context7, GitHub, Playwright/Supabase)
Week 4+: Hooks (pre-commit / agent hooks) & Subagents for parallel work
```

---

## 1. Portable Agent Skills (`SKILL.md`)

**Agent Skills** are lightweight folders containing a `SKILL.md` file (with YAML frontmatter `name` and `description`) plus optional scripts or references.

Why developers love `SKILL.md`:
- **Progressive loading:** Agents only read the short `name` + `description` at startup and load the full instructions only when a task matches — keeping your context window clean.
- **Cross-agent portability:** The same `SKILL.md` works in Claude Code (`.claude/skills/`), Codex CLI, Cursor, Gemini CLI, and OpenCode (`.agents/skills/`).

### Built-In Skills Included in This Repo
| Skill | File | When to Trigger |
| --- | --- | --- |
| `spec-driven-feature` | [`skills/spec-driven-feature/SKILL.md`](../skills/spec-driven-feature/SKILL.md) | Planning and building any multi-file feature cleanly |
| `test-first-tdd` | [`skills/test-first-tdd/SKILL.md`](../skills/test-first-tdd/SKILL.md) | Writing real failing tests first (Red → Green → Refactor) |
| `safe-debug` | [`skills/safe-debug/SKILL.md`](../skills/safe-debug/SKILL.md) | Investigating bugs or test failures without blind guessing |
| `pr-review` | [`skills/pr-review/SKILL.md`](../skills/pr-review/SKILL.md) | Skeptical staff-engineer diff review before merging a PR |
| `pre-ship-security-audit` | [`skills/pre-ship-security-audit/SKILL.md`](../skills/pre-ship-security-audit/SKILL.md) | Auditing secrets, auth, XSS/SQLi, and OWASP LLM risks before deploy |
| `memory-bank-sync` | [`skills/memory-bank-sync/SKILL.md`](../skills/memory-bank-sync/SKILL.md) | Resuming after `/clear` or saving session progress |

### Write Your Own `SKILL.md` in 5 Minutes
Create a folder `.agents/skills/<your-skill-name>/SKILL.md` (and copy/symlink into `.claude/skills/` if using Claude Code):

```markdown
---
name: db-migration-safety
description: Review or write SQL schema migrations with zero-downtime checks, rollback notes, and RLS verification. Use whenever creating or editing files in supabase/migrations/ or prisma/migrations/.
---

# Safe Database Migration Checklist
1. Inspect existing tables and indexes before altering columns.
2. Prefer additive changes (add nullable column -> backfill -> enforce NOT NULL) over destructive drops.
3. Verify Row Level Security (RLS) policies cover SELECT, INSERT, UPDATE, and DELETE.
4. Provide an explicit rollback SQL snippet and verify locally with `npm run db:reset`.
```

**Why the `description` field matters most:** Agents only load the YAML `name` and `description` at startup. Include **exact trigger phrases and file paths** in `description` so the agent knows *when* to load the full skill automatically.

---

## Decision Matrix: Rule vs. Skill vs. MCP vs. Hook vs. Subagent

| If You Want To... | Use This | Why |
| --- | --- | --- |
| Apply short rules to **every** chat session (build commands, stack, style) | **`AGENTS.md` / `.cursor/rules/*.mdc`** | Always loaded — keep under 150 lines |
| Teach a detailed **repeatable workflow** (TDD, PR review, migrations) | **Portable `SKILL.md`** | Loaded on-demand only when needed (saves tokens) |
| Give the agent access to **live external data/tools** (docs, DB, browser, GitHub) | **MCP Server** | Connects live APIs without manual copy-pasting |
| Enforce **deterministic checks** that AI can never accidentally skip | **Git / Agent Hooks** | Runs real scripts (`eslint`, `secretlint`, `npm test`) automatically |
| Run noisy codebase research or parallel tasks without polluting main chat | **Subagent / Worktree** | Isolated context window returns only a crisp summary |

---

## 2. Essential MCP Servers (Model Context Protocol)

**MCP** is the open standard ("USB-C for AI agents") that connects your coding agent to live documentation, GitHub, databases, browsers, and cloud APIs.

> **Modern evolution — Skills over MCP:** Many MCP servers now also expose built-in workflow skills alongside their tools, plus interactive confirmation prompts (elicitation) and background tasks.

### Top 6 High-Signal MCP Servers for Coders

| # | Server | Package / Repo | What It Unlocks |
| --- | --- | --- | --- |
| 1 | **Context7** | `@upstash/context7-mcp` | Pulls **up-to-date, version-accurate library docs** directly into agent context (eliminates outdated API hallucinations) |
| 2 | **GitHub MCP** | [`github/github-mcp-server`](https://github.com/github/github-mcp-server) / `@modelcontextprotocol/server-github` | Read/create PRs, inspect CI failures, manage issues, search repos |
| 3 | **Playwright MCP** | `@playwright/mcp` | Lets agents open your live app in a real browser, click flows, read console errors, and verify UI visually |
| 4 | **Supabase MCP** | `@supabase/mcp-server-supabase` | Inspect schemas, run read-only queries, manage migrations & Edge Functions |
| 5 | **PostgreSQL MCP** | `@modelcontextprotocol/server-postgres` | Inspect local or staging Postgres schemas safely |
| 6 | **Filesystem MCP** | `@modelcontextprotocol/server-filesystem` | Scoped file access for desktop/IDE clients that need explicit directory mounts |

### Quick Setup Example (Claude Code)
```bash
# 1. Context7 — always-fresh library documentation (no API key required to start)
claude mcp add context7 -- npx -y @upstash/context7-mcp@latest

# 2. Playwright — browser testing & console inspection
claude mcp add playwright -- npx -y @playwright/mcp@latest

# 3. Verify configured servers
claude mcp list
```

For Cursor / VS Code / project-level sharing, see our ready-to-use [`templates/mcp/mcp.json`](../templates/mcp/mcp.json).

### MCP Security Rules
- Only install MCP servers from official vendors or reputable open-source maintainers.
- Use **read-only / least-privilege tokens** (never give an agent production admin tokens by default).
- Never commit real tokens into `.mcp.json` — reference environment variables like `${GITHUB_PERSONAL_ACCESS_TOKEN}`.
- Keep human-in-the-loop approval enabled for destructive actions (DB writes, deployments, deleting resources).

---

## 3. Hooks & Quality Gates

Hooks turn best practices into **automatic guardrails** so neither you nor your AI agent can ship broken code:

- **Git Hooks (Husky + lint-staged):** Automatically run formatter, linter, typecheck, and secret scanning (`secretlint` / `gitleaks`) on every `git commit`.
- **Agent Lifecycle Hooks (e.g., Claude Code hooks):** Automatically run tests after edits, block dangerous shell commands, or format modified files after every tool call.

---

## 4. Subagents & Parallel Worktrees

When working on larger codebases:
- **Subagents** isolate noisy research (searching dozens of files, reading logs, running security audits) into a separate context window and return only a clean summary to your main session.
- **Git Worktrees** let you run multiple agent tasks in parallel on separate branches without stepping on each other's files:
  ```bash
  git worktree add ../my-app-auth feat/auth
  ```

---

← [02 — Context Engineering & SDD](./02-context-engineering-and-sdd.md) | Next: [04 — Security Checklist & Deployment →](./04-security-and-deploy.md)
