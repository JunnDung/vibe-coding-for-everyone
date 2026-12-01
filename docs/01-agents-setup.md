# 01 — AI Coding Agents & Environment Setup

The AI coding market has moved well beyond single-line autocomplete. Today's workflow centers on **autonomous coding agents** that can read your repository, edit multiple files, run tests, inspect logs, and open pull requests.

> **Good news:** `AGENTS.md`, `SKILL.md`, and **MCP (Model Context Protocol)** are portable across almost every major tool below. Configure your project once, switch agents freely.

---

## Agent Comparison Matrix

| Agent | Interface | Best Known For | Context File | Free / Budget Option |
| --- | --- | --- | --- | --- |
| **[Cursor](https://cursor.com/)** | AI-native IDE (VS Code fork) | Best visual UX, multi-model freedom, inline diffs, Plan/Agent modes | `AGENTS.md`, `.cursor/rules/*.mdc` | Free Hobby tier |
| **[Claude Code](https://code.claude.com/docs/en/quickstart)** | Terminal CLI + IDE extension | Deep multi-file reasoning, complex refactoring, subagents, hooks, MCP | `CLAUDE.md`, `AGENTS.md` | Claude Pro / API billing |
| **[Codex CLI](https://github.com/openai/codex)** | Terminal CLI + Cloud / App | Fast sandboxed execution, GitHub-native workflows, OpenAI ecosystem | `AGENTS.md` | Included with ChatGPT Plus / API |
| **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** | Open-source Terminal CLI | Generous free personal quota, massive context window, MCP support | `GEMINI.md`, `AGENTS.md` | Generous free tier via Google account |
| **[OpenCode](https://opencode.ai/)** | Open-source Terminal CLI / TUI | Multi-model BYOK, open-weights & local models, zero vendor lock-in | `AGENTS.md` | Free OSS (bring your own key / local) |

*Also great in specific setups:* **GitHub Copilot** (enterprise GitHub orgs), **Windsurf** (IDE alternative), **Cline / Roo Code** (open-source VS Code agent extensions).

---

## Which Setup Should You Pick?

- **Total beginner / prefer visual UI:** Start with **Cursor** (Hobby free tier) + `.cursor/rules/project-core.mdc`.
- **$0 budget / terminal-friendly:** Start with **Gemini CLI** (generous free tier) or **OpenCode** with free/local models.
- **Serious production codebase & heavy refactors:** Pair **Cursor** (for browsing & quick visual edits) with **Claude Code** or **Codex CLI** (in the integrated terminal for autonomous tasks).
- **Privacy / full model control:** Use **OpenCode** with custom API routing or local models.

---

## Prerequisites (5 Minutes)

### 1. Git & GitHub
```bash
# Verify Git (Windows: git-scm.com | macOS: brew install git | Linux: sudo apt install git)
git --version
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### 2. Node.js LTS (v20 or v22+)
```bash
# Download from https://nodejs.org/
node --version
npm --version
```

---

## Quick Install Commands

### Cursor (AI-Native IDE)
1. Download from [cursor.com](https://cursor.com/).
2. Open your project folder and keep our starter rule in `.cursor/rules/project-core.mdc` (modern replacement for legacy `.cursorrules`).
3. Learn the 3 modes:
   - **Tab** — inline multi-line autocomplete
   - **Inline Edit (`Cmd/Ctrl + K`)** — surgical edits inside the current file
   - **Agent / Plan Mode (`Cmd/Ctrl + I`)** — plan first, then execute multi-file changes

### Claude Code
```bash
npm install -g @anthropic-ai/claude-code
claude --version
claude
```
Essential slash commands inside Claude Code:
- `/init` — inspect repo and generate/update `CLAUDE.md`
- `/compact` — summarize & compress context while preserving key state
- `/clear` — reset context cleanly between unrelated tasks
- `/rewind` — roll back an undesired iteration
- `/agents` — manage subagents and parallel background tasks

### OpenAI Codex CLI
```bash
npm install -g @openai/codex@latest
codex --version
codex
```
Useful commands:
- `codex` — interactive sandboxed session
- `codex "implement task T1 from specs/tasks.md"` — single-shot task
- `codex resume --last` — pick up your previous session

### Google Gemini CLI
```bash
npm install -g @google/gemini-cli
# Or run without global install:
npx @google/gemini-cli
```
Log in with your personal Google account for the built-in free quota, or supply `GEMINI_API_KEY`.

### OpenCode (Open-Source Multi-Model CLI)
```bash
npm install -g opencode-ai
opencode
```
Configure any provider (Anthropic, OpenAI, Google, OpenRouter, Ollama, etc.) with zero vendor lock-in.

---

## Recommended Starter Tech Stacks

Pick the **simplest** stack that matches your project — AI agents write significantly cleaner code on mainstream, strongly typed stacks:

| Use Case | Recommended Stack | Why Agents Excel Here |
| --- | --- | --- |
| **MVP / SaaS Web App** | Next.js (App Router) + TypeScript + Tailwind + Supabase + Vercel | Huge training corpus, strong types catch AI mistakes early, zero-config deploy |
| **Lightweight SPA / Tool** | Vite + React + TypeScript + Tailwind | Instant dev server, minimal framework magic |
| **Full-Stack AI App** | Next.js + Vercel AI SDK + Supabase/Postgres | Streaming, tool calling, and structured outputs out of the box |
| **Content / Docs / Landing** | Astro + Tailwind + Cloudflare Pages / Vercel | Fast static output, simple component model |
| **Python / AI Backend** | FastAPI + Pydantic + Postgres (Neon/Supabase) + Railway | Type-checked schemas, clean async APIs |
| **Edge / High-Bandwidth** | Cloudflare Workers + D1 + R2 | Generous bandwidth and global edge latency |

---

## Budget & Model-Selection Playbook

You do **not** need the most expensive reasoning model for every edit. Match model tier to task difficulty:

| Budget Tier | Recommended Combo | Best Usage Pattern |
| --- | --- | --- |
| **$0 / month (Free)** | **Cursor Hobby** + **Gemini CLI** (Google account free quota) | Use Cursor Tab/inline edits for small tweaks, Gemini CLI for reading big folders and multi-file edits |
| **$20 / month (Solo Builder)** | **Cursor Pro** *or* **Claude Pro (Claude Code)** *or* **ChatGPT Plus (Codex CLI)** | Use a fast/balanced model for UI & boilerplate; switch to the top reasoning model for architecture, specs, and gnarly bugs |
| **Power / Team Setup** | **Cursor** (editor & visual diffs) + **Claude Code / Codex CLI** (terminal agent) + **OpenCode** (BYOK fallback) | Run autonomous multi-file tasks and tests in terminal while reviewing diffs visually in Cursor |

### OS-Specific Setup Tips (Avoid Day-1 Friction)
- **Windows:** Prefer **PowerShell 7** or **WSL2 (Ubuntu)** for CLI agents. If `npm install -g` fails or commands aren't found, restart your terminal completely so `PATH` reloads, or run tools via `npx <package>`.
- **macOS:** Install Homebrew (`brew.sh`) first so `brew install git node` stays clean and easy to upgrade.
- **Linux:** Use `nvm` or `fnm` to manage Node.js LTS cleanly without needing `sudo npm install -g`.

### Verify Your Environment in 10 Seconds
```bash
git --version && node --version && npm --version
# Inside any project folder, run our built-in health check:
npx github:JunnDung/vibe-coding-for-everyone doctor
```

---

← [00 — Learning Paths](./00-start-here-learning-path.md) | Next: [02 — Context Engineering & Spec-Driven Development →](./02-context-engineering-and-sdd.md)
