# 06 — Plain-Language AI Coding Glossary

New to AI-assisted engineering? Here is every key term used across this repository explained in plain language with a real-world mental model.

---

## Core Concepts

### Vibe Coding
Building software by describing what you want in natural language while an AI coding agent writes and edits the code. Great for fast prototyping; needs structure (Context Engineering + SDD) to scale to production.

### Vibe Hangover
What happens when an unstructured vibe-coded project grows past ~1,500–3,000 lines: the AI forgets earlier decisions, introduces conflicting patterns, and fixing one bug breaks two unrelated features.

### Context Engineering
The discipline of designing, organizing, and keeping **lean, version-controlled files** (`AGENTS.md`, `specs/`, `memory-bank/`, `SKILL.md`) so any AI agent has the exact right context at the exact right time—instead of relying on messy chat history.

### Spec-Driven Development (SDD)
Writing a short, verifiable specification (`feature-spec.md` → `plan.md` → `tasks.md`) **before** letting the AI generate code. Moves ambiguity out of the code-generation step so the agent stays on rails.

### EARS Format (*Easy Approach to Requirements Syntax*)
A simple sentence pattern for writing crystal-clear requirements with zero guesswork:
- `WHEN <event>, THE SYSTEM SHALL <behavior>.`
- `IF <error/edge case>, THEN THE SYSTEM SHALL <safe fallback>.`

---

## Context & Memory

### Context Window
The AI model's short-term working memory—the maximum amount of text (conversation + files read + tool outputs) it can hold at once.

### Context Rot
Performance degradation that happens as a chat session grows very long and cluttered with old errors, dead attempts, and unrelated files. **Fix:** sync `memory-bank/progress.md`, then run `/compact` or `/clear`.

### `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` / `.cursor/rules/*.mdc`
Project instruction files placed in your repository so coding agents automatically learn your build commands, folder structure, and rules at startup. Keep root files under ~150 lines so they don't bloat every session.

### Memory Bank (`memory-bank/`)
A small folder of 6 Markdown files storing persistent project state (PRD, tech stack, architecture, progress log, and ADRs). Lets any agent resume seamlessly after a context reset.

### ADR (*Architecture Decision Record*)
A 5-line note in `memory-bank/decisions.md` recording *what* technical choice you made and *why* (e.g., "Why we chose Supabase over Firebase"). Stops AI agents from accidentally undoing settled choices later.

---

## Agent Capabilities & Standards

### Agent Skill (`SKILL.md`)
A reusable folder containing a `SKILL.md` file with YAML metadata (`name`, `description`) and step-by-step workflow instructions. Agents use **progressive disclosure**: they only read the short description at startup and load the full instructions only when relevant.

### MCP (*Model Context Protocol*)
An open standard ("USB-C for AI") that lets coding agents talk to external tools—such as live library docs (**Context7**), **GitHub**, databases (**Supabase / Postgres**), and real browsers (**Playwright**).

### Hooks
Scripts or checks that run automatically on events:
- **Git hooks** (e.g., pre-commit): auto-format, lint, and scan for leaked secrets before a commit lands.
- **Agent hooks** (e.g., Claude Code hooks): auto-run tests after edits or block dangerous shell commands.

### Subagent
A separate child AI agent spawned with its own clean context window to handle an isolated task (like searching 40 files, running a security review, or writing tests) and return only a concise summary.

### Git Worktree
A built-in Git feature (`git worktree add`) that checks out a second branch into a separate folder on disk. Lets you run two AI agents on two different features in parallel without file conflicts.

---

## Engineering & Security Terms

### Atomic Task / Atomic Commit
A small, self-contained unit of work (typically 1–3 files) that can be tested and committed independently. Makes rolling back effortless if an AI edit goes wrong.

### Regression Test
An automated test written specifically to reproduce a bug you just fixed, ensuring the exact same bug can never silently come back later.

### IDOR (*Insecure Direct Object Reference*)
A common security bug in AI-generated APIs where User A can view or delete User B's data simply by changing an ID in the URL (e.g., `/api/notes/124`) because the server forgot to check ownership (`WHERE id = $1 AND user_id = $2`).

### Prompt Injection (OWASP LLM01)
An attack where untrusted user input or web content tricks an AI model into ignoring its system instructions (for example, leaking secrets or calling unauthorized tools).

### Excessive Agency (OWASP LLM06)
Giving an AI agent more permissions than it needs (like production database delete access or auto-billing without human confirmation). Always apply **least privilege**.

---

← [05 — Ecosystem & Troubleshooting](./05-ecosystem-resources.md) | [Start Here: Learning Paths →](./00-start-here-learning-path.md)
