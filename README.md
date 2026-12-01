<div align="center">

<img src="./assets/banner.svg" alt="Vibe Coding for Everyone Banner" width="100%" />

<p>
  <strong>The open-source toolkit &amp; playbook for modern AI-assisted software engineering.</strong><br />
  Go from chaotic "prompt &amp; pray" to disciplined <strong>Context Engineering</strong> &amp; <strong>Spec-Driven Development (SDD)</strong> — works with every major AI coding agent.
</p>

<p>
  <a href="https://github.com/JunnDung/vibe-coding-for-everyone/actions/workflows/ci.yml">
    <img src="https://img.shields.io/github/actions/workflow/status/JunnDung/vibe-coding-for-everyone/ci.yml?style=flat-square&label=CI&labelColor=18181b&color=22c55e" alt="CI Status" />
  </a>
  <a href="https://github.com/JunnDung/vibe-coding-for-everyone/releases/latest">
    <img src="https://img.shields.io/github/v/release/JunnDung/vibe-coding-for-everyone?style=flat-square&label=Release&labelColor=18181b&color=f97316" alt="Latest Release" />
  </a>
  <a href="https://github.com/JunnDung/vibe-coding-for-everyone/stargazers">
    <img src="https://img.shields.io/github/stars/JunnDung/vibe-coding-for-everyone?style=flat-square&label=Stars&labelColor=18181b&color=fafafa" alt="GitHub Stars" />
  </a>
  <a href="https://junndung.github.io/vibe-coding-for-everyone/">
    <img src="https://img.shields.io/badge/Docs_Site-Live-f97316?style=flat-square&labelColor=18181b" alt="Live GitHub Pages Site" />
  </a>
  <a href="./bin/vibe-init.mjs">
    <img src="https://img.shields.io/badge/CLI-0_Dependencies-27272a?style=flat-square&labelColor=18181b" alt="Zero Dependencies CLI" />
  </a>
  <a href="./LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-27272a?style=flat-square&labelColor=18181b" alt="MIT License" />
  </a>
</p>

<p>
  <strong>🌐 Language:</strong>
  <strong>English</strong> · <a href="./Translations/README-vi.md">Tiếng Việt (Vietnamese)</a> ·
  <a href="https://junndung.github.io/vibe-coding-for-everyone/">🚀 Interactive Web Site</a>
</p>

<p>
  <a href="#-30-second-quick-start">Quick Start</a> ·
  <a href="#-whats-inside">What's Inside</a> ·
  <a href="#-the-modern-workflow">Workflow</a> ·
  <a href="#-pick-your-ai-agent">AI Agents</a> ·
  <a href="#-deep-dive-playbook">Playbook Docs</a> ·
  <a href="#-contributing">Contribute</a>
</p>

</div>

---

## Why This Repo?

Most "vibe coding" guides are either outdated walls of text or locked to a single tool. Meanwhile, real builders hit the **"Vibe Hangover"** around 2,000 lines of code: the AI forgets decisions, breaks working features, and leaks bugs into production.

**Vibe Coding for Everyone** gives both **beginners** and **experienced coders** a practical, zero-bloat kit you can drop into any repo in 30 seconds:

- **One-Command Scaffolder (Zero Dependencies):** Run `npx` to generate `AGENTS.md`, `CLAUDE.md`, Cursor `.mdc` rules, SDD `specs/`, `memory-bank/`, and portable `SKILL.md` skills.
- **Agent-Agnostic by Design:** Built on open standards (`AGENTS.md`, `SKILL.md`, **MCP**) that work across **Claude Code**, **Codex CLI**, **Cursor**, **Gemini CLI**, and **OpenCode**.
- **Built for Production, Not Just Demos:** Includes OWASP Web + LLM security audits, EARS specs, root-cause debugging protocols, and tested prompts.

---

## ⚡ 30-Second Quick Start

Run the zero-dependency CLI inside any new or existing project (existing files are **never** overwritten unless you pass `--force`):

```bash
# Interactive setup (choose starter, full, or minimal)
npx github:JunnDung/vibe-coding-for-everyone

# Non-interactive starter kit (AGENTS.md + CLAUDE.md + Cursor rules + Specs + Memory Bank + Skills)
npx github:JunnDung/vibe-coding-for-everyone init --yes

# Full kit (+ GEMINI.md + starter .mcp.json)
npx github:JunnDung/vibe-coding-for-everyone init --preset full --yes

# Preview changes safely without writing anything
npx github:JunnDung/vibe-coding-for-everyone init --dry-run

# Audit any project's AI-readiness, AGENTS.md bloat, .env safety, and MCP secrets
npx github:JunnDung/vibe-coding-for-everyone doctor
```

### What Gets Scaffolded

```text
your-project/
├── AGENTS.md                        # Universal constitution (<150 lines) for all AI agents
├── CLAUDE.md                        # Claude Code entry point (points to AGENTS.md)
├── .cursor/rules/project-core.mdc   # Always-on Cursor rule (modern .mdc format)
├── specs/                           # Spec-Driven Development (SDD) templates
│   ├── constitution.md              # Immutable engineering & security boundaries
│   ├── feature-spec.md              # EARS requirements + strict In/Out of Scope
│   ├── plan.md                      # Technical design, files, contracts, test strategy
│   └── tasks.md                     # Atomic, verifiable task checklist
├── memory-bank/                     # Persistent project memory across context resets
│   ├── product-requirements.md
│   ├── tech-stack.md
│   ├── implementation-plan.md
│   ├── progress.md                  # Updated at the end of each session
│   ├── architecture.md
│   └── decisions.md                 # Architecture Decision Records (ADRs)
└── .agents/skills/ & .claude/skills/
    ├── spec-driven-feature/SKILL.md # Specify -> Plan -> Atomic Build -> Verify
    ├── test-first-tdd/SKILL.md      # Red -> Green -> Refactor TDD for AI agents
    ├── safe-debug/SKILL.md          # Reproduce -> Root Cause -> Regression Test -> Fix
    ├── pr-review/SKILL.md           # Staff-level diff review before merging
    ├── pre-ship-security-audit/SKILL.md  # OWASP Web + LLM + Agentic AI audit
    └── memory-bank-sync/SKILL.md    # Instant context recovery & session handoff
```

