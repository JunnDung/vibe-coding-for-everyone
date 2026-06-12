# Vibe Coding for Everyone

**Stop chatting with AI. Start shipping real products.**

> Lộ trình vibe coding từ ý tưởng mơ hồ đến sản phẩm chạy trên internet — dành cho người chưa biết gì.

### Translations | Ngôn ngữ

| Ngôn ngữ | File |
|---|---|
| [English](./Translations/README-en.md) | `Translations/README-en.md` |

---

- [Vibe Coding là gì?](#vibe-coding-là-gì)
- [Chọn AI coding agent nào?](#chọn-ai-coding-agent-nào)
- [Cài đặt môi trường](#cài-đặt-môi-trường)
- [Recommended Starter Stack](#recommended-starter-stack)
- [Workflow từ ý tưởng đến sản phẩm](#workflow-từ-ý-tưởng-đến-sản-phẩm)
- [Memory Bank - Bộ nhớ dự án](#memory-bank---bộ-nhớ-dự-án)
- [Prompts cho AI agent](#prompts-cho-ai-agent)
- [Skills, Plugins, MCP, Commands, Hooks và Subagents](#skills-plugins-mcp-commands-hooks-và-subagents)
- [AI Agent Ecosystem - Repos đáng explore](#ai-agent-ecosystem---repos-đáng-explore)
- [Skills & Plugins đáng cài nhất](#skills--plugins-đáng-cài-nhất)
- [MCP Servers thiết yếu](#mcp-servers-thiết-yếu)
- [Claude Code & Codex Tips](#claude-code--codex-tips)
- [Git workflow](#git-workflow)
- [Deployment](#deployment)
- [Security Checklist](#security-checklist)
- [Xử lý lỗi thường gặp](#xử-lý-lỗi-thường-gặp)
- [Tài nguyên chính thức](#tài-nguyên-chính-thức)

---

---

## Vibe Coding là gì?

Vibe coding = **bạn là kiến trúc sư, AI là lập trình viên.** Bạn mô tả ý tưởng bằng ngôn ngữ tự nhiên, AI viết code, bạn kiểm thử và quyết định.

### Vibe Coding vs. "Hỏi AI code mọi thứ"


| Sai                                       | Đúng                              |
| ----------------------------------------- | --------------------------------- |
| "Code cho tôi một app thương mại điện tử" | "Bắt đầu với tính năng đăng nhập" |
| Tin AI 100%                               | Test mọi thứ AI tạo ra            |
| Code 3 tiếng mà không commit              | Commit sau mỗi bước nhỏ           |
| Không có kế hoạch                         | Viết PRD trước khi code           |
| Bỏ qua security                           | Review security trước deploy      |


### Tại sao workflow có kế hoạch quan trọng?

AI giỏi khi có **context rõ ràng.** Không có kế hoạch → AI quên ý tưởng → code không nhất quán → bug sinh ra liên tục → không biết fix từ đâu.

**Git = Save game.** Nếu AI làm hỏng, bạn luôn quay lại bản đang hoạt động.

---

## Chọn AI Coding Agent nào?

Để bắt đầu vibe coding, bạn chỉ cần **một trong hai** công cụ sau:

- **Claude Opus 4.8** — trong **Claude Code** (model mới nhất, xhigh effort mặc định)
- **Claude Fable 5** — trong **Claude Code** (Mythos-class, context 1M tokens, June 2026)
- **GPT-5.5 (high)** — trong **Codex CLI** hoặc Codex App (Plus subscription ~$20/tháng)
- **GitHub Copilot CLI** — với rubber duck agent, voice input, `/every` và `/after` commands

> Guide này tập trung vào Claude Code và Codex CLI. SKILL.md và MCP tương thích với cả Claude Code, Codex CLI, Cursor, và Gemini CLI.

### So sánh nhanh


| Tiêu chí             | Claude Code                   | Codex CLI                     |
| -------------------- | ---------------------------- | ----------------------------- |
| **Model mạnh nhất**  | Claude Opus 4.8               | GPT-4.5                       |
| **Model rẻ nhất** | Claude Sonnet 4.8 (Pro, $20/tháng) | GPT-4o (free tier)             |
| **Hoạt động ở**      | Terminal / IDE / VS Code ext  | Terminal / VS Code ext         |
| **Khả năng**         | Multi-file, deep reasoning   | Multi-file, GitHub-native     |
| **Chi phí**          | Cần Claude Pro / API key      | Free (OpenAI free tier)       |
| **Skills**           | SKILL.md (chuẩn)              | SKILL.md (chuẩn)              |
| **MCP**              | Hỗ trợ mạnh                   | Hỗ trợ                        |
| **GitHub-native**    | Có                            | Rất mạnh                      |
| **Deep Research**     | Sonnet 4.8 + Opus 4.8        | Tích hợp sẵn                  |
| **Phù hợp**          | Deep work, refactor phức tạp  | Daily tasks, fast prototyping  |


### Khuyến nghị

- **Người mới muốn GUI:** Bắt đầu với **Cursor** (AI tích hợp, thân thiện)
- **Ngân sách hạn chế:** Dùng **Codex CLI** (OpenAI free tier)
- **Cần deep reasoning:** Dùng **Claude Code** (Claude Opus 4.8)
- **Kết hợp:** Cả hai — Codex cho task nhanh, Claude Code cho task phức tạp

> **Điểm quan trọng:** Skills (SKILL.md) và MCP tương thích với **cả hai** agent. Skills viết cho Claude Code có thể dùng cho Codex và ngược lại.

---

## Cài đặt môi trường

### 1. Git

```bash
# Windows: https://git-scm.com/download/win
# macOS: brew install git
# Linux: sudo apt install git

git --version  # Xác nhận đã cài
git config --global user.name "Tên của bạn"
git config --global user.email "email@example.com"
```

### 2. GitHub Account

1. Đăng ký tại [https://github.com](https://github.com)
2. Codex CLI cần OpenAI API key (có free tier) → [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)

### 3. Node.js LTS

```bash
# Tải từ https://nodejs.org/ (chọn bản LTS)
node --version  # v20.x.x hoặc v22.x.x
npm --version    # 10.x.x
```

### 4. Cursor (AI-First Editor)

```bash
# Tải từ https://cursor.com/
# Cursor = VS Code fork, tương thích với mọi extension VS Code
```

**Trong Cursor, cài thêm:**

- GitLens, ESLint, Prettier, Tailwind CSS IntelliSense

### 5. Claude Code

**Model mạnh nhất:** Claude Opus 4.7 — yêu cầu Claude Pro subscription hoặc API billing.

```bash
# Cài qua npm
npm install -g @anthropic-ai/claude-code

# Hoặc chạy không cần cài
npx @anthropic-ai/claude-code

# Xác nhận
claude-code --version
```

**Setup:**

1. Chạy `claude-code` lần đầu
2. Đăng nhập với Anthropic API key → [https://console.anthropic.com/](https://console.anthropic.com/)
3. (Hoặc dùng Claude Pro account: [https://claude.ai/](https://claude.ai/))

### 6. Codex CLI

**Model mạnh nhất:** GPT-5.5 (high) — yêu cầu Plus subscription (~$20/tháng) hoặc dùng free tier với GPT-4o.

```bash
# Cài qua npm
npm install -g @openai/codex

# Hoặc chạy không cần cài
npx @openai/codex

# Setup: cần OpenAI API key (có free tier)
# Lấy key từ: https://platform.openai.com/api-keys
# Hoặc tải Codex App: https://codex.ai/
```

**Tại sao Codex CLI?**

- Miễn phí với OpenAI free tier (GPT-4o)
- Plus plan ($20/tháng) cho GPT-5.5 (high)
- Skills (SKILL.md) tương thích với Claude Code
- GitHub-native workflows — Codex Cloud launch autonomous tasks trực tiếp từ repo
- Khởi động nhanh, memory footprint thấp (built in Rust)
- MCP hỗ trợ tốt

---

## Recommended Starter Stack

```
Editor:     Cursor (AI-first, GUI thân thiện)
AI Agents: Claude Code + Codex CLI
Frontend:   Next.js (App Router) hoặc Vite + React
Styling:    Tailwind CSS
Backend:    Supabase (database + auth)
Deploy:     Vercel
Version:    Git + GitHub
```

**Tại sao stack này?**

- Cursor: AI GUI sẵn dùng, không cần học terminal ngay
- Claude Code + Codex: Cả hai đều dùng chung SKILL.md và MCP
- Next.js: Framework phổ biến nhất, AI generate code tốt
- Tailwind: Viết CSS nhanh, AI viết rất tự nhiên
- Supabase: PostgreSQL + Auth có sẵn, miễn phí, docs rõ ràng
- Vercel: Push GitHub → auto deploy, miễn phí

**Stack variants (2026):**

| Use case | Stack |
|----------|-------|
| Rapid prototyping | Next.js + Supabase + Vercel |
| Full-stack AI app | Next.js + Vercel AI SDK + Supabase |
| Content-heavy site | Astro v6 + Vercel |
| Python AI backend | FastAPI + Neon + Railway |
| Edge-first | Cloudflare Workers + D1 + R2 |

---

## Workflow từ ý tưởng đến sản phẩm

```
IDEA → PRD → Tech Stack → Plan → Memory Bank → CODE → Test → Commit
                                                        ↓
                                                   Debug
                                                        ↓
DEPLOY ← Refactor ← SHARED ←── Review ←── (iterate)
```

### 1. IDEA

Viết ý tưởng ra giấy. 3 câu: giải quyết cái gì, cho ai, tính năng cốt lõi.

### 2. PRD (Product Requirements Document)

Viết tài liệu mô tả sản phẩm. Đây là "bản đồ" cho cả bạn và AI.

### 3. Tech Stack

Chọn công nghệ: dựa trên kinh nghiệm, thời gian, quy mô.

### 4. Implementation Plan

Chia nhỏ thành các phase, mỗi phase 2-3 ngày.

### 5. Memory Bank

Tạo folder `memory-bank/` với tài liệu dự án (xem phần tiếp theo).

### 6. Step-by-step Coding

Yêu cầu AI code TỪNG PHẦN nhỏ. Sau mỗi phần: test → commit → tiếp.

### 7. Test

Chạy app. Lỗi → mô tả cho AI → fix → commit.

### 8. Debug

Copy-paste error message. Yêu cầu AI giải thích trước, fix sau.

### 9. Refactor

Sau khi hoạt động: dọn code, đặt tên rõ ràng, xóa thừa.

### 10. Deploy

Push GitHub → Import Vercel → Auto deploy.

### 11. Share & Improve

Chia sẻ → thu thập feedback → cải tiến.

---

## Memory Bank - Bộ nhớ dự án

**Memory Bank** là thư mục `memory-bank/` trong project của bạn. Giúp AI agent hiểu project mà không cần đọc lại chat history.

```
memory-bank/
├── product-requirements.md   # Mô tả sản phẩm
├── tech-stack.md            # Công nghệ đã chọn
├── implementation-plan.md    # Kế hoạch từng phase
├── progress.md              # Tiến độ hàng ngày
├── architecture.md          # Cấu trúc folder/code
└── decisions.md             # Quyết định đã đưa ra
```

### Tại sao cần Memory Bank?

```
❌ KHÔNG CÓ: AI quên context sau 50 messages
✅ CÓ MEMORY BANK: AI đọc 6 files → hiểu project ngay
```

### Cách dùng

Mỗi ngày làm việc, bắt đầu bằng:

```
Hãy đọc memory-bank/ để hiểu project hiện tại.
Hiện tại chúng ta đang ở [phase X], task tiếp theo là [Y].
```

---

### Templates

#### product-requirements.md

```markdown
# Product Requirements

## Tên
[...]

## Vấn đề
[...]

## Người dùng
[...]

## Tính năng cốt lõi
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

## Env vars cần thiết
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
```

#### implementation-plan.md

```markdown
# Implementation Plan

## Phase 1: Foundation (Ngày 1-3)
- [ ] Setup project
- [ ] Setup Supabase
- [ ] Setup auth

## Phase 2: Core (Ngày 4-7)
- [ ] Feature A
- [ ] Feature B
```

#### progress.md

```markdown
# Progress

## Ngày [date]
**Hoàn thành:** [...]
**Vấn đề:** [...]
**Bước tiếp:** [...]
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

## D1: Chọn Supabase thay vì Firebase
**Lý do:** PostgreSQL quen thuộc hơn
**Date:** [ngày]
```

---

## Prompts cho AI Agent

### A. Viết PRD

```
Viết Product Requirements Document cho dự án sau:

Tên: [Tên]
Vấn đề: [Mô tả]
Người dùng: [Ai]
Ý tưởng: [Mô tả]

Format:
1. Problem Statement
2. Solution
3. User Stories
4. Core Features (tối đa 5)
5. Out of Scope
6. Success Metrics
```

### B. Chọn Tech Stack

```
Dự án: [Tên + mô tả]
Kinh nghiệm: [Có/không]
Thời gian: [...]
Quy mô: [Solo/nhỏ]

Đề xuất tech stack đơn giản nhất có thể. Giải thích từng lựa chọn.
```

### C. Tạo Memory Bank

```
Tạo thư mục memory-bank/ với 6 files:
- product-requirements.md
- tech-stack.md
- implementation-plan.md
- progress.md
- architecture.md
- decisions.md

Dùng templates sau:
[paste templates từ phần Memory Bank phía trên]
```

### D. Code từng bước

```
Tôi đang ở Phase [X], Task hiện tại: [Chi tiết]

Đọc memory-bank/ để hiểu project.
Chỉ làm task này. KHÔNG thêm tính năng ngoài scope.
1. Mô tả approach
2. Liệt kê files cần tạo/sửa
3. Viết code
4. Hướng dẫn test
```

### E. Tiếp tục sau context reset

```
Context đã reset. Đọc memory-bank/ và cho biết:
1. Project đang ở đâu?
2. Bước tiếp theo là gì?
3. Cần cập nhật progress.md không?
```

### F. Debug lỗi

```
Lỗi:
[paste error]

Hãy:
1. Phân tích nguyên nhân
2. Giải thích tại sao lỗi xảy ra
3. Đề xuất fix

KHÔNG tự sửa. Hỏi tôi trước.
```

### G. Refactor an toàn

```
Refactor đoạn code này:
[paste code]

Yêu cầu:
- Giữ nguyên functionality
- Đặt tên rõ ràng hơn
- Xóa dead code
- KHÔNG thay đổi logic
```

### H. Security review

```
Kiểm tra security cho các files này:
[paste key files]

Kiểm tra:
1. SQL injection
2. XSS
3. Exposed secrets/API keys
4. Improper auth
5. Input validation

Mỗi vấn đề: mô tả + mức độ + cách fix.
```

### I. Deployment guide

```
Hướng dẫn deploy lên Vercel cho:
Framework: [Next.js/Vite]
Database: [Supabase/Không]
Env vars cần: [list]

Gồm:
1. Build command
2. Cách set env vars
3. Verify deployment
4. Lỗi thường gặp
```

### J. Tạo README cho project

```
Viết README.md cho:
Tên: [Tên]
Mô tả: [...]
Stack: [...]
Features: [...]

Format:
1. Badge (build, license)
2. Mô tả ngắn
3. Features
4. Quick Start
5. Prerequisites
6. Environment Variables
7. Deployment
8. License
```

### K. Git commit helper

```
Commit cho thay đổi:
[paste diff hoặc mô tả]

Format Conventional Commits:
feat: [description]
fix: [description]
docs: [description]
refactor: [description]

Subject ≤50 chars, giải thích WHY ở body.
```

---

## Skills, Plugins, MCP, Commands, Hooks và Subagents

### Định nghĩa nhanh


| Khái niệm     | Làm gì?                                                | Beginner nên dùng?        |
| ------------- | ------------------------------------------------------ | ------------------------- |
| **Skills**    | Tập prompts/instructions cho AI hoàn thành task cụ thể | Học sau 1-2 tuần          |
| **Plugins**   | Mở rộng tính năng Cursor/Claude Code                   | Cài vài cái cơ bản        |
| **MCP**       | Giao thức để AI kết nối tools bên ngoài                | Học sau khi quen workflow |
| **Commands**  | Lệnh tắt cho AI agent (VD: `/test`, `/review`)         | Học khi dùng Claude Code  |
| **Hooks**     | Script tự chạy khi có sự kiện Git                      | Chưa cần lúc mới          |
| **Subagents** | AI agent con chạy task song song                       | Chưa cần, cho project lớn |
| **Rules**     | Instructions luôn áp dụng cho AI                       | Học sau khi hiểu project  |
| **Memory**    | Lưu context để AI hiểu project dài                     | DÙNG NGAY                 |


### Skills - Kỹ năng cho AI agent

Skills = bộ hướng dẫn chuyên sâu cho một loại task. Thay vì "viết test", dùng skill `test-driven-development` → AI tự biết: viết test trước, chạy fail, viết code, refactor.

**Cách cài skill cho Claude Code:**

```bash
claude plugin marketplace add anthropics/skills
claude plugin install document-skills
```

**Skills đáng thử đầu tiên:**

- `test-driven-development` - TDD workflow
- `git-commit-helper` - Viết commit message chuẩn
- `debugger` - Debug có hệ thống

### Plugins - Extensions cho Editor

**Nên cài cho người mới:**


| Plugin                    | Công dụng                                |
| ------------------------- | ---------------------------------------- |
| GitLens                   | Xem lịch sử commit, ai viết dòng nào     |
| Error Lens                | Hiện error ngay bên cạnh dòng lỗi        |
| ESLint                    | Auto-fix style issues                    |
| Prettier                  | Format code tự động                      |
| Tailwind CSS IntelliSense | Autocomplete cho Tailwind                |
| Codeium                   | AI autocomplete miễn phí (không cần key) |


### MCP - Model Context Protocol

MCP = giao thức cho phép AI agent kết nối với external tools (GitHub, database, filesystem...).

```
Không có MCP:
  AI → Chỉ đọc file trong project

Có MCP:
  AI → Đọc file
  AI → Tạo GitHub issues
  AI → Query database
  AI → Search web
  AI → Gửi Slack messages
```

### Commands - Lệnh tắt

Trong Claude Code, gõ `/` để xem commands có sẵn:


| Command    | Chức năng               |
| ---------- | ----------------------- |
| `/test`    | Viết tests              |
| `/review`  | Review code             |
| `/fix`     | Sửa lỗi trong file      |
| `/explain` | Giải thích code         |
| `/search`  | Tìm kiếm trong codebase |


### Hooks - Tự động khi có sự kiện

Hooks chạy script khi Git event xảy ra:

- **pre-commit:** Auto-format/lint trước commit
- **post-merge:** Thông báo khi pull code mới

Công cụ: **Husky** + **lint-staged**

### Rules - Instructions luôn áp dụng

Rules = instructions được load vào mọi chat session. Đặt trong `CLAUDE.md` hoặc `.cursor/rules/`.

### Subagents - AI con cho task song song

Subagents = AI agent chạy độc lập để làm một phần công việc. Ví dụ: agent chính viết code, subagent viết tests cùng lúc.

> **Nguyên tắc:** Người mới **không cần** tất cả cùng lúc. Bắt đầu đơn giản, thêm khi cần.

```
Tuần 1-2: Cursor + Memory Bank
Tuần 3-4: + Claude Code / Codex CLI + Commands cơ bản
Tuần 5-6: + Skills + MCP servers
Tuần 7+:  + Subagents + Rules + Hooks (khi project lớn)
```

---

## AI Agent Ecosystem - Repos đáng explore

Phần này tổng hợp các repo hữu ích nhất cho vibe coding. Tất cả star counts được xác minh từ GitHub (tháng 5/2026).

### Tổng hợp theo loại

#### Official Skills & Documentation


| Repo                                                                                    | Stars      | Mô tả                                           |
| --------------------------------------------------------------------------------------- | ---------- | ----------------------------------------------- |
| [anthropics/skills](https://github.com/anthropics/skills)                               | -          | Official skills từ Anthropic cho Claude         |
| [hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) | **41,009** | Ultimate curated list cho Claude Code ecosystem |


#### Skills Collections (nên khám phá)


| Repo                                                                                                                  | Stars      | Mô tả                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)                                   | **21,473** | 1,100+ skills từ Anthropic, Vercel, Stripe, Supabase... Compatible Claude Code, Codex, Cursor, Gemini CLI |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents)                 | **20,017** | 131+ specialized subagents cho Claude Code                                                                |
| [travisvn/awesome-claude-Skills](https://github.com/travisvn/awesome-claude-Skills)                                   | **11,764** | Claude Skills community collection                                                                        |
| [jeremylongshore/claude-code-plugins-plus-skills](https://github.com/jeremylongshore/claude-code-plugins-plus-skills) | ~1,800     | 425 plugins, 2,810 skills                                                                                 |
| [rohitg00/awesome-claude-code-toolkit](https://github.com/rohitg00/awesome-claude-code-toolkit)                       | ~1,707     | 135 agents, 35 skills, 176+ plugins, 42 commands, 20 hooks                                                |


#### Subagents & Workflow Orchestration


| Repo                                                                                                            | Stars      | Mô tả                                       |
| --------------------------------------------------------------------------------------------------------------- | ---------- | ------------------------------------------- |
| [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents)           | **20,017** | 131+ specialized subagents (đã nêu trên)    |
| [0xfurai/claude-code-subagents](https://github.com/0xfurai/claude-code-subagents)                               | 869        | 100+ production-ready specialized subagents |
| [therealtimex/claude-code-agents](https://github.com/therealtimex/claude-code-agents)                           | -          | 83 agents, 15 workflow orchestrators        |
| [shakacode/claude-code-commands-skills-agents](https://github.com/shakacode/claude-code-commands-skills-agents) | 34         | Commands, skills, agents từ ShakaCode team  |


#### Cursor-Specific


| Repo                                                                                                | Stars | Mô tả                                                                   |
| --------------------------------------------------------------------------------------------------- | ----- | ----------------------------------------------------------------------- |
| [cursor/plugins](https://github.com/cursor/plugins)                                                 | -     | Official Cursor plugins (Teaching, Continual Learning, Cursor Team Kit) |
| [d-padmanabhan/cursor-engineering-rules](https://github.com/d-padmanabhan/cursor-engineering-rules) | -     | 100+ production-grade rules (.mdc files), Agent Skills, commands, MCP   |
| [chrisboden/cursor-skills](https://github.com/chrisboden/cursor-skills)                             | -     | Role-based skill system với Skills MCP server                           |
| [agentstacktech/cursor-plugin](https://github.com/agentstacktech/cursor-plugin)                     | -     | 60+ MCP tools (Projects, Auth, Scheduler, Analytics, Webhooks)          |
| [skills-mcp/skills-mcp](https://github.com/skills-mcp/skills-mcp)                                   | -     | Skills MCP server - mang Skills pattern đến mọi MCP-compatible agent    |


#### Tools & Utilities


| Repo                                                                                              | Stars | Mô tả                                                     |
| ------------------------------------------------------------------------------------------------- | ----- | --------------------------------------------------------- |
| [github/github-mcp-server](https://github.com/github/github-mcp-server)                           | -     | GitHub MCP server - 90+ tools cho PR, issues, code search |
| [thedotmack/claude-mem](https://github.com/thedotmack/claude-mem)                                 | -     | Persistent memory cho Claude Code                         |
| [SuperClaude-Org/SuperClaude_Framework](https://github.com/SuperClaude-Org/SuperClaude_Framework) | -     | Framework với commands, personas, methodologies           |
| [davila7/claude-code-templates](https://github.com/davila7/claude-code-templates)                 | -     | Templates cho agents, commands, hooks, MCP                |


### Cách khám phá hiệu quả

```
1. Bắt đầu với hesreallyhim/awesome-claude-code (41K stars)
   → Hiểu toàn cảnh ecosystem

2. Thử VoltAgent/awesome-agent-skills (21K stars)
   → Tìm skill phù hợp với nhu cầu

3. Cài anthropics/skills (official)
   → Skill đầu tiên để thực hành

4. Mở rộng khi cần:
   → Cursor: d-padmanabhan/cursor-engineering-rules
   → Subagents: VoltAgent/awesome-claude-code-subagents
   → Workflow: rohitg00/awesome-claude-code-toolkit
```

---

## Skills & Plugins đáng cài nhất

### Cho Claude Code

**Cài đặt qua plugin marketplace:**

```bash
# Official Anthropic skills
claude plugin marketplace add anthropics/skills
claude plugin install document-skills

# VoltAgent ecosystem
claude plugin marketplace add VoltAgent/awesome-claude-code-subagents

# Documentation & review
claude plugin marketplace add davila7/claude-code-templates
```

**Các skills đáng thử đầu tiên:**

1. `**test-driven-development`** - Viết test trước, code sau, refactor cuối
2. `**git-commit-helper`** - Viết commit message theo Conventional Commits
3. `**debugger`** - Debug có hệ thống, không phải guess
4. `**security-audit`** - Kiểm tra lỗ hổng bảo mật

### Cho Cursor

**Cài trong Cursor (Extensions tab):**

- GitLens
- Error Lens
- ESLint
- Prettier
- Tailwind CSS IntelliSense
- Codeium (AI autocomplete miễn phí)

**Dùng cursor/plugins cho advanced:**

```bash
# Official Cursor plugins:
# - Cursor Team Kit (CI/code review workflows)
# - Continual Learning (tự động cập nhật AGENTS.md)
# - Agent Compatibility (workflow audits)
```

### Cho Claude Code & Codex CLI

**Cài đặt qua plugin marketplace cho Claude Code:**

```bash
# Official Anthropic skills
claude plugin marketplace add anthropics/skills
claude plugin install document-skills

# VoltAgent ecosystem
claude plugin marketplace add VoltAgent/awesome-claude-code-subagents

# Documentation & review
claude plugin marketplace add davila7/claude-code-templates
```

**Lưu ý:** Skills (SKILL.md) tương thích với cả Claude Code và Codex CLI. Cùng một skill có thể dùng cho cả hai agent.

**Các skills đáng thử đầu tiên:**

1. `**test-driven-development`** - Viết test trước, code sau, refactor cuối
2. `**git-commit-helper`** - Viết commit message theo Conventional Commits
3. `**debugger`** - Debug có hệ thống, không phải guess
4. `**security-audit`** - Kiểm tra lỗ hổng bảo mật

## MCP Servers thiết yếu

MCP servers cho phép AI agent truy cập external tools. Ba server quan trọng nhất cho Claude Code:

### 1. Filesystem MCP - Đọc/ghi file có kiểm soát

```bash
# Cài filesystem MCP
claude mcp add filesystem --transport stdio -- python -m uvicorn \
  --host localhost --port 8000 filesystem_mcp_server
```

### 2. GitHub MCP - Kết nối GitHub API

```bash
# Cài GitHub MCP
# Xem hướng dẫn chi tiết: https://github.com/github/github-mcp-server

# Sau khi cài, AI có thể:
# - Tạo/review PR
# - Quản lý issues
# - Search code trên repo
# - Tạo commits
```

### 3. Brave Search MCP - Tìm kiếm web

```bash
# Cài Brave Search
claude mcp add brave-search --transport stdio -- \
  npx -y @modelcontextprotocol/server-brave-search
```

**3 servers này là recommended setup cho hầu hết users:**

```
Filesystem: AI đọc/ghi file
GitHub:     AI quản lý code, PR, issues
Brave:      AI tìm kiếm thông tin
```

### Cách cài MCP cho Claude Code

```bash
# Liệt kê servers đã cài
claude mcp list

# Xem available servers
claude mcp add --help

# Ví dụ cài server khác
claude mcp add git --transport stdio -- git-mcp-server
```

---

## Claude Code & Codex Tips

### Tips từ EnzeD/vibe-coding

#### Claude Code & Codex CLI

- **Trong terminal của VS Code:** Chạy Claude Code hoặc Codex CLI trong terminal tích hợp của VS Code để xem diffs và cung cấp thêm context mà không cần rời workspace.
- `**/rewind` (Claude Code):** Dùng command này để quay project về trạng thái trước đó nếu một iteration không đạt yêu cầu.
- **Custom commands:** Tạo helper như `/explain $arguments` để trigger prompt: *"Do a deep-dive on the code and understand how $arguments works. Let me know when you understand, then I will give you the task."* — model sẽ kéo context phong phú trước khi edit.
- **Clearing context:** Xóa context thường xuyên với `/clear` hoặc `/compact` nếu vẫn cần conversation trước đó. Giữ context dưới 50-60% để đạt hiệu suất tốt nhất.
- `**/init` (Claude Code):** Dùng command này khi khởi tạo project — nó sẽ đọc memory-bank files và tạo rules để hướng dẫn LLM.
- **Git thường xuyên:** Commit sau mỗi milestone nhỏ. Nếu prompt thất bại: `git reset` và thử lại với prompt mới.
- **Save time (có thể mất kiểm soát):** Dùng `claude --dangerously-skip-permissions` hoặc `codex --yolo` để bỏ qua tất cả confirmations — chỉ dùng khi đã quen workflow.

#### Other Tips

- **Small Edits & Great Marketing Copy:** Dùng **GPT-5.5 (high)** trong Codex
- **Generate 2D Sprites:** Dùng **ChatGPT** hoặc **Nano Banana Pro**
- **Generate 3D Assets:** Dùng **Trellis**, **Tripo**, hoặc **Hunyuan**
- **Generate Music:** Dùng **Suno**, **ElevenLabs**
- **Generate Sound Effects:** Dùng **ElevenLabs**
- **Generate Video:** Dùng **Sora 2**, **Veo 3**

#### Better Prompt Outputs

- Thêm vào prompt: *"Think as long as needed to get this right. I am not in a hurry. Ask me questions if I am not precise enough."*
- Với **Codex:** Yêu cầu rõ ràng một planning pass, ràng buộc chặt chẽ, và deep reasoning trước khi execute.
- Với **Claude Code:** Dùng trigger phrases cho reasoning sâu hơn:

```
`think` < `think hard` < `think harder` < `ultrathink`
```

#### Troubleshooting Khi Stuck

- **Prompt thất bại:** Dùng `/rewind` (Claude Code) hoặc `git reset` (Codex) rồi refine prompt.
- **Bug/Error:** Mở browser console (`F12`), copy error, paste vào chat. Hoặc cài [BrowserTools](https://browsertools.agentdesk.ai/installation) để tự động capture.
- **Thật sự stuck:** Dùng [RepoPrompt](https://repoprompt.com/) hoặc [uithub](https://uithub.com/) để đưa toàn bộ codebase vào một file và hỏi **GPT-5.5 (high)**.
- **Extreme vibe:** Cài [Superwhisper](https://superwhisper.com) để nói chuyện với Claude/GPT thay vì gõ.

---

## Git Workflow

### Minimal workflow

```bash
git init                    # Khởi tạo (chỉ 1 lần)
git status                  # Xem thay đổi
git add .                   # Stage tất cả
git commit -m "feat: ..."   # Lưu
git remote add origin URL    # Kết nối GitHub (chỉ 1 lần)
git push -u origin main     # Đẩy lên
```

### Nguyên tắc vàng

```
⚠️ COMMIT SAU MỖI BƯỚC HOẠT ĐỘNG

Tuần này tôi thấy nhiều người code 3 tiếng không commit rồi
tự hỏi "sao AI làm hỏng hết rồi." Commit như save game.

- Mỗi phần nhỏ xong → commit
- Trước khi thử ý mới → commit
- Cuối ngày → commit
```

### Git như safety net


| Tình huống              | Hành động                       |
| ----------------------- | ------------------------------- |
| Bắt đầu ngày mới        | `git pull`                      |
| AI sắp làm thay đổi lớn | `git commit` trước              |
| Code xong 1 phần nhỏ    | `git commit` ngay               |
| Muốn thử ý mới          | `git checkout -b feature/x`     |
| Hỏng mọi thứ            | `git checkout -- .` để quay lại |


---

## Deployment

### Deploy lên Vercel (khuyến nghị)

```bash
# 1. Push code lên GitHub
git add . && git commit -m "feat: ready to deploy"
git push

# 2. Vào vercel.com → Import Project → Chọn repo
# 3. Vercel tự nhận diện framework
# 4. Thêm Environment Variables nếu cần
# 5. Deploy → có URL ngay!
```

### Setup Environment Variables

```
Vercel Dashboard → Project → Settings → Environment Variables

NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx
```

> **Lưu ý:** `NEXT_PUBLIC_` prefix = public, embed vào bundle. Chỉ dùng cho URL và anon key. Tuyệt đối không public secret keys.

### Checklist trước deploy

- `npm run build` chạy thành công
- Tất cả env vars đã set trên Vercel
- `.gitignore` có `.env`
- Đã commit mọi thứ
- Test local trước (`npm run dev`)

---

## Security Checklist

```
🚨 VÀNG: AI sinh code NHANH nhưng KHÔNG BẢO MẬT.
LUÔN kiểm tra security trước deploy.
Ap dụng OWASP Top 10 for LLM 2025 + OWASP Agentic AI 2026.
```

### Tuyệt đối không làm

```
❌ Commit .env file
❌ Để API key trong code
❌ Gửi secret lên GitHub
❌ Validate chỉ phía frontend cho critical operations
```

### MCP Security (2026)

```markdown
Khi dùng MCP servers, chú ý:
- [ ] Chỉ cài MCP server từ nguồn đáng tin
- [ ] Review quyền MCP server trước khi cấp
- [ ] Không đưa MCP server untrusted vào production
- [ ] Rate limiting trên MCP endpoints
- [ ] Audit log cho MCP tool calls
- [ ] Sanitize input trước khi gửi qua MCP
```

### OWASP Top 10 for Agentic AI (2026)

```markdown
Với AI agents có action capabilities:
- [ ] **Excessive Agency**: Giới hạn actions mà agent được phép làm
- [ ] **Goal Hijacking**: Validate agent goals không bị thay đổi
- [ ] **Sandboxing**: Chạy agent trong sandboxed environment
- [ ] **Human-in-the-loop**: Confirm destructive actions
- [ ] **Credential Management**: Agent không access credentials trực tiếp
```

Reference: [OWASP Top 10 for Agentic AI](https://genai.owasp.org/)

### Sample .gitignore

```gitignore
# Dependencies
node_modules/

# Build
dist/
build/
.next/

# Environment variables - BẮT BUỘC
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

### Nếu lỡ commit secret

```bash
# 1. Xóa khỏi history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# 2. Push lại
git push origin --force --all

# 3. KHẨN CẤP: Rotate secret ngay!
# Tạo key mới trên Supabase → Update Vercel env vars → Không dùng key cũ
```

### Prompt security review

```
Kiểm tra security cho dự án này:
1. SQL injection
2. XSS
3. Auth bypass
4. Exposed secrets
5. Improper access control

Mỗi vấn đề: mô tả + mức độ (High/Medium/Low) + cách fix.
```

---

## Xử lý lỗi thường gặp

### `npm: command not found`

**Fix:** Cài Node.js từ [https://nodejs.org/](https://nodejs.org/) → Restart terminal hoàn toàn.

### App local OK, Vercel lỗi

```
1. Build local: npm run build
2. Kiểm tra env vars trên Vercel
3. Xem build logs trên Vercel Dashboard
4. Verify build command: npm run build
5. Verify output directory: dist/ hoặc .next/
```

### Environment variable undefined

```
1. Tạo .env.local (KHÔNG push lên GitHub)
2. Restart dev server: npm run dev
3. Thêm vào Vercel: Project → Settings → Environment Variables
```

### AI quên context

```
Dùng prompt E (tiếp tục sau context reset):
"Hãy đọc memory-bank/ và cho biết tiến độ project."
```

### Git push thất bại

```bash
# Unrelated histories
git pull origin main --allow-unrelated-histories
git push

# Auth error → Generate new token
# Settings → Developer settings → Personal access tokens
git remote set-url origin https://github.com/user/repo.git
```

### Merge conflict

```
1. Git đánh dấu file có conflict
2. Mở file → quyết định giữ phần nào
3. Xóa <<<<<<<, =======, >>>>>>>
4. git add . && git commit && git push
```

---

## Tài nguyên chính thức

### AI Coding Agents


| Công cụ           | Link                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------ |
| Claude Code docs  | [https://code.claude.com/docs/en/quickstart](https://code.claude.com/docs/en/quickstart)                           |
| Claude Code setup | [https://code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup)                                     |
| Claude Code npm   | [https://www.npmjs.com/package/@anthropic-ai/claude-code](https://www.npmjs.com/package/@anthropic-ai/claude-code) |
| Codex CLI         | [https://openai.github.io/codex/](https://openai.github.io/codex/)                                                 |
| Codex CLI GitHub  | [https://github.com/openai/codex](https://github.com/openai/codex)                                                 |
| Codex App         | [https://codex.ai/](https://codex.ai/)                                                                             |
| Cursor            | [https://cursor.com/](https://cursor.com/)                                                                         |


### Agent Ecosystem


| Tài nguyên                              | Link                                                                                                                     |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Anthropic Official Skills               | [https://github.com/anthropics/skills](https://github.com/anthropics/skills)                                             |
| VoltAgent awesome-agent-skills          | [https://github.com/VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills)                   |
| VoltAgent awesome-claude-code-subagents | [https://github.com/VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) |
| hesreallyhim awesome-claude-code        | [https://github.com/hesreallyhim/awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code)               |
| rohitg00 awesome-claude-code-toolkit    | [https://github.com/rohitg00/awesome-claude-code-toolkit](https://github.com/rohitg00/awesome-claude-code-toolkit)       |
| GitHub MCP Server                       | [https://github.com/github/github-mcp-server](https://github.com/github/github-mcp-server)                               |
| Model Context Protocol                  | [https://modelcontextprotocol.io/](https://modelcontextprotocol.io/)                                                     |
| EnzeD/vibe-coding                       | [https://github.com/EnzeD/vibe-coding](https://github.com/EnzeD/vibe-coding)                                             |


### AI Tools cho Vibe Coding


| Tool         | Mục đích                          | Link                                                                                             |
| ------------ | --------------------------------- | ------------------------------------------------------------------------------------------------ |
| Superwhisper | Voice → AI (nói thay vì gõ)       | [https://superwhisper.com](https://superwhisper.com)                                             |
| BrowserTools | Auto-capture browser errors       | [https://browsertools.agentdesk.ai/installation](https://browsertools.agentdesk.ai/installation) |
| RepoPrompt   | Đưa codebase vào 1 file để hỏi AI | [https://repoprompt.com](https://repoprompt.com)                                                 |
| uithub       | Codebase summarization            | [https://uithub.com](https://uithub.com)                                                         |
| Suno         | Generate music                    | [https://suno.ai](https://suno.ai)                                                               |
| ElevenLabs   | Generate sound effects & voice    | [https://elevenlabs.io](https://elevenlabs.io)                                                   |
| Trellis      | Generate 3D assets                | [https://trellis3d.ai](https://trellis3d.ai)                                                     |
| Tripo        | Generate 3D assets                | [https://tripo3d.ai](https://tripo3d.ai)                                                         |

| [Claude Fable](https://www.anthropic.com/claude-fable) | Image generation voi AI agent     | [https://www.anthropic.com/claude-fable](https://www.anthropic.com/claude-fable) |
| [Gemini CLI](https://github.com/google/gemini-cli)   | Google AI CLI voi Gemini model   | [https://github.com/google/gemini-cli](https://github.com/google/gemini-cli) |


### Backend & Deployment


| Công cụ  | Link                                                         |
| -------- | ------------------------------------------------------------ |
| Supabase | [https://supabase.com/](https://supabase.com/)               |
| Firebase | [https://firebase.google.com/](https://firebase.google.com/) |
| Vercel   | [https://vercel.com/](https://vercel.com/)                   |


### AI Agent Frameworks (2026)

| Framework | Language | Use case |
|-----------|----------|----------|
| [PydanticAI](https://ai.pydantic.dev/) | Python | Type-safe AI agents |
| [LangGraph](https://langchain-ai.github.io/langgraph/) | Python/JS | Complex AI workflows |
| [CrewAI](https://crewai.com/) | Python | Multi-agent systems |
| [AutoGen](https://microsoft.github.io/autogen/) | Python | Microsoft agent framework |
| [Dify](https://dify.ai/) | Self-hosted | No-code AI workflows |

### Communities & Learning


| Tài nguyên                     | Link                                                                                   |
| ------------------------------ | -------------------------------------------------------------------------------------- |
| roadmap.sh - Vibe Coding Tools | [https://roadmap.sh/vibe-coding/best-tools](https://roadmap.sh/vibe-coding/best-tools) |
| OWASP Top 10 for LLM 2025 | [https://owasp.org/www-project-top-10-for-llm-applications/](https://owasp.org/www-project-top-10-for-llm-applications/) |
| OWASP Agentic AI Top 10 2026 | [https://genai.owasp.org/](https://genai.owasp.org/) |


---

## Đóng góp & Liên hệ

Mọi đóng góp đều được hoan nghênh! Tạo issue hoặc pull request tại repo.

---

## Lời kết

**Bây giờ, hãy BẮT ĐẦU.**

Chọn dự án #1 (Personal Landing Page). Setup Cursor. Copy prompt. Deploy lên Vercel.

```
Ngày 1: Tools cài xong + "Hello World" chạy
Ngày 2: Landing page hoàn thành + deploy
Ngày 3: Đăng lên GitHub + chia sẻ
```

**Hãy star repo này** nếu hữu ích, và **chia sẻ cho người muốn bắt đầu xây dựng với AI.**

---

*From idea to product, with AI.*