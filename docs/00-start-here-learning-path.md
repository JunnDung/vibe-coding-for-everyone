# 00 — Start Here: Guided Learning Paths

Welcome to **Vibe Coding for Everyone**. Whether you have never written a line of code before or you ship production systems every day, pick the track that matches where you are right now so you never feel overwhelmed.

---

## Pick Your Track

| Track | Who It's For | Time Needed | Goal |
| --- | --- | --- | --- |
| **[Track A: 7-Day Beginner Roadmap](#track-a-7-day-beginner-roadmap)** | Non-coders, designers, PMs, students | ~45–60 min / day | Ship your first live, secure web app from scratch |
| **[Track B: 60-Minute Engineer Fast Track](#track-b-60-minute-engineer-fast-track)** | Developers who already know Git & code | 60 minutes | Upgrade from ad-hoc prompting to Context Engineering + SDD |
| **[Track C: Team & Production Rollout](#track-c-team--production-rollout)** | Tech leads & small product teams | Half day | Standardize `AGENTS.md`, skills, security gates, and CI across a team repo |

---

## Track A: 7-Day Beginner Roadmap

Follow one step per day. Do **not** skip ahead to advanced tools (Hooks, Subagents, 10 MCP servers) until Day 5.

### Day 1 — Environment & First Save Point (45 min)
- [ ] Read [01 — AI Coding Agents & Setup](./01-agents-setup.md) and install **Git**, **Node.js LTS**, and **one AI tool** (recommended: **Cursor** Hobby free tier, or **Gemini CLI** if you prefer terminal).
- [ ] Create a free [GitHub](https://github.com) account.
- [ ] Initialize an empty folder with Git (`git init`) and make your very first commit.
- **Checkpoint:** `git --version` and `node --version` both print version numbers in your terminal.

### Day 2 — Define a Tiny Project & Scaffold Workspace (45 min)
- [ ] Pick a small first app (e.g., *Personal Portfolio*, *Habit Tracker*, or follow our complete [Bookmark Manager Walkthrough](../examples/bookmark-manager-walkthrough/README.md)).
- [ ] Run the workspace scaffolder inside your project folder:
  ```bash
  npx github:JunnDung/vibe-coding-for-everyone init --yes
  ```
- [ ] Use Prompt 1A & 1B from [prompts/01-idea-to-prd.md](../prompts/01-idea-to-prd.md) to fill in `memory-bank/product-requirements.md`, `memory-bank/tech-stack.md`, and `AGENTS.md`.
- **Checkpoint:** Your project has a clear 1-page PRD with **at most 3–5 MVP features** and an explicit **Out of Scope** list.

### Day 3 — Learn Spec → Plan → Atomic Task (60 min)
- [ ] Read [02 — Context Engineering & Spec-Driven Development](./02-context-engineering-and-sdd.md).
- [ ] Study how a real feature spec looks in [examples/bookmark-manager-walkthrough/specs/feature-spec.md](../examples/bookmark-manager-walkthrough/specs/feature-spec.md).
- [ ] Write your first `specs/feature-spec.md` and ask your AI agent to generate `specs/plan.md` and `specs/tasks.md` **without writing code yet**.
- **Checkpoint:** You understand every file in `specs/plan.md` before a single line of app code is generated.

### Day 4 — Build Feature #1 One Atomic Task at a Time (60 min)
- [ ] Use Prompt 3A from [prompts/03-step-by-step-build.md](../prompts/03-step-by-step-build.md) to execute **Task T1 only**.
- [ ] Run your app locally, click through it, and commit (`git commit -m "feat: ..."`).
- [ ] Repeat for T2 and T3. If the AI breaks something, practice reverting with `git checkout -- .`.
- [ ] End your session by updating `memory-bank/progress.md` (Prompt 3C).
- **Checkpoint:** At least 3 small, working Git commits in `git log --oneline`.

### Day 5 — Debugging Without Panic & Context Reset (45 min)
- [ ] Read the **Safe Debug** workflow in [skills/safe-debug/SKILL.md](../skills/safe-debug/SKILL.md).
- [ ] Practice starting a fresh chat (`/clear` or new Composer tab) and using Prompt 3B (*Resume After Context Reset*) so the AI picks up from `memory-bank/progress.md`.
- [ ] Add at least 2 basic tests (1 happy path + 1 edge case).
- **Checkpoint:** You can wipe chat history completely and resume productively in under 30 seconds.

### Day 6 — Security Audit & Pre-Ship Check (45 min)
- [ ] Read [04 — 7 Pitfalls, Security & Deployment](./04-security-and-deploy.md).
- [ ] Run the built-in health checker inside your project:
  ```bash
  npx github:JunnDung/vibe-coding-for-everyone doctor
  ```
- [ ] Run Prompt 5A ([prompts/05-security-and-deploy.md](../prompts/05-security-and-deploy.md)) and fix any High/Critical issues.
- **Checkpoint:** `.env*` is ignored by Git, `npm run build` succeeds locally, and `npm audit` has zero critical issues.

### Day 7 — Deploy Live & Share (30 min)
- [ ] Push to GitHub and deploy to **Vercel** or **Cloudflare Pages** (see [04 — Deployment](./04-security-and-deploy.md#deployment-comparison)).
- [ ] Test your live URL on your phone (mobile viewport) and verify environment variables in production.
- **Checkpoint:** A real, live HTTPS URL you can share with friends or users!

---

## Track B: 60-Minute Engineer Fast Track

Already comfortable with Git, TypeScript/Python, and CI? Skip setup basics and upgrade your workflow in 1 hour:

1. **Minutes 0–10 — Scaffold & Audit:**
   Run `npx github:JunnDung/vibe-coding-for-everyone init --preset full --yes` in an active repo, then run `npx github:JunnDung/vibe-coding-for-everyone doctor`. Fill in the exact `dev / lint / test / build` commands in `AGENTS.md` (keep it under 150 lines).
2. **Minutes 10–25 — Connect High-Signal MCPs:**
   Read [03 — Skills, MCP, Hooks & Subagents](./03-skills-mcp-hooks.md) and enable **Context7** (fresh library docs) + **Playwright MCP** (live browser verification).
3. **Minutes 25–45 — Ship One Feature with SDD + TDD:**
   Trigger [`spec-driven-feature`](../skills/spec-driven-feature/SKILL.md) + [`test-first-tdd`](../skills/test-first-tdd/SKILL.md) on a real ticket. Enforce `EARS Spec → Plan → Atomic Task → Commit`.
4. **Minutes 45–60 — Automate Quality Gates:**
   Run [`pr-review`](../skills/pr-review/SKILL.md) and [`pre-ship-security-audit`](../skills/pre-ship-security-audit/SKILL.md) against `git diff main...HEAD`, and add a pre-commit hook (`secretlint` / `lint-staged`).

---

## Track C: Team & Production Rollout

For engineering teams adopting AI coding agents without sacrificing code quality:

1. **Single Source of Truth:** Commit one shared `AGENTS.md` at repo root and point tool-specific wrappers (`CLAUDE.md`, `GEMINI.md`, `.cursor/rules/project-core.mdc`) to it so Cursor, Claude Code, Codex, and Gemini users share identical standards.
2. **Standardize Specs in PRs:** Require a short `specs/<feature>.md` for multi-file features so reviewers inspect design intent before reviewing 500 lines of generated code.
3. **Version-Control Team Skills:** Store shared workflows in `.agents/skills/` (and sync `.claude/skills/` if using Claude Code) for onboarding, migrations, incident debugging, and security reviews.
4. **Enforce Deterministic Gates in CI:** Never rely on prompts alone for safety—enforce typecheck, tests, secret scanning, and dependency audits in GitHub Actions.

---

## Stuck on Jargon?

Keep the [06 — Plain-Language Glossary](./06-glossary.md) open in another tab whenever you encounter terms like *Context Rot*, *EARS*, *MCP*, *IDOR*, *ADR*, or *Worktree*.

---

← [Back to README](../README.md) | Next: [01 — AI Coding Agents & Setup →](./01-agents-setup.md)