> [!TIP]
> Prefer a visual command builder? Open the live interactive site at **[junndung.github.io/vibe-coding-for-everyone](https://junndung.github.io/vibe-coding-for-everyone/)** or run `npx github:JunnDung/vibe-coding-for-everyone list` locally.

<details>
<summary><strong>Sample output of <code>vibe-init doctor</code> (Workspace Health Check)</strong></summary>

```text
Vibe Coding Doctor — Workspace Health Check (./my-app)

  [PASS] AGENTS.md: Found (48 lines — lean & token-efficient)
  [PASS] Agent entry files: Detected: CLAUDE.md, .cursor/rules/
  [PASS] Spec-Driven Development (specs/): Found 4 spec markdown file(s)
  [PASS] Memory Bank: Found memory-bank/progress.md for session handoffs
  [PASS] Portable Skills (SKILL.md): Verified 12 valid SKILL.md file(s)
  [PASS] .gitignore (.env safety): Excludes .env files from Git
  [PASS] MCP secret scan: Checked 1 MCP config file(s) — zero hardcoded secrets

Summary: 7 passed, 0 warnings, 0 failed.
```

</details>

---

## 🧭 New Here? Follow a Guided Learning Path

Not sure where to begin? Pick your track in **[00 — Start Here: Guided Learning Paths](./docs/00-start-here-learning-path.md)**:

- **Total Beginner (7-Day Roadmap):** Step-by-step daily checkpoints from installing Git & Node to shipping a secure live HTTPS app.
- **Experienced Developer (60-Minute Fast Track):** Upgrade from ad-hoc prompting to `AGENTS.md`, Context7/Playwright MCP, SDD + TDD, and automated review gates.
- **Learn by Real Example:** Inspect our complete, filled-out **[DevMark Bookmark Manager Walkthrough](./examples/bookmark-manager-walkthrough/README.md)** — real `AGENTS.md`, EARS spec, technical plan, atomic tasks, ADRs, and exact prompts.

---

## 🔄 The Modern Workflow

Stop asking an AI to "build the whole app in one shot." Use the **Context-Engineered SDD Loop**:

```mermaid
flowchart LR
    A[💡 Idea / PRD] --> B[📝 Feature Spec<br/>EARS + Scope]
    B --> C[🗺️ Technical Plan<br/>Files & Contracts]
    C --> D[✅ Atomic Task<br/>1 Small Scope]
    D --> E[🤖 Agent Build<br/>+ Tests]
    E --> F{Tests & Build<br/>Pass?}
    F -- No --> G[🔍 Safe Debug<br/>Root Cause First]
    G --> E
    F -- Yes --> H[💾 Git Commit<br/>Save Point]
    H --> I{More Tasks?}
    I -- Yes --> D
    I -- No --> J[🛡️ Security Audit<br/>& Deploy]
```

---

## 📦 What's Inside

| Module | Path | What You Get |
| --- | --- | --- |
| **CLI (`init` + `doctor`)** | [`bin/vibe-init.mjs`](./bin/vibe-init.mjs) | Zero-dependency Node.js CLI with `minimal`/`starter`/`full` presets, `--agents`, `--mcp`, `--dry-run`, and workspace health `doctor` |
| **Ready Templates** | [`templates/`](./templates/) | `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/project-core.mdc`, `mcp.json`, `specs/`, `memory-bank/` |
| **Portable Skills** | [`skills/`](./skills/) | 6 production-ready `SKILL.md` skills compatible with Claude Code, Codex CLI, Cursor, Gemini CLI, OpenCode |
| **Worked Example** | [`examples/bookmark-manager-walkthrough/`](./examples/bookmark-manager-walkthrough/README.md) | Complete end-to-end filled-out project walkthrough with real specs, plans, tasks, prompts, and ADRs |
| **Prompt Library** | [`prompts/`](./prompts/) | 6 copy-paste prompt packs from Day-0 PRD to Security Audit & PR descriptions |
| **Deep-Dive Docs** | [`docs/`](./docs/) | 7 structured guides including Learning Paths, real vulnerable-vs-safe code examples, and Plain-Language Glossary |

---

## 🤖 Pick Your AI Agent

All templates, `SKILL.md` skills, and MCP configs in this repo work across these tools:

| Agent | Style | Best For | Context File | Free / Budget Path |
| --- | --- | --- | --- | --- |
| **[Cursor](https://cursor.com/)** | AI-native IDE | Beginners & visual multi-file diffs, multi-model switching | `AGENTS.md` + `.cursor/rules/*.mdc` | Free Hobby tier |
| **[Claude Code](https://code.claude.com/docs/en/quickstart)** | Terminal CLI / IDE | Deep architectural reasoning, heavy refactors, subagents, hooks | `CLAUDE.md` + `AGENTS.md` | Claude Pro / API |
| **[Codex CLI](https://github.com/openai/codex)** | Terminal CLI / Cloud | Fast sandboxed runs, GitHub-native PR workflows | `AGENTS.md` | ChatGPT Plus / API |
| **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** | Open-source CLI | Generous free personal quota, massive context ingestion | `GEMINI.md` + `AGENTS.md` | Generous free Google login |
| **[OpenCode](https://opencode.ai/)** | Open-source CLI | Full model freedom (BYOK / local models), zero lock-in | `AGENTS.md` | Free OSS |

> **Popular pro combo:** Use **Cursor** for visual browsing, inline edits, and diff review + **Claude Code**, **Codex CLI**, or **Gemini CLI** in the integrated terminal for autonomous multi-step tasks.

---

## 📚 Deep-Dive Playbook

Read only what you need right now:

0. **[00 — Start Here: Guided Learning Paths](./docs/00-start-here-learning-path.md)** — 7-Day Beginner Roadmap, 60-Minute Engineer Fast Track, and Team Rollout checklist.
1. **[01 — AI Coding Agents & Environment Setup](./docs/01-agents-setup.md)** — Agent comparison, install commands, budget tiers ($0/$20/Team), OS tips, and starter tech stacks.
2. **[02 — Context Engineering & Spec-Driven Development](./docs/02-context-engineering-and-sdd.md)** — Before/After prompts, Context Rot budget visual, EARS specs, Memory Bank, and Git safety-net cheat sheet.
3. **[03 — Portable Skills (`SKILL.md`), MCP Servers, Hooks & Subagents](./docs/03-skills-mcp-hooks.md)** — Write your own `SKILL.md` in 5 minutes, Rule vs. Skill vs. MCP decision matrix, and top 6 MCP servers.
4. **[04 — 7 Vibe Coding Pitfalls, Security Checklist & Deployment](./docs/04-security-and-deploy.md)** — Real vulnerable-vs-safe code examples (IDOR, SQLi, XSS, LLM05), OWASP checklist, and 3-minute deploys.
5. **[05 — Curated Ecosystem, Tools & Troubleshooting](./docs/05-ecosystem-resources.md)** — Official docs, high-signal repos, "When You're Stuck" diagnostic flowchart, and weekly hygiene routine.
6. **[06 — Plain-Language Glossary](./docs/06-glossary.md)** — Clear definitions for Context Rot, EARS, ADR, MCP, IDOR, Worktrees, Subagents, and more.

### Copy-Paste Prompt Packs
- [`prompts/01-idea-to-prd.md`](./prompts/01-idea-to-prd.md) — Idea → Focused PRD & simplest production stack
- [`prompts/02-spec-and-plan.md`](./prompts/02-spec-and-plan.md) — EARS Feature Spec → Technical Plan & Atomic Tasks
- [`prompts/03-step-by-step-build.md`](./prompts/03-step-by-step-build.md) — Atomic task execution, `/clear` recovery, & Memory Bank sync
- [`prompts/04-debug-and-refactor.md`](./prompts/04-debug-and-refactor.md) — Root-cause debugging, behavior-preserving refactor, & staff-level code review
- [`prompts/05-security-and-deploy.md`](./prompts/05-security-and-deploy.md) — OWASP Web/LLM security audit & production deploy runbook
- [`prompts/06-git-and-pr.md`](./prompts/06-git-and-pr.md) — Conventional Commits & high-signal Pull Request descriptions

<details>
<summary><strong>⚡ Quick Daily Cheat Sheet (click to expand)</strong></summary>

1. **Start of session:** Ask your agent to read `AGENTS.md`, `memory-bank/progress.md`, and `git status`.
2. **Before building a feature:** Write/approve `specs/feature-spec.md` (with explicit *Out of Scope*) and `specs/plan.md`.
3. **While building:** Execute **one atomic task** at a time → run tests & build → `git commit`.
4. **When context gets long:** Sync `memory-bank/progress.md`, then run `/compact` or `/clear`.
5. **Before shipping:** Run the `pre-ship-security-audit` skill, verify `npm run build` + `npm audit`, and test on a preview URL.

</details>

---

## 🤝 Contributing

We welcome PRs for new portable `SKILL.md` skills, battle-tested prompts, starter templates, CLI enhancements, and translations!

1. Fork this repo & create your branch (`git checkout -b feat/add-my-skill`).
2. Run `npm test` to verify CLI behavior, skill frontmatter, and Markdown links.
3. Open a Pull Request — see [CONTRIBUTING.md](./CONTRIBUTING.md), [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md), and [SECURITY.md](./SECURITY.md).

---

## ⭐ Support This Project

If this toolkit saved you hours of debugging or helped you ship a real product, **please give it a star ⭐** and share it with fellow builders!

<a href="https://star-history.com/#JunnDung/vibe-coding-for-everyone&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=JunnDung/vibe-coding-for-everyone&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=JunnDung/vibe-coding-for-everyone&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=JunnDung/vibe-coding-for-everyone&type=Date" width="100%" />
  </picture>
</a>

---

<div align="center">
  <em>MIT Licensed · From idea to production software, with disciplined AI workflows.</em>
</div>
