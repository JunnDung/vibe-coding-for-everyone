# Vibe Coding for Everyone

**Stop chatting with AI. Start shipping real products.**

> The vibe coding roadmap from a vague idea to a live product on the internet — for people who know nothing.

- [What is Vibe Coding?](#what-is-vibe-coding)
- [Which AI Coding Agent to Choose?](#which-ai-coding-agent-to-choose)
- [Environment Setup](#environment-setup)
- [Recommended Starter Stack](#recommended-starter-stack)
- [Workflow: From Idea to Product](#workflow-from-idea-to-product)
- [Memory Bank — Project Memory](#memory-bank--project-memory)
- [Prompts for AI Agents](#prompts-for-ai-agents)
- [Skills, Plugins, MCP, Commands, Hooks, and Subagents](#skills-plugins-mcp-commands-hooks-and-subagents)
- [AI Agent Ecosystem — Repos Worth Exploring](#ai-agent-ecosystem--repos-worth-exploring)
- [Best Skills & Plugins to Install](#best-skills--plugins-to-install)
- [Essential MCP Servers](#essential-mcp-servers)
- [Claude Code & Codex Tips](#claude-code--codex-tips)
- [Git Workflow](#git-workflow)
- [Deployment](#deployment)
- [Security Checklist](#security-checklist)
- [Troubleshooting Common Errors](#troubleshooting-common-errors)
- [Official Resources](#official-resources)

---

---

## What is Vibe Coding?

Vibe coding = **you are the architect, AI is the programmer.** You describe ideas in natural language, AI writes the code, you test and decide.

### Vibe Coding vs. "Ask AI to Code Everything"


| Wrong                               | Right                            |
| ----------------------------------- | -------------------------------- |
| "Code me an e-commerce app"         | "Start with the login feature"   |
| Trust AI 100%                       | Test everything AI generates     |
| Code for 3 hours without committing | Commit after every small step    |
| No plan                             | Write a PRD before coding        |
| Ignore security                     | Review security before deploying |


### Why Does Planned Workflow Matter?

AI excels when it has **clear context.** No plan → AI forgets the idea → inconsistent code → bugs spawn continuously → no idea where to start fixing.

**Git = Save game.** If AI breaks something, you can always go back to the last working version.

---

## Which AI Coding Agent to Choose?

To start vibe coding, you only need **one of the two** tools:

- **Claude Opus 4.7** — in **Claude Code**
- **OpenAI GPT-5.5 (high)** — in **Codex CLI** or Codex App (Plus subscription ~$20/month)

> This guide covers both CLI (terminal) and VS Code extension. This repo focuses on Claude Code and Codex CLI.

### Quick Comparison


| Criteria            | Claude Code                  | Codex CLI                     |
| ------------------- | ---------------------------- | ----------------------------- |
| **Strongest model** | Claude Opus 4.7              | GPT-5.5 (high)                |
| **Free model**      | Claude Sonnet 4.7 (Pro)      | GPT-4o (free tier)            |
| **Works on**        | Terminal / IDE / VS Code ext | Terminal / VS Code ext        |
| **Capabilities**    | Multi-file, deep reasoning   | Multi-file, GitHub-native     |
| **Cost**            | Needs Claude Pro / API key   | Free (OpenAI free tier)       |
| **Skills**          | SKILL.md (standard)          | SKILL.md (standard)           |
| **MCP**             | Strong support               | Supported                     |
| **GitHub-native**   | Yes                          | Very strong                   |
| **Best for**        | Deep work, complex refactors | Daily tasks, fast prototyping |


### Recommendations

- **Newcomers wanting GUI:** Start with **Cursor** (built-in AI, beginner-friendly)
- **Limited budget:** Use **Codex CLI** (OpenAI free tier)
- **Need deep reasoning:** Use **Claude Code** (Claude Opus 4.7)
- **Combine both** — Codex for quick tasks, Claude Code for complex ones

> **Important:** Skills (SKILL.md) and MCP are compatible with **both** agents. Skills written for Claude Code work with Codex and vice versa.

---

## Environment Setup

### 1. Git

```bash
# Windows: https://git-scm.com/download/win
# macOS: brew install git
# Linux: sudo apt install git

git --version  # Verify installation
git config --global user.name "Your Name"
git config --global user.email "email@example.com"
```

### 2. GitHub Account

1. Register at [https://github.com](https://github.com)
2. Codex CLI needs an OpenAI API key (free tier available) → [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 3. Node.js LTS

```bash
# Download from https://nodejs.org/ (pick the LTS version)
node --version  # v20.x.x or v22.x.x
npm --version    # 10.x.x
```

### 4. Cursor (AI-First Editor)

```bash
# Download from https://cursor.com/
# Cursor = VS Code fork, compatible with all VS Code extensions
```

**Also install in Cursor:**

- GitLens, ESLint, Prettier, Tailwind CSS IntelliSense

### 5. Claude Code

**Strongest model:** Claude Opus 4.7 — requires Claude Pro subscription or API billing.

```bash
# Install via npm
npm install -g @anthropic-ai/claude-code

# Or run without installing
npx @anthropic-ai/claude-code

# Verify
claude-code --version
```

**Setup:**

1. Run `claude-code` for the first time
2. Log in with Anthropic API key → [https://console.anthropic.com/](https://console.anthropic.com/)
3. (Or use Claude Pro account: [https://claude.ai/](https://claude.ai/))

### 6. Codex CLI

**Strongest model:** GPT-5.5 (high) — requires Plus subscription (~$20/month) or use the free tier with GPT-4o.

```bash
# Install via npm
npm install -g @openai/codex

# Or run without installing
npx @openai/codex

# Setup: needs OpenAI API key (free tier available)
# Get your key from: https://platform.openai.com/api-keys
# Or download the Codex App: https://codex.ai/
```

**Why Codex CLI?**

- Free with OpenAI free tier (GPT-4o)
- Plus plan ($20/month) for GPT-5.5 (high)
- Skills (SKILL.md) compatible with Claude Code
- GitHub-native workflows — Codex Cloud launches autonomous tasks directly from repo
- Fast startup, low memory footprint (built in Rust)
- Good MCP support

---

## Recommended Starter Stack

```
Editor:     Cursor (AI-first, beginner-friendly GUI)
AI Agents: Claude Code + Codex CLI
Frontend:   Next.js (App Router) or Vite + React
Styling:    Tailwind CSS
Backend:    Supabase (database + auth)
Deploy:     Vercel
Version:    Git + GitHub
```

**Why this stack?**

- Cursor: Ready-to-use AI GUI, no need to learn the terminal right away
- Claude Code + Codex: Both use SKILL.md and MCP in common
- Next.js: Most popular framework, AI generates code well
- Tailwind: Fast CSS writing, AI writes it very naturally
- Supabase: PostgreSQL + Auth ready to go, free, clear docs
- Vercel: Push to GitHub → auto deploy, free

---

## Workflow: From Idea to Product

```
IDEA → PRD → Tech Stack → Plan → Memory Bank → CODE → Test → Commit
                                                        ↓
                                                   Debug
                                                        ↓
DEPLOY ← Refactor ← SHARED ←── Review ←── (iterate)
```

### 1. IDEA

Write your idea down. 3 sentences: what problem it solves, for whom, core feature.

### 2. PRD (Product Requirements Document)

Write a document describing the product. This is the "map" for both you and AI.

### 3. Tech Stack

Choose technologies: based on your experience, time, and scale.

### 4. Implementation Plan

Break it down into phases, each phase lasting 2-3 days.

### 5. Memory Bank

Create a `memory-bank/` folder with project documentation (see next section).

### 6. Step-by-step Coding

Ask AI to code **one small piece at a time.** After each piece: test → commit → continue.

### 7. Test

Run the app. Errors → describe to AI → fix → commit.

### 8. Debug

Copy-paste error messages. Ask AI to explain first, fix second.

### 9. Refactor

Once working: clean up code, use clear names, remove the excess.

### 10. Deploy

Push to GitHub → Import on Vercel → Auto deploy.

### 11. Share & Improve

Share → collect feedback → improve.

---

## Memory Bank — Project Memory

**Memory Bank** is the `memory-bank/` folder in your project. It helps AI agents understand the project without re-reading chat history.

```
memory-bank/
├── product-requirements.md   # Product description
├── tech-stack.md            # Chosen technologies
├── implementation-plan.md    # Phase-by-phase plan
├── progress.md              # Daily progress
├── architecture.md          # Folder/code structure
└── decisions.md             # Decisions made
```

### Why Do You Need a Memory Bank?

```
❌ WITHOUT: AI forgets context after 50 messages
✅ WITH MEMORY BANK: AI reads 6 files → understands project immediately
```

### How to Use

At the start of each working session:

```
Read memory-bank/ to understand the current project.
We are currently at [phase X], next task is [Y].
```

---

### Templates

#### product-requirements.md

```markdown
# Product Requirements

## Name
[...]

## Problem
[...]

## Users
[...]

## Core Features
1. [...]
2. [...]

## Out of Scope
- [...]
```

#### tech-stack.md

```markdown
# Tech Stack

## Frontend
- Framework: Next.js 14+
- Styling: Tailwind CSS
- Components: shadcn/ui

## Backend
- Database: Supabase
- Auth: Supabase Auth

## Deploy
- Hosting: Vercel

## Required Env vars
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
```

#### implementation-plan.md

```markdown
# Implementation Plan

## Phase 1: Foundation (Days 1-3)
- [ ] Setup project
- [ ] Setup Supabase
- [ ] Setup auth

## Phase 2: Core (Days 4-7)
- [ ] Feature A
- [ ] Feature B
```

#### progress.md

```markdown
# Progress

## Day [date]
**Completed:** [...]
**Issues:** [...]
**Next step:** [...]
```

#### architecture.md

```markdown
# Architecture

## Folder Structure
src/
├── app/          # Next.js App Router
├── components/  # UI components
├── lib/          # Utils (supabase.ts, utils.ts)
└── hooks/        # Custom React hooks
```

#### decisions.md

```markdown
# Decisions

## D1: Chose Supabase over Firebase
**Reason:** PostgreSQL is more familiar
**Date:** [date]
```

---

## Prompts for AI Agents

### A. Write a PRD

```
Write a Product Requirements Document for the following project:

Name: [Name]
Problem: [Description]
Users: [Who]
Idea: [Description]

Format:
1. Problem Statement
2. Solution
3. User Stories
4. Core Features (max 5)
5. Out of Scope
6. Success Metrics
```

### B. Choose Tech Stack

```
Project: [Name + description]
Experience: [Yes/No]
Time: [...]
Scale: [Solo/small]

Propose the simplest possible tech stack. Explain each choice.
```

### C. Create Memory Bank

```
Create the memory-bank/ folder with 6 files:
- product-requirements.md
- tech-stack.md
- implementation-plan.md
- progress.md
- architecture.md
- decisions.md

Use the following templates:
[paste templates from the Memory Bank section above]
```

### D. Code Step by Step

```
I am at Phase [X], current Task: [Details]

Read memory-bank/ to understand the project.
Only do this task. DO NOT add features outside scope.
1. Describe the approach
2. List files to create/edit
3. Write code
4. Guide for testing
```

### E. Resume After Context Reset

```
Context has been reset. Read memory-bank/ and tell me:
1. Where is the project at?
2. What is the next step?
3. Does progress.md need updating?
```

### F. Debug Errors

```
Error:
[paste error]

Please:
1. Analyze the root cause
2. Explain why the error occurred
3. Propose a fix

DO NOT auto-fix. Ask me first.
```

### G. Safe Refactor

```
Refactor this code:
[paste code]

Requirements:
- Keep functionality intact
- Use clearer names
- Remove dead code
- DO NOT change logic
```

### H. Security Review

```
Check security for these files:
[paste key files]

Check for:
1. SQL injection
2. XSS
3. Exposed secrets/API keys
4. Improper auth
5. Input validation

For each issue: description + severity + how to fix.
```

### I. Deployment Guide

```
Guide for deploying to Vercel for:
Framework: [Next.js/Vite]
Database: [Supabase/None]
Required env vars: [list]

Include:
1. Build command
2. How to set env vars
3. Verify deployment
4. Common errors
```

### J. Generate Project README

```
Write a README.md for:
Name: [Name]
Description: [...]
Stack: [...]
Features: [...]

Format:
1. Badges (build, license)
2. Short description
3. Features
4. Quick Start
5. Prerequisites
6. Environment Variables
7. Deployment
8. License
```

### K. Git Commit Helper

```
Commit for the changes:
[paste diff or description]

Conventional Commits format:
feat: [description]
fix: [description]
docs: [description]
refactor: [description]

Subject ≤50 chars, explain WHY in body.
```

---

## Skills, Plugins, MCP, Commands, Hooks, and Subagents

### Quick Definitions


| Concept       | What It Does                                              | Beginner Should Use?                             |
| ------------- | --------------------------------------------------------- | ------------------------------------------------ |
| **Skills**    | Prompt/instruction sets for AI to complete specific tasks | Learn after 1-2 weeks                            |
| **Plugins**   | Extend Cursor/Claude Code features                        | Install a few basics                             |
| **MCP**       | Protocol for AI to connect to external tools              | Learn after you're comfortable with the workflow |
| **Commands**  | Shortcuts for AI agents (e.g. `/test`, `/review`)         | Learn when using Claude Code                     |
| **Hooks**     | Scripts that auto-run on Git events                       | Not needed initially                             |
| **Subagents** | Child AI agents running tasks in parallel                 | Not needed, for large projects                   |
| **Rules**     | Instructions always applied to AI                         | Learn after understanding your project           |
| **Memory**    | Persist context so AI understands long projects           | USE IMMEDIATELY                                  |


### Skills — Abilities for AI Agents

Skills = in-depth instruction sets for specific task types. Instead of "write tests," use the `test-driven-development` skill → AI knows: write tests first, run to fail, write code, refactor.

**How to install skills for Claude Code:**

```bash
claude plugin marketplace add anthropics/skills
claude plugin install document-skills
```

**First skills to try:**

- `test-driven-development` - TDD workflow
- `git-commit-helper` - Write standard commit messages
- `debugger` - Systematic debugging

### Plugins — Editor Extensions

**Recommended for beginners:**


| Plugin                    | Purpose                                    |
| ------------------------- | ------------------------------------------ |
| GitLens                   | View commit history, who wrote which lines |
| Error Lens                | Show errors right next to the line         |
| ESLint                    | Auto-fix style issues                      |
| Prettier                  | Auto-format code                           |
| Tailwind CSS IntelliSense | Tailwind autocomplete                      |
| Codeium                   | Free AI autocomplete (no key needed)       |


### MCP — Model Context Protocol

MCP = protocol that lets AI agents connect to external tools (GitHub, databases, filesystem...).

```
Without MCP:
  AI → Can only read files in the project

With MCP:
  AI → Read files
  AI → Create GitHub issues
  AI → Query databases
  AI → Search the web
  AI → Send Slack messages
```

### Commands — Shortcuts

In Claude Code, type `/` to see available commands:


| Command    | Function             |
| ---------- | -------------------- |
| `/test`    | Write tests          |
| `/review`  | Review code          |
| `/fix`     | Fix errors in a file |
| `/explain` | Explain code         |
| `/search`  | Search in codebase   |


### Hooks — Auto-run on Events

Hooks run scripts when Git events occur:

- **pre-commit:** Auto-format/lint before committing
- **post-merge:** Notify when pulling new code

Tools: **Husky** + **lint-staged**

### Rules — Always-Applied Instructions

Rules = instructions loaded into every chat session. Put them in `CLAUDE.md` or `.cursor/rules/`.

### Subagents — Child AIs for Parallel Tasks

Subagents = AI agents running independently to do a piece of work. Example: main agent writes code, subagent writes tests at the same time.

> **Principle:** Beginners **don't need** everything at once. Start simple, add as needed.

```
Weeks 1-2: Cursor + Memory Bank
Weeks 3-4: + Claude Code / Codex CLI + Basic Commands
Weeks 5-6: + Skills + MCP servers
Weeks 7+:  + Subagents + Rules + Hooks (when project is large)
```

---

## AI Agent Ecosystem — Repos Worth Exploring

This section compiles the most useful repos for vibe coding. All star counts are verified from GitHub (May 2026).

### Organized by Category

#### Official Skills & Documentation


| Repo                                                                                    | Stars      | Description                                     |
| --------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------- |
| [anthropics/skills](https://github.com/anthropics/skills)                               | -          | Official skills from Anthropic for Claude       |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | **41,009** | Ultimate curated list for Claude Code ecosystem |


#### Skills Collections (worth exploring)


| Repo                                                                                                                  | Stars      | Description                                                                                                 |
| --------------------------------------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------- |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)                                   | **21,473** | 1,100+ skills from Anthropic, Vercel, Stripe, Supabase... Compatible Claude Code, Codex, Cursor, Gemini CLI |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents)                 | **20,017** | 131+ specialized subagents for Claude Code                                                                  |
| [travisvn/awesome-claude-Skills](https://github.com/travisvn/awesome-claude-Skills)                                   | **11,764** | Claude Skills community collection                                                                          |
| [jeremylongshore/claude-code-plugins-plus-skills](https://github.com/jeremylongshore/claude-code-plugins-plus-skills) | ~1,800     | 425 plugins, 2,810 skills                                                                                   |
| [rohitg00/awesome-claude-code-toolkit](https://github.com/rohitg00/awesome-claude-code-toolkit)                       | ~1,707     | 135 agents, 35 skills, 176+ plugins, 42 commands, 20 hooks                                                  |


#### Subagents & Workflow Orchestration


| Repo                                                                                                            | Stars      | Description                                      |
| --------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------------ |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents)           | **20,017** | 131+ specialized subagents (listed above)        |
| [0xfurai/claude-code-subagents](https://github.com/0xfurai/claude-code-subagents)                               | 869        | 100+ production-ready specialized subagents      |
| [therealtimex/claude-code-agents](https://github.com/therealtimex/claude-code-agents)                           | -          | 83 agents, 15 workflow orchestrators             |
| [shakacode/claude-code-commands-skills-agents](https://github.com/shakacode/claude-code-commands-skills-agents) | 34         | Commands, skills, agents from the ShakaCode team |


#### Cursor-Specific


| Repo                                                                                                | Stars | Description                                                                |
| --------------------------------------------------------------------------------------------------- | ----- | -------------------------------------------------------------------------- |
| [cursor/plugins](https://github.com/cursor/plugins)                                                 | -     | Official Cursor plugins (Teaching, Continual Learning, Cursor Team Kit)    |
| [d-padmanabhan/cursor-engineering-rules](https://github.com/d-padmanabhan/cursor-engineering-rules) | -     | 100+ production-grade rules (.mdc files), Agent Skills, commands, MCP      |
| [chrisboden/cursor-skills](https://github.com/chrisboden/cursor-skills)                             | -     | Role-based skill system with Skills MCP server                             |
| [agentstacktech/cursor-plugin](https://github.com/agentstacktech/cursor-plugin)                     | -     | 60+ MCP tools (Projects, Auth, Scheduler, Analytics, Webhooks)             |
| [skills-mcp/skills-mcp](https://github.com/skills-mcp/skills-mcp)                                   | -     | Skills MCP server — brings the Skills pattern to all MCP-compatible agents |


#### Tools & Utilities


| Repo                                                                                              | Stars | Description                                               |
| ------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------------------- |
| [github/github-mcp-server](https://github.com/github/github-mcp-server)                           | -     | GitHub MCP server — 90+ tools for PR, issues, code search |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)                                 | -     | Persistent memory for Claude Code                         |
| [SuperClaude-Org/SuperClaude_Framework](https://github.com/SuperClaude-Org/SuperClaude_Framework) | -     | Framework with commands, personas, methodologies          |
| [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates)                 | -     | Templates for agents, commands, hooks, MCP                |


### How to Explore Effectively

```
1. Start with hesreallyhim/awesome-claude-code (41K stars)
   → Understand the full ecosystem landscape

2. Try VoltAgent/awesome-agent-skills (21K stars)
   → Find skills that match your needs

3. Install anthropics/skills (official)
   → First skill to practice with

4. Expand as needed:
   → Cursor: d-padmanabhan/cursor-engineering-rules
   → Subagents: VoltAgent/awesome-claude-code-subagents
   → Workflow: rohitg00/awesome-claude-code-toolkit
```

---

## Best Skills & Plugins to Install

### For Claude Code

**Install via plugin marketplace:**

```bash
# Official Anthropic skills
claude plugin marketplace add anthropics/skills
claude plugin install document-skills

# VoltAgent ecosystem
claude plugin marketplace add VoltAgent/awesome-claude-code-subagents

# Documentation & review
claude plugin marketplace add davila7/claude-code-templates
```

**First skills to try:**

1. `**test-driven-development`** — Write tests first, code second, refactor last
2. `**git-commit-helper**` — Write commit messages following Conventional Commits
3. `**debugger**` — Systematic debugging, not guessing
4. `**security-audit**` — Check for security vulnerabilities

### For Cursor

**Install in Cursor (Extensions tab):**

- GitLens
- Error Lens
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Codeium (free AI autocomplete)

**Use cursor/plugins for advanced:**

```bash
# Official Cursor plugins:
# - Cursor Team Kit (CI/code review workflows)
# - Continual Learning (auto-update AGENTS.md)
# - Agent Compatibility (workflow audits)
```

### For Claude Code & Codex CLI

**Install via plugin marketplace for Claude Code:**

```bash
# Official Anthropic skills
claude plugin marketplace add anthropics/skills
claude plugin install document-skills

# VoltAgent ecosystem
claude plugin marketplace add VoltAgent/awesome-claude-code-subagents

# Documentation & review
claude plugin marketplace add davila7/claude-code-templates
```

**Note:** Skills (SKILL.md) are compatible with both Claude Code and Codex CLI. The same skill can be used for both agents.

**First skills to try:**

1. `**test-driven-development`** — Write tests first, code second, refactor last
2. `**git-commit-helper**` — Write commit messages following Conventional Commits
3. `**debugger**` — Systematic debugging, not guessing
4. `**security-audit**` — Check for security vulnerabilities

---

## Essential MCP Servers

MCP servers let AI agents access external tools. The three most important servers for Claude Code:

### 1. Filesystem MCP — Read/write files with control

```bash
# Install filesystem MCP
claude mcp add filesystem --transport stdio -- python -m uvicorn \
  --host localhost --port 8000 filesystem_mcp_server
```

### 2. GitHub MCP — Connect to GitHub API

```bash
# Install GitHub MCP
# See detailed guide: https://github.com/github/github-mcp-server

# After installing, AI can:
# - Create/review PRs
# - Manage issues
# - Search code in repo
# - Create commits
```

### 3. Brave Search MCP — Web Search

```bash
# Install Brave Search
claude mcp add brave-search --transport stdio -- \
  npx -y @modelcontextprotocol/server-brave-search
```

**These 3 servers are the recommended setup for most users:**

```
Filesystem: AI reads/writes files
GitHub:     AI manages code, PRs, issues
Brave:      AI searches for information
```

### How to Install MCP for Claude Code

```bash
# List installed servers
claude mcp list

# See available servers
claude mcp add --help

# Example: install a different server
claude mcp add git --transport stdio -- git-mcp-server
```

---

## Claude Code & Codex Tips

### Tips from EnzeD/vibe-coding

#### Claude Code & Codex CLI

- **In VS Code's terminal:** Run Claude Code or Codex CLI in VS Code's integrated terminal to see diffs and provide more context without leaving your workspace.
- `**/rewind` (Claude Code):** Use this command to revert a project to a previous state if an iteration doesn't meet requirements.
- **Custom commands:** Create helpers like `/explain $arguments` to trigger this prompt: *"Do a deep-dive on the code and understand how $arguments works. Let me know when you understand, then I will give you the task."* — the model will pull rich context before editing.
- **Clearing context:** Clear context frequently with `/clear` or `/compact` if you still need the previous conversation. Keep context below 50-60% for optimal performance.
- `**/init` (Claude Code):** Use this command when initializing a project — it will read memory-bank files and create rules to guide the LLM.
- **Git frequently:** Commit after every small milestone. If a prompt fails: `git reset` and try again with a new prompt.
- **Save time (may lose control):** Use `claude --dangerously-skip-permissions` or `codex --yolo` to skip all confirmations — only use when you're comfortable with the workflow.

#### Other Tips

- **Small Edits & Great Marketing Copy:** Use **GPT-5.5 (high)** in Codex
- **Generate 2D Sprites:** Use **ChatGPT** or **Nano Banana Pro**
- **Generate 3D Assets:** Use **Trellis**, **Tripo**, or **Hunyuan**
- **Generate Music:** Use **Suno**, **ElevenLabs**
- **Generate Sound Effects:** Use **ElevenLabs**
- **Generate Video:** Use **Sora 2**, **Veo 3**

#### Better Prompt Outputs

- Add to your prompt: *"Think as long as needed to get this right. I am not in a hurry. Ask me questions if I am not precise enough."*
- With **Codex:** Clearly request a planning pass, strict constraints, and deep reasoning before executing.
- With **Claude Code:** Use trigger phrases for deeper reasoning:

```
`think` < `think hard` < `think harder` < `ultrathink`
```

#### Troubleshooting When Stuck

- **Failed prompt:** Use `/rewind` (Claude Code) or `git reset` (Codex) then refine your prompt.
- **Bug/Error:** Open the browser console (`F12`), copy the error, paste it into the chat. Or install [BrowserTools](https://browsertools.agentdesk.ai/installation) to auto-capture.
- **Truly stuck:** Use [RepoPrompt](https://repoprompt.com/) or [uithub](https://uithub.com/) to put your entire codebase into one file and ask **GPT-5.5 (high)**.
- **Extreme vibe:** Install [Superwhisper](https://superwhisper.com) to talk to Claude/GPT instead of typing.

---

## Git Workflow

### Minimal Workflow

```bash
git init                    # Initialize (once)
git status                  # View changes
git add .                   # Stage all
git commit -m "feat: ..."   # Save
git remote add origin URL    # Connect to GitHub (once)
git push -u origin main     # Push up
```

### Golden Rule

```
⚠️ COMMIT AFTER EVERY WORKING STEP

I recently saw people code for 3 hours without committing then
wonder "why did AI break everything." Commit like saving a game.

- Small piece done → commit
- Before trying something new → commit
- End of day → commit
```

### Git as a Safety Net


| Situation                    | Action                        |
| ---------------------------- | ----------------------------- |
| Start a new day              | `git pull`                    |
| AI about to make big changes | `git commit` before           |
| Finished a small piece       | `git commit` immediately      |
| Want to try something new    | `git checkout -b feature/x`   |
| Everything broke             | `git checkout -- .` to revert |


---

## Deployment

### Deploy to Vercel (recommended)

```bash
# 1. Push code to GitHub
git add . && git commit -m "feat: ready to deploy"
git push

# 2. Go to vercel.com → Import Project → Pick your repo
# 3. Vercel auto-detects the framework
# 4. Add Environment Variables if needed
# 5. Deploy → get your URL right away!
```

### Setup Environment Variables

```
Vercel Dashboard → Project → Settings → Environment Variables

NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx
```

> **Note:** `NEXT_PUBLIC_` prefix = public, embedded in the bundle. Only use for URLs and anon keys. Never expose secret keys publicly.

### Pre-deploy Checklist

- `npm run build` runs successfully
- All env vars set on Vercel
- `.gitignore` includes `.env`
- Everything is committed
- Test locally first (`npm run dev`)

---

## Security Checklist

```
🚨 GOLDEN RULE: AI generates code FAST but NOT SECURE.
ALWAYS check security before deploying.
```

### Never Do

```
❌ Commit .env file
❌ Put API keys in code
❌ Push secrets to GitHub
❌ Validate only on the frontend for critical operations
```

### Sample .gitignore

```gitignore
# Dependencies
node_modules/

# Build
dist/
build/
.next/

# Environment variables — REQUIRED
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/

# OS
.DS_Store
Thumbs.db

# Logs
npm-debug.log*

# Vercel
.vercel
```

### If You Accidentally Commit a Secret

```bash
# 1. Remove from history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# 2. Push again
git push origin --force --all

# 3. EMERGENCY: Rotate the secret immediately!
# Generate a new key on Supabase → Update Vercel env vars → Stop using the OLD key
```

### Prompt for Security Review

```
Check security for this project:
1. SQL injection
2. XSS
3. Auth bypass
4. Exposed secrets
5. Improper access control

For each issue: description + severity (High/Medium/Low) + how to fix.
```

---

## Troubleshooting Common Errors

### `npm: command not found`

**Fix:** Install Node.js from [https://nodejs.org/](https://nodejs.org/) → Restart the terminal completely.

### App Works Locally, Fails on Vercel

```
1. Build locally: npm run build
2. Check env vars on Vercel
3. Look at build logs on Vercel Dashboard
4. Verify build command: npm run build
5. Verify output directory: dist/ or .next/
```

### Environment Variable Undefined

```
1. Create .env.local (DO NOT push to GitHub)
2. Restart dev server: npm run dev
3. Add to Vercel: Project → Settings → Environment Variables
```

### AI Forgets Context

```
Use prompt E (resume after context reset):
"Read memory-bank/ and tell me the project status."
```

### Git Push Fails

```bash
# Unrelated histories
git pull origin main --allow-unrelated-histories
git push

# Auth error → Generate new token
# Settings → Developer settings → Personal access tokens
git remote set-url origin https://github.com/user/repo.git
```

### Merge Conflict

```
1. Git marks files with conflicts
2. Open the file → decide which part to keep
3. Remove <<<<<<<, =======, >>>>>>>
4. git add . && git commit && git push
```

---

## Official Resources

### AI Coding Agents


| Tool              | Link                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| Claude Code docs  | [https://code.claude.com/docs/en/quickstart](https://code.claude.com/docs/en/quickstart)                           |
| Claude Code setup | [https://code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup)                                     |
| Claude Code npm   | [https://www.npmjs.com/package/@anthropic-ai/claude-code](https://www.npmjs.com/package/@anthropic-ai/claude-code) |
| Codex CLI         | [https://openai.github.io/codex/](https://openai.github.io/codex/)                                                 |
| Codex CLI GitHub  | [https://github.com/openai/codex](https://github.com/openai/codex)                                                 |
| Codex App         | [https://codex.ai/](https://codex.ai/)                                                                             |
| Cursor            | [https://cursor.com/](https://cursor.com/)                                                                         |


### Agent Ecosystem


| Resource                                | Link                                                                                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Anthropic Official Skills               | [https://github.com/anthropics/skills](https://github.com/anthropics/skills)                                             |
| VoltAgent awesome-agent-skills          | [https://github.com/VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)                   |
| VoltAgent awesome-claude-code-subagents | [https://github.com/VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) |
| hesreallyhim awesome-claude-code        | [https://github.com/hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)               |
| rohitg00 awesome-claude-code-toolkit    | [https://github.com/rohitg00/awesome-claude-code-toolkit](https://github.com/rohitg00/awesome-claude-code-toolkit)       |
| GitHub MCP Server                       | [https://github.com/github/github-mcp-server](https://github.com/github/github-mcp-server)                               |
| Model Context Protocol                  | [https://modelcontextprotocol.io/](https://modelcontextprotocol.io/)                                                     |
| EnzeD/vibe-coding                       | [https://github.com/EnzeD/vibe-coding](https://github.com/EnzeD/vibe-coding)                                             |


### AI Tools for Vibe Coding


| Tool         | Purpose                                     | Link                                                                                             |
| ------------ | ------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Superwhisper | Voice → AI (talk instead of type)           | [https://superwhisper.com](https://superwhisper.com)                                             |
| BrowserTools | Auto-capture browser errors                 | [https://browsertools.agentdesk.ai/installation](https://browsertools.agentdesk.ai/installation) |
| RepoPrompt   | Put entire codebase into one file to ask AI | [https://repoprompt.com](https://repoprompt.com)                                                 |
| uithub       | Codebase summarization                      | [https://uithub.com](https://uithub.com)                                                         |
| Suno         | Generate music                              | [https://suno.ai](https://suno.ai)                                                               |
| ElevenLabs   | Generate sound effects & voice              | [https://elevenlabs.io](https://elevenlabs.io)                                                   |
| Trellis      | Generate 3D assets                          | [https://trellis3d.ai](https://trellis3d.ai)                                                     |
| Tripo        | Generate 3D assets                          | [https://tripo3d.ai](https://tripo3d.ai)                                                         |


### Backend & Deployment


| Tool     | Link                                                         |
| -------- | ------------------------------------------------------------ |
| Supabase | [https://supabase.com/](https://supabase.com/)               |
| Firebase | [https://firebase.google.com/](https://firebase.google.com/) |
| Vercel   | [https://vercel.com/](https://vercel.com/)                   |


### Communities & Learning


| Resource                       | Link                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------- |
| roadmap.sh - Vibe Coding Tools | [https://roadmap.sh/vibe-coding/best-tools](https://roadmap.sh/vibe-coding/best-tools) |


---

## Contributing & Contact

All contributions are welcome! Create an issue or pull request at the repo.

---

## Closing Note

**Now, GET STARTED.**

Pick project #1 (Personal Landing Page). Set up Cursor. Copy a prompt. Deploy to Vercel.

```
Day 1: Tools installed + "Hello World" running
Day 2: Landing page complete + deployed
Day 3: Posted on GitHub + shared
```

**Star this repo** if it's helpful, and **share it with someone who wants to start building with AI.**

---

*From idea to product, with AI.*