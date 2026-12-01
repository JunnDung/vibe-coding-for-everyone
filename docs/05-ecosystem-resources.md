# 05 — Curated Ecosystem, Tools & Troubleshooting

A focused, high-signal list of official documentation, open-source ecosystems, and quick fixes for common roadblocks.

---

## Official AI Coding Agent Docs

| Tool | Official Links |
| --- | --- |
| **Claude Code** | [Quickstart](https://code.claude.com/docs/en/quickstart) · [npm package](https://www.npmjs.com/package/@anthropic-ai/claude-code) |
| **OpenAI Codex CLI** | [GitHub](https://github.com/openai/codex) · [Docs](https://openai.github.io/codex/) |
| **Cursor** | [Website](https://cursor.com/) · [Docs](https://docs.cursor.com/) |
| **Gemini CLI** | [GitHub](https://github.com/google-gemini/gemini-cli) |
| **OpenCode** | [Website](https://opencode.ai/) · [GitHub](https://github.com/anomalyco/opencode) |
| **Model Context Protocol (MCP)** | [Spec & Docs](https://modelcontextprotocol.io/) · [Reference Servers](https://github.com/modelcontextprotocol/servers) |

---

## High-Signal Open-Source Repositories

| Repository | Why It's Worth Bookmarking |
| --- | --- |
| [anthropics/skills](https://github.com/anthropics/skills) | Official Anthropic reference Agent Skills (`SKILL.md`) |
| [github/spec-kit](https://github.com/github/spec-kit) | GitHub's open-source toolkit for Spec-Driven Development |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | Curated catalog of Claude Code workflows, commands, hooks, and plugins |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | Large cross-agent catalog of community `SKILL.md` skills |
| [github/github-mcp-server](https://github.com/github/github-mcp-server) | Official GitHub MCP server for PRs, issues, actions, and code search |
| [upstash/context7](https://github.com/upstash/context7) | Up-to-date documentation MCP server for coding agents |
| [microsoft/playwright-mcp](https://github.com/microsoft/playwright-mcp) | Browser automation & live UI verification for AI agents |
| [OWASP Top 10 for LLM Applications](https://genai.owasp.org/) | Security standards for LLM & Agentic AI apps |

---

## Productivity Companion Tools

| Tool | Use Case | Link |
| --- | --- | --- |
| **Context7** | Inject fresh library docs into any MCP-compatible agent | [github.com/upstash/context7](https://github.com/upstash/context7) |
| **Repomix** | Pack a repository into a clean AI-friendly file for architecture reviews | [repomix.com](https://repomix.com/) |
| **gitleaks / secretlint** | Catch leaked API keys before they ever reach GitHub | [github.com/gitleaks/gitleaks](https://github.com/gitleaks/gitleaks) |
| **Superwhisper / Wispr Flow** | Voice-to-prompt brainstorming without typing | [superwhisper.com](https://superwhisper.com/) |
| **roadmap.sh — Vibe Coding** | Visual learning roadmap for AI-assisted development | [roadmap.sh/vibe-coding](https://roadmap.sh/vibe-coding/best-tools) |

---

## Troubleshooting Common Issues

### 1. `command not found` after `npm install -g ...`
- Ensure Node.js LTS is installed and restart your terminal completely.
- Verify your global npm bin folder (`npm prefix -g`) is included in your system `PATH`.
- Quick workaround: run via `npx <package>` instead of installing globally.

### 2. App works locally, fails on Vercel / production
1. Run `npm run build` locally — TypeScript or ESLint errors often hide in `npm run dev` and only surface during production builds.
2. Inspect the hosting **Build Logs** and **Runtime Logs**.
3. Confirm every required env var in `.env.local` has been added to your hosting dashboard.

### 3. AI keeps hallucinating outdated library APIs
- Connect the **Context7 MCP server** so the agent fetches current docs on demand.
- Pin exact versions in `memory-bank/tech-stack.md` and tell the agent to check `package.json` first.

### 4. AI enters a "fix one bug, create two more" loop
- **Stop immediately.** Don't keep arguing in the same bloated thread.
- Revert broken changes (`git checkout -- .` or `/rewind`), run `/clear`, and restart with [`prompts/04-debug-and-refactor.md`](../prompts/04-debug-and-refactor.md) (Prompt 4A: *explain root cause before editing*).

### 5. Git push rejected (`non-fast-forward` or `unrelated histories`)
```bash
# Sync remote changes cleanly before pushing
git pull --rebase origin main
git push
```

---

## "When You're Stuck" Diagnostic Flowchart

```text
Something broke?
  │
  ├─► Build / TypeScript error?
  │     └─► Run `npm run lint && npm run build`, copy the FIRST error only (ignore cascade errors)
  │
  ├─► Runtime error in browser?
  │     └─► Open DevTools (F12) → Console + Network tab → copy exact HTTP status + stack trace
  │
  ├─► Works locally, fails in production?
  │     └─► Check hosting Build Logs → compare `.env.local` keys vs. hosting Dashboard env vars
  │
  └─► AI failed 2 attempts in a row on the same bug?
        └─► STOP. Run `git checkout -- .` → `/clear` → restart with `skills/safe-debug/SKILL.md`
```

## Weekly 10-Minute Repo Hygiene Routine
- Run `npx github:JunnDung/vibe-coding-for-everyone doctor` to verify `AGENTS.md` stays lean (<200 lines), `.gitignore` covers `.env`, and no secrets slipped into `.mcp.json`.
- Prune stale entries from `memory-bank/progress.md` so only current phase + recent milestones remain.
- Run `npm audit` and delete unused prototype files or dead branches.

---

← [04 — Security & Deployment](./04-security-and-deploy.md) | Next: [06 — Plain-Language Glossary →](./06-glossary.md)
