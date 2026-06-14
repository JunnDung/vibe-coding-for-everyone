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
- [7 Lỗi Vibe Coding Phổ Biến Nhất](#7-lỗi-vibe-coding-phổ-biến-nhất-2026)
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

Để bắt đầu vibe coding, bạn có 4 lựa chọn chính. **Khuyến nghị cho người mới:** Bắt đầu với **Cursor (free Hobby tier)** để làm quen GUI, sau đó thêm **Claude Code** hoặc **Codex CLI** khi cần delegate cả task lớn.

| Agent | Model mạnh nhất | Giao diện | Free tier? | Phù hợp với |
|-------|-----------------|-----------|------------|--------------|
| **Cursor 3** | Composer 2 (Cursor's own) + Opus 4.8 | GUI editor | Có (Hobby) | Người mới, thích IDE trực quan |
| **Claude Code** v2.1.175 | Opus 4.8 / Fable 5 | Terminal | Không (cần Pro/API) | Deep work, refactor phức tạp |
| **Codex CLI** v0.139.0 | GPT-5.5 | Terminal | Có ($5-18 trial) | Terminal-first, GitHub automation |
| **GitHub Copilot CLI** | GPT-5 | Terminal | Có (limited) | Dev đã quen GitHub ecosystem |

> **SKILL.md và MCP tương thích với cả 4 agent.** Viết một lần, dùng cho nhiều tool.

### So sánh nhanh

| Tiêu chí             | Claude Code                   | Codex CLI                     | Cursor 3                      |
| -------------------- | ---------------------------- | ----------------------------- | ----------------------------- |
| **Model mạnh nhất**  | Opus 4.8 / Fable 5            | GPT-5.5                       | Composer 2 + Opus 4.8         |
| **Model rẻ nhất**    | Sonnet 4.8 (Pro, $20/tháng)  | codex-mini-latest (free)      | Auto mode (Hobby: $0)         |
| **Hoạt động ở**      | Terminal / IDE / VS Code ext  | Terminal                       | Desktop IDE (VS Code fork)    |
| **Khả năng**         | Multi-file, deep reasoning   | Multi-file, GitHub-native     | Multi-file, visual diff       |
| **Chi phí**          | Cần Claude Pro / API key     | Free trial / Plus $20         | Free Hobby / Pro $20          |
| **Skills**           | SKILL.md (chuẩn)              | SKILL.md (chuẩn)              | SKILL.md (qua MCP)            |
| **MCP**              | Hỗ trợ mạnh                   | Hỗ trợ                        | Hỗ trợ                        |
| **GitHub-native**    | Có                            | Rất mạnh                      | Qua extension                  |
| **Deep Research**    | Sonnet 4.8 + Opus 4.8        | Tích hợp sẵn                  | Không                          |
| **Phù hợp**          | Deep work, refactor phức tạp  | Daily tasks, fast prototyping | Visual coding, học nhanh       |


### Khuyến nghị theo tình huống

| Bạn là ai? | Dùng gì? |
|------------|----------|
| **Người mới muốn GUI, không muốn học terminal** | **Cursor** (Hobby free) — Composer 2 + Tab + Cmd+K |
| **Ngân sách $0, thích terminal** | **Codex CLI** (OpenAI trial $5-18) hoặc **Cursor Hobby** |
| **Cần deep reasoning, refactor phức tạp** | **Claude Code** (Opus 4.8) |
| **Workflow GitHub-heavy, muốn delegate task tự động** | **Codex CLI** + Codex Cloud |
| **Dùng cho production, muốn context dài nhất** | **Claude Code** (Fable 5 = 1M tokens) |
| **Kết hợp tất cả** | Cursor làm editor chính + Claude Code/Codex CLI cho task lớn |

> **Điểm quan trọng:** Skills (SKILL.md) và MCP tương thích với **cả 4 agent**. Skills viết cho Claude Code có thể dùng cho Codex và ngược lại.

### Cursor 3 — Tóm tắt nhanh

**Phiên bản:** Cursor 3 (04/2026) — VS Code fork tích hợp AI sâu.

**Model riêng:** Composer 2 (200K context, ~86% rẻ hơn Composer 1.5, exclusive cho Cursor IDE — không qua API).

**3 chế độ chính:**

| Chế độ | Phím tắt | Dùng khi |
|--------|-----------|----------|
| **Tab** | `Tab` | Autocomplete inline — boilerplate, imports |
| **Cmd+K** | `Ctrl+K` | Edit nhanh trong file đang mở |
| **Composer/Agent** | `Cmd+I` | Multi-file autonomous — task phức tạp |
| **Plan Mode** | (toggle) | Xem trước thay đổi trước khi apply |
| **Ask Mode** | (toggle) | Hỏi Q&A, không sửa code |

**Pricing (06/2026):** Hobby $0 | Pro $20 | Pro+ $60 | Ultra $200 (xem phần 4. Cursor bên dưới để biết chi tiết)

**Tip cho người mới:** Tạo file `.cursorrules` ở root project để set rules cho AI ngay từ ngày 1.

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

**Phiên bản mới nhất:** Cursor 3 (tháng 4/2026) — VS Code fork tích hợp AI sâu.

**Model riêng:** Composer 2 (200K context, ~86% rẻ hơn Composer 1.5, **chỉ có trên Cursor IDE** — không qua API).

```bash
# Tải từ https://cursor.com/
# Cursor = VS Code fork, tương thích với mọi extension VS Code
# Đăng ký tài khoản → mở folder project → bắt đầu code
```

**3 chế độ code chính:**

| Chế độ | Phím tắt | Dùng khi |
|--------|-----------|----------|
| **Tab** | `Tab` | Autocomplete inline — boilerplate, imports |
| **Cmd+K** | `Ctrl+K` | Edit nhanh trong file đang mở |
| **Composer/Agent** | `Cmd+I` | Multi-file autonomous — task phức tạp |
| **Plan Mode** | Toggle trên panel | Xem trước thay đổi trước khi apply |
| **Ask Mode** | Toggle trên panel | Hỏi Q&A, không sửa code |

**Pricing (06/2026):**

| Plan | Giá | Bao gồm |
|------|-----|---------|
| **Hobby** | $0 | Tab completions + agent requests giới hạn |
| **Pro** | $20/tháng | Unlimited Tab + Auto, $20 credit pool |
| **Pro+** | $60/tháng | 3x credit pool |
| **Ultra** | $200/tháng | 20x credit pool, priority access |

**Tính năng nâng cao (06/2026):**

- **Async Subagents** (01/2026): Subagent sinh subagent, hỗ trợ multi-level task
- **Background Agents** (02/2026): Chạy trong cloud VM, tối đa 8 agents song song
- **Plugins & Marketplace** (02/2026): MCP-based plugins (Amplitude, AWS, Figma, Linear, Stripe)
- **/btw command** (04/2026): Để lại note cho AI giữa task
- **Auto mode**: Cursor tự chọn model rẻ nhất phù hợp

**Setup ngày đầu:**

1. Tải Cursor từ [https://cursor.com](https://cursor.com)
2. Đăng ký tài khoản (Google/GitHub)
3. Mở folder project (`File → Open Folder`)
4. Tạo file `.cursorrules` ở root project — set rules cho AI
5. Thử `Tab` để autocomplete, `Cmd+K` để chat, `Cmd+I` để compose

**Trong Cursor, cài thêm các extension hữu ích:**

- **GitLens** — xem git history trong editor
- **ESLint** — bắt lỗi JavaScript/TypeScript
- **Prettier** — auto-format code
- **Tailwind CSS IntelliSense** — gợi ý class Tailwind
- **Error Lens** — hiển thị lỗi ngay tại dòng code
- **Codeium** — AI autocomplete miễn phí thay thế

**Tip:** Cursor 3 có thể tự động cập nhật file `AGENTS.md` qua plugin **Continual Learning** — agent sẽ học từ feedback của bạn qua các session.

**Khi nào KHÔNG nên dùng Cursor?**

- Bạn đã quen VS Code thuần và không muốn đổi editor
- Workflow GitHub-heavy hơn là edit code (dùng Codex CLI thay thế)
- Cần chạy agent trên server/CI/CD (không có GUI)

> **Combo phổ biến nhất 2026:** Cursor làm editor chính + Claude Code hoặc Codex CLI để delegate cả task lớn từ terminal.

### 5. Claude Code

**Phiên bản mới nhất:** Claude Code v2.1.175 (12/06/2026) — cập nhật gần như mỗi ngày.

**Model mạnh nhất:** Claude Opus 4.8 (mặc định, `xhigh` effort) — yêu cầu Claude Pro subscription hoặc API billing.

**Model cao cấp nhất:** Claude Fable 5 (Mythos-class, 1M context) — phát hành 09/06/2026, dành cho task khó nhất.

```bash
# Cài qua npm
npm install -g @anthropic-ai/claude-code

# Hoặc chạy không cần cài
npx @anthropic-ai/claude-code

# Xác nhận
claude --version
```

**Setup lần đầu:**

1. Chạy `claude` lần đầu
2. Đăng nhập với Anthropic API key → [https://console.anthropic.com/](https://console.anthropic.com/)
3. (Hoặc dùng Claude Pro account: [https://claude.ai/](https://claude.ai/))
4. Chọn model mặc định (Opus 4.8 / Sonnet 4.8 / Fable 5)

**Lệnh quan trọng cần biết ngay:**

| Lệnh | Chức năng |
|------|-----------|
| `claude` | Mở interactive session |
| `claude "task..."` | Chạy task một lần, thoát |
| `claude -c` | Tiếp tục conversation gần nhất |
| `claude -r` | Resume session cũ |
| `claude -p "..."` | Print response, không tương tác |
| `/init` | Khởi tạo project — đọc memory-bank, tạo rules |
| `/clear` | Xóa context (giữ 50-60% để chạy nhanh) |
| `/compact` | Nén context thông minh, giữ thông tin quan trọng |
| `/rewind` | Quay lại trạng thái trước đó |
| `/agents` | Quản lý & dispatch parallel subagents |
| `/fork` | Spawn background subagent với full context |
| `/model` | Chuyển đổi model (Opus/Sonnet/Haiku/Fable) |
| `/effort` | Đổi effort: low/medium/high/xhigh/ultracode |
| `/voice` | Toggle push-to-talk voice input |
| `/simplify` | Review & cleanup code (4 agents song song) |
| `/deep-research` | Tìm kiếm web, tổng hợp có trích dẫn |
| `/schedule` | Tạo routine chạy trên cloud Anthropic |
| `/reload-skills` | Re-scan skills folder không cần restart |

**Effort levels (chọn mức độ "suy nghĩ" của Claude):**

| Level | Khi nào dùng |
|-------|--------------|
| `low` | Sửa typo, đổi tên biến |
| `medium` | Edit code thông thường |
| `high` | Thêm tính năng nhỏ, fix bug |
| `xhigh` | **Mặc định cho coding/agentic** — refactor, debug khó |
| `ultracode` | **Session-only** — kết hợp `xhigh` + auto dynamic workflow orchestration. Chỉ bật khi task lớn nhiều file. |

**Tip vàng:** Bật `/effort ultracode` cho refactor/migration phức tạp → xong việc → `/effort high` lại. Không để ultracode chạy cả session.

**Lệnh CLI hữu ích:**

```bash
# Chạy với model cụ thể
claude --model claude-opus-4-8

# Đổi effort qua CLI
claude --effort xhigh

# Bỏ qua tất cả permission (cẩn thận!)
claude --dangerously-skip-permissions

# Chạy trong git worktree riêng
claude --worktree

# Chạy ở safe mode (tắt CLAUDE.md, skills, hooks, MCP)
claude --safe-mode
```

**Cấu hình cơ bản:**

```bash
# ~/.claude.json hoặc dùng lệnh
claude config set --global editor "code"           # Editor mặc định
claude config set --global model claude-opus-4-8   # Model mặc định
claude config set --global effortLevel xhigh       # Effort mặc định
```

**Cài đặt Skills & Plugins:**

```bash
# Thêm marketplace chính thức của Anthropic
claude plugin marketplace add anthropics/skills
claude plugin install document-skills

# Cộng đồng: thư viện skills lớn nhất
claude plugin marketplace add VoltAgent/awesome-claude-code-subagents
```

> **Chi tiết về Skills, Plugins, MCP xem ở phần riêng bên dưới.**

### 6. Codex CLI

**Phiên bản mới nhất:** Codex CLI v0.139.0 (09/06/2026) — 91K GitHub stars, cập nhật hàng tuần.

**Model mạnh nhất:** GPT-5.5 (40K context) — yêu cầu Plus/Pro/Business subscription (~$20/tháng) hoặc dùng free tier với `codex-mini-latest`.

**Cài đặt (3 cách):**

```bash
# Cách A: npm (cross-platform)
npm install -g @openai/codex@latest

# Cách B: macOS/Linux standalone installer
curl -fsSL https://chatgpt.com/codex/install.sh | sh

# Cách C: Windows PowerShell
powershell -ExecutionPolicy ByPass -c "irm https://chatgpt.com/codex/install.ps1 | iex"

# Xác nhận
codex --version
```

> **Yêu cầu:** Node.js 22+ (khuyến nghị 24). Trên Windows nên dùng WSL2 hoặc standalone installer.

**Setup lần đầu:**

1. Chạy `codex` lần đầu
2. Chọn: (1) Sign in với ChatGPT account, hoặc (2) Paste OpenAI API key
3. Chọn model mặc định (GPT-5.5 hoặc codex-mini-latest)

Hoặc set key thủ công:

```bash
export OPENAI_API_KEY=sk-...           # Lấy từ https://platform.openai.com/api-keys
codex
```

**Lệnh quan trọng cần biết ngay:**

| Lệnh | Chức năng |
|------|-----------|
| `codex` | Mở interactive shell |
| `codex "task..."` | Chạy task một lần |
| `codex --model <model>` | Chọn model (`gpt-5.5`, `o3`, `o4-mini`, `codex-mini-latest`) |
| `codex --project <path>` | Trỏ vào project directory cụ thể |
| `codex resume --last` | Tiếp tục session gần nhất |
| `codex fork --last` | Fork session gần nhất |
| `/init` | Tạo file `AGENTS.md` cho project |
| `codex doctor` | Kiểm tra môi trường (editor, env vars) |
| `Ctrl+C` hoặc `exit` | Thoát |

**Tip:** Codex CLI mặc định chạy trong sandbox. Khi thấy prompt xin phép, đọc kỹ trước khi approve — Codex từ chối các thao tác nguy hiểm theo mặc định.

**Tại sao Codex CLI?**

- **Free tier:** $5-18 credits trial khi tạo OpenAI account mới → dùng được hàng trăm lượt
- **Plus plan ($20/tháng):** Gồm GPT-5.5 + Codex
- **Skills (SKILL.md):** Tương thích với Claude Code
- **GitHub-native:** Codex Cloud launch autonomous tasks trực tiếp từ repo
- **Khởi động nhanh:** Built in Rust, memory footprint thấp
- **MCP support:** Tốt, config trong `~/.codex/config.toml`

**Lỗi thường gặp khi cài:**

```bash
# Lỗi: "command not found: codex"
→ Node.js chưa cài hoặc PATH chưa có npm global bin
→ Fix: cài Node.js 22+, restart terminal

# Lỗi: "No credentials found"
→ Chưa đăng nhập / chưa set OPENAI_API_KEY
→ Fix: chạy `codex` và đăng nhập lại

# Lỗi trên Windows: "Cannot find module..."
→ Đang dùng PowerShell thay vì WSL2
→ Fix: cài WSL2 hoặc dùng standalone installer
```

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

## 7 Lỗi Vibe Coding Phổ Biến Nhất (2026)

Dựa trên 1,000+ dự án vibe coding thất bại, đây là 7 lỗi giết chết project nhiều nhất. Đọc kỹ trước khi bắt đầu.

### Lỗi #1: Tin tưởng mù quáng vào code AI

**Vấn đề:** Code AI trông có vẻ đúng. Nó compile. Test pass. Demo chạy. Nhưng nó âm thầm fail ở edge cases — mảng rỗng, null values, input format lạ. Nghiên cứu cho thấy ~45% code do AI sinh ra có lỗ hổng bảo mật; chỉ 55% được coi là an toàn.

**Fix:** Nếu bạn không giải thích được code cho dev junior, bạn chưa hiểu đủ để deploy. Dùng `// TODO: verify this logic` làm marker để review sau.

### Lỗi #2: Xây dựng không có kiến trúc

**Vấn đề:** Cách tiếp cận "generate and hope". Không có plan → AI tự bịa → codebase thành "rừng rậm" với pattern xung đột, workaround trùng lặp, 3 file xử lý cùng routing. Không thể debug được nữa.

**Fix:** Dành 10 phút phác thảo folder structure và main components trước khi prompt. Ngay cả plan sơ sài cũng ngăn được "rừng rậm".

### Lỗi #3: Tạo technical debt nhanh hơn khả năng trả

**Vấn đề:** AI thích nói "yes, and" — bạn hỏi 1 feature, nó generate cả framework. Codebase phình ra trước khi bạn nhận ra. Đến tháng thứ 3, thêm gì cũng break 3 thứ khác.

**Fix:** Sau mỗi session AI, dành 5 phút review. Xóa thứ không cần. Refactor code "gần đúng" thay vì work-around.

### Lỗi #4: Bỏ qua security vì "AI biết nó đang làm gì"

**Vấn đề:** AI models reproduce insecure patterns từ training data. XSS xuất hiện trong 86% case AI-generated. Hardcoded API keys trong client-side code là chuyện thường.

**Fix:** Security là việc của bạn, không phải của AI. Chạy `npm audit`, validate tất cả input, không bao giờ commit file `.env`.

### Lỗi #5: Không hiểu những gì đang deploy

**Vấn đề:** Bạn ship Next.js app lên Vercel. Bạn không biết nó dùng Server Actions với environment variables chưa set trong production. Nó chạy local. Nó fail ở prod.

**Fix:** Trước khi deploy, kiểm tra: environment variables, database connection strings, API keys, CORS settings. Dùng Vercel preview deployments (miễn phí) để bắt issue trước khi lên production.

### Lỗi #6: Xây dựng cô lập (không version control)

**Vấn đề:** Không git. Không commit. Nếu AI corrupt file hoặc bạn break gì đó, không quay lại được. Project chết cùng laptop.

**Fix:** `git init` ngày 1. Commit sau mỗi thay đổi có ý nghĩa. Cloud backup qua GitHub miễn phí và tự động.

### Lỗi #7: Bỏ qua testing

**Vấn đề:** Mọi project trong "Vibe Coding Graveyard" đều thiếu test. Mọi project sống sót đều có test. Correlation tuyệt đối.

**Fix:** Không cần 100% coverage. Bắt đầu với: một test cho mỗi feature cover happy path + một edge case. Dùng `npm test` hoặc Playwright. AI có thể giúp viết test.

### Checklist trước khi deploy

```
□ Test trên local kỹ càng
□ .env KHÔNG commit (kiểm tra git status)
□ npm audit không có lỗi critical
□ Đã test trên mobile (nếu là web app)
□ Đã test edge cases: empty, null, large input
□ Environment variables đã set trên hosting
□ Domain/SSL đã cấu hình
□ Đã có basic monitoring (Sentry, Vercel Analytics)
```

> **Nguyên tắc vàng:** Nếu không test được trên local, đừng deploy. Nếu không giải thích được code, đừng commit.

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

**MCP (Model Context Protocol)** là chuẩn mở của Anthropic (cuối 2024) cho phép AI assistants kết nối với external tools. Nghĩ nó như "USB-C cho AI" — cài một lần, dùng cho Claude, Cursor, Windsurf, VS Code.

### TOP 6 MCP servers cho người mới (06/2026)

| # | Server | Lệnh cài | Làm gì | Khi nào dùng |
|---|--------|----------|--------|--------------|
| 1 | **Filesystem** | `npx -y @modelcontextprotocol/server-filesystem [path]` | Đọc/ghi file trên máy | **Luôn luôn** — nền tảng. Không có nó AI không thấy code. |
| 2 | **GitHub** | `npx -y @modelcontextprotocol/server-github` (+ `GITHUB_PERSONAL_ACCESS_TOKEN`) | Browse repos, tạo issues, manage PRs | Khi cần AI làm việc với GitHub. |
| 3 | **Supabase** | `npx -y @supabase/mcp-server-supabase@latest` (+ `SUPABASE_ACCESS_TOKEN`) | Query DB, chạy migration, manage Edge Functions | Khi dùng Supabase làm backend. **v0.7.0 (03/2026)** |
| 4 | **PostgreSQL** | `npx -y @modelcontextprotocol/server-postgres [connection-string]` | Run read-only SQL queries | Khi có raw Postgres DB (Supabase direct URL). |
| 5 | **Fetch** | `npx -y @modelcontextprotocol/server-fetch` | Convert URL thành markdown sạch | Khi AI cần đọc web pages, docs, APIs. |
| 6 | **Brave Search** | `npx -y @modelcontextprotocol/server-brave-search` (+ `BRAVE_API_KEY` free tại brave.com/search/api) | Real web search từ trong AI | Khi cần thông tin live, current. |

### Bắt đầu với 2 server này

Cho 90% người mới, chỉ cần **Filesystem + Supabase** là đủ:

```bash
# 1. Filesystem — đọc/ghi file
claude mcp add filesystem --transport stdio -- npx -y \
  @modelcontextprotocol/server-filesystem D:/GitHub/your-project
```

```bash
# 2. Supabase — quản lý database
# Trước tiên lấy token từ: https://supabase.com/dashboard/account/tokens
claude mcp add supabase --transport stdio -- env SUPABASE_ACCESS_TOKEN=your_token_here -- \
  npx -y @supabase/mcp-server-supabase@latest
```

### Cấu hình cho Cursor

Tạo file `.cursor/mcp.json` ở root project:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "D:/GitHub/your-project"]
    },
    "supabase": {
      "command": "npx",
      "args": ["-y", "@supabase/mcp-server-supabase@latest"],
      "env": { "SUPABASE_ACCESS_TOKEN": "sbp_your_token_here" }
    }
  }
}
```

> **Tip Windows:** Dùng absolute paths như `C:\Users\YourName\Projects`. Restart Cursor sau khi sửa config. Cursor v0.46+ hỗ trợ project-level `.cursor/mcp.json` (merge với global — project level thắng).

### Quản lý MCP servers

```bash
# Liệt kê servers đã cài
claude mcp list

# Xem chi tiết server
claude mcp get filesystem

# Xóa server
claude mcp remove filesystem

# Test server
claude mcp add --help
```

### Security tip cho MCP

- Chỉ cài MCP server từ nguồn đáng tin (npm official, GitHub stars cao)
- Review source code trước khi cài
- Không cấp token có quyền admin
- Dùng read-only tokens khi có thể
- Audit log cho production: xem MCP calls trong Claude Code/Codex logs

### MCP servers nâng cao (khi đã quen)

| Server | Use case |
|--------|----------|
| `@playwright/mcp` | Browser automation, test E2E |
| `@upstash/mcp-server` | Serverless Redis, rate limiting |
| `@cloudflare/mcp-server-cloudflare` | Quản lý Cloudflare Workers, KV, D1 |
| `@stripe/mcp` | Tương tác Stripe API (test mode) |
| `github/github-mcp-server` | Official GitHub — 90+ tools (PR, issues, search) |

> **Tài nguyên đầy đủ:** [https://modelcontextprotocol.io/](https://modelcontextprotocol.io/) | [https://github.com/modelcontextprotocol/servers](https://github.com/modelcontextprotocol/servers)

---

## Claude Code & Codex Tips

### Top tips mới nhất 2026 (đọc trước)

**1. Effort levels — chìa khóa tốc độ & chất lượng:**

```
low  → typo, rename biến
high → fix bug, thêm feature nhỏ
xhigh → REFACTOR LỚN, debug khó (mặc định 06/2026)
ultracode → session-only, kết hợp xhigh + dynamic workflows
```

Bật `ultracode` khi cần, xong thì quay về `high`. Không để chạy cả session.

**2. Subagents & parallel workflows:**

- `/agents` — mở agent manager, dispatch background tasks
- `/fork` — spawn subagent với full conversation context, làm việc song song
- `/batch` — orchestrate 5-30 subagents trong isolated worktrees, mỗi agent mở PR riêng
- Nested subagents (5 levels deep) — có sẵn từ v2.1.172

**3. Không bao giờ để worktree + skip-permissions:**

```
⚠️ Có bug đã biết: claude --worktree --dangerously-skip-permissions
   có thể silently degrade về "accept edits on" giữa chừng.
   → Hoặc: dùng worktree + giữ permission prompts
   → Hoặc: dùng Docker sandbox
```

**4. Voice input:**

Cài `claude --voice` hoặc `/voice` để push-to-talk. Cần Claude.ai account. Hữu ích cho session brainstorming.

**5. Deep research trong Claude Code:**

```
/deep-research
"Find the best practices for deploying Next.js 15 to Cloudflare Workers
 in 2026, with sources cited."
```

Claude sẽ search nhiều nguồn, cross-check, và tổng hợp có trích dẫn.

---

### Tips từ EnzeD/vibe-coding

#### Claude Code & Codex CLI

- **Trong terminal của VS Code:** Chạy Claude Code hoặc Codex CLI trong terminal tích hợp của VS Code để xem diffs và cung cấp thêm context mà không cần rời workspace.
- `**/rewind` (Claude Code):** Dùng command này để quay project về trạng thái trước đó nếu một iteration không đạt yêu cầu.
- **Custom commands:** Tạo helper như `/explain $arguments` để trigger prompt: *"Do a deep-dive on the code and understand how $arguments works. Let me know when you understand, then I will give you the task."* — model sẽ kéo context phong phú trước khi edit.
- **Clearing context:** Xóa context thường xuyên với `/clear` hoặc `/compact` nếu vẫn cần conversation trước đó. Giữ context dưới 50-60% để đạt hiệu suất tốt nhất.
- `**/init` (Claude Code):** Dùng command này khi khởi tạo project — nó sẽ đọc memory-bank files và tạo rules để hướng dẫn LLM.
- **Git thường xuyên:** Commit sau mỗi milestone nhỏ. Nếu prompt thất bại: `git reset` và thử lại với prompt mới.
- **Save time (có thể mất kiểm soát):** Dùng `claude --dangerously-skip-permissions` hoặc `codex --yolo` để bỏ qua tất cả confirmations — **CHỈ dùng trong Docker/sandbox** khi đã quen workflow.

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

**Khuyến nghị cho người mới:** Vercel — nhanh nhất, zero config cho Next.js, free tier đủ cho hobby projects.

### So sánh nền tảng (06/2026)

| Platform | Tốt nhất cho | Free tier | Paid từ |
|----------|--------------|----------|---------|
| **Vercel** | Next.js, DX tốt nhất, ISR/Server Actions | 100GB bandwidth, 6K build mins | $20/dev/tháng |
| **Cloudflare Pages** | Rẻ nhất ở scale, unlimited bandwidth | Unlimited bandwidth, 500 builds/tháng | $5/tháng |
| **Netlify** | Static/Jamstack sites, A/B testing | 300 credits, all features | $9/tháng personal |
| **Fly.io** | Containerized apps | Generous free tier | $5/tháng |
| **Railway** | Backend services + database | $5 credit/tháng | $5/tháng |
| **GitHub Pages** | Static sites đơn giản | Free | Free |

### Deploy lên Vercel trong 3 phút

**Bước 1:** Cài Vercel CLI
```bash
npm i -g vercel
```

**Bước 2:** Trong folder project, chạy lần đầu:
```bash
vercel login          # Đăng nhập (GitHub/Google/Email)
vercel --prod         # Deploy lên production (lần đầu sẽ link project)
```

**Bước 3:** Các lần sau — chọn 1 trong 2 cách:

```bash
# Cách A: CLI trực tiếp (nhanh nhất)
git add . && git commit -m "Update" && vercel --prod

# Cách B: Git push (auto-deploy)
# Push lên main branch → Vercel tự động deploy
git push origin main
```

**Xong!** Vercel tự nhận diện Next.js, build, và cho bạn URL live. Mỗi PR tự động có preview URL.

> **Tip:** Dùng Vercel preview deployments (miễn phí) để test mọi thay đổi trước khi lên production. Cứ push branch → có URL preview riêng.

### Setup Environment Variables

**Quan trọng:** Env vars phải set trên Vercel, không phải trong code.

```
Vercel Dashboard → Project → Settings → Environment Variables

NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
```

> **Lưu ý:** `NEXT_PUBLIC_` prefix = public, embed vào bundle. Chỉ dùng cho URL và anon key. **Tuyệt đối không** public secret keys.

### Deploy Next.js lên Cloudflare Pages (nếu cần bandwidth lớn)

```bash
npm install --save-dev @opennextjs/cloudflare wrangler
# Tạo wrangler.jsonc config
npx wrangler pages deploy .next
```

Phức tạp hơn Vercel, nhưng unlimited bandwidth. Tốt cho MVP high-traffic.

### Checklist trước deploy

```
□ `npm run build` chạy thành công
□ Tất cả env vars đã set trên Vercel
□ `.gitignore` có `.env` (không commit secrets!)
□ Test local kỹ càng (`npm run dev`)
□ Đã test trên mobile (responsive)
□ Đã test edge cases (empty, null, large input)
□ `npm audit` không có critical
□ README có hướng dẫn setup
```

### Sửa lỗi sau khi deploy

```bash
# App local OK, Vercel lỗi
1. Vào Vercel Dashboard → Project → Deployments → click deployment fail
2. Xem Build Logs
3. Check env vars (thiếu là lỗi phổ biến nhất)
4. Verify build command: `npm run build`
5. Verify output directory: `.next/`

# Env var undefined ở production
→ Env vars set trên local (`/.env.local`) KHÔNG tự động sync lên Vercel
→ Phải set thủ công trong Vercel Dashboard

# 404 sau khi deploy Next.js
→ Check `next.config.js` → `output: 'standalone'` nếu deploy lên Docker
→ Hoặc kiểm tra routing trong `app/` folder
```

---

## Security Checklist

```
🚨 VÀNG: AI sinh code NHANH nhưng KHÔNG BẢO MẬT.
LUÔN kiểm tra security trước deploy.
Áp dụng OWASP Top 10 for LLM 2025 + OWASP Agentic AI 2026.
```

**Số liệu 2025:** LLM breaches tăng **180%** so với 2024. ~45% code AI-generate có lỗ hổng bảo mật. XSS xuất hiện trong **86%** case AI-generate.

### 5 Quick Wins — OWASP LLM Top 10 (2025)

Áp dụng ngay 5 biện pháp này trước khi deploy:

| # | Rủi ro | Fix nhanh |
|---|--------|-----------|
| 1 | **LLM01: Prompt Injection** — Input độc hại ghi đè behavior của AI | Không pass unsanitized user input trực tiếp vào AI prompts. Validate/sanitize tất cả content từ web/files trước khi inject vào context. |
| 2 | **LLM02: Sensitive Information Disclosure** — AI leak PII, API keys, secrets | Không bao giờ đặt secrets/tokens trong system prompts. Dùng environment variables. Scan AI outputs trước khi trả về cho user. |
| 3 | **LLM06: Excessive Agency** — AI có quá nhiều permissions | Áp dụng **principle of least privilege**. AI phải confirm trước khi xóa data, gửi email, hoặc thanh toán. Không bao giờ cho AI admin-level access mặc định. |
| 4 | **LLM05: Improper Output Handling** — Downstream code tin tưởng AI output mù quáng | Treat AI output như **untrusted input**. Validate, sanitize, type-check mọi AI response trước khi pass cho database, shell commands, hoặc systems khác. |
| 5 | **LLM10: Unbounded Consumption** — User độc hại exhaust API budget | Rate-limit AI endpoints. Set hard budget caps cho API spending. Monitor token usage. Circuit breakers để 1 bad request không drain quota. |

### Tuyệt đối không làm

```
❌ Commit .env file
❌ Để API key trong code
❌ Gửi secret lên GitHub
❌ Validate chỉ phía frontend cho critical operations
❌ Dùng `dangerouslySetInnerHTML` không sanitize
❌ Dùng `eval()` hoặc `new Function()` với user input
❌ Tắt CORS với `Access-Control-Allow-Origin: *` ở production
```

### Code example: API key

```javascript
// ❌ BAD
const apiKey = "sk-abc123..."

// ✅ GOOD — dùng .env
const apiKey = process.env.OPENAI_API_KEY
```

```bash
# .gitignore — BẮT BUỘC có
.env
.env.local
.env.*.local
```

### Authentication & Authorization

- [ ] Auth provider (Supabase Auth, Clerk, Auth.js) setup đúng
- [ ] Password hashing (bcrypt/argon2)
- [ ] JWT/session tokens an toàn
- [ ] Role-based access control (RBAC)
- [ ] Rate limiting cho login attempts
- [ ] CSRF protection
- [ ] 2FA cho admin accounts

### Input Validation

- [ ] Validate **tất cả input** phía server (không chỉ client)
- [ ] Sanitize HTML để prevent XSS
- [ ] Parameterized queries để prevent SQL injection
- [ ] Type-safe ORM (Drizzle, Prisma) sử dụng đúng
- [ ] Validate AI output trước khi dùng

### Data Protection

- [ ] HTTPS everywhere (Vercel/Cloudflare auto-enable)
- [ ] Secure cookies (httpOnly, secure, sameSite)
- [ ] CORS configuration đúng
- [ ] Sensitive data không log ra console
- [ ] Encrypt PII at rest

### MCP Security (2026)

```
Khi dùng MCP servers, chú ý:
- [ ] Chỉ cài MCP server từ nguồn đáng tin
- [ ] Review quyền MCP server trước khi cấp
- [ ] Không đưa MCP server untrusted vào production
- [ ] Rate limiting trên MCP endpoints
- [ ] Audit log cho MCP tool calls
- [ ] Sanitize input trước khi gửi qua MCP
- [ ] Dùng read-only tokens khi có thể
```

### OWASP Top 10 for Agentic AI (2026)

Với AI agents có action capabilities (auto-deploy, code execution, etc.):

```
- [ ] **Excessive Agency**: Giới hạn actions mà agent được phép làm
- [ ] **Goal Hijacking**: Validate agent goals không bị thay đổi
- [ ] **Sandboxing**: Chạy agent trong sandboxed environment (Docker)
- [ ] **Human-in-the-loop**: Confirm destructive actions
- [ ] **Credential Management**: Agent không access credentials trực tiếp
- [ ] **Resource Exhaustion**: Giới hạn tokens/time/operations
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

# Testing
coverage/
.nyc_output/

# TypeScript
*.tsbuildinfo
```

### Nếu lỡ commit secret

**Phản ứng nhanh (quan trọng nhất):**

```bash
# 1. KHẨN CẤP: Rotate secret ngay lập tức (TRƯỚC khi xóa khỏi git)
# → Tạo key mới trên Supabase/OpenAI/etc.
# → Update Vercel env vars
# → Không dùng key cũ nữa

# 2. Xóa khỏi git history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env" \
  --prune-empty --tag-name-filter cat -- --all

# 3. Push lại
git push origin --force --all
```

> **Quan trọng:** Sau khi commit secret lên GitHub (dù là private repo), hãy coi như secret đã bị lộ. **Rotate ngay lập tức** — đừng chỉ xóa khỏi history.

### Prompt security review

Dùng prompt này với Claude Code/Codex CLI để review security:

```
Kiểm tra security cho dự án này:

1. SQL injection
2. XSS (Cross-Site Scripting)
3. Auth bypass
4. Exposed secrets / API keys
5. Improper access control
6. CSRF vulnerabilities
7. Insecure dependencies
8. OWASP LLM Top 10 (prompt injection, excessive agency, etc.)

Mỗi vấn đề: mô tả + mức độ (High/Medium/Low) + cách fix + file:line cụ thể.
```

### Tools tự động check security

```bash
# Check dependencies có lỗ hổng không
npm audit
npm audit fix

# Tìm secrets trong code
npx secretlint "**/*"

# Static analysis
npx eslint --ext .js,.ts .

# OWASP dependency check
npx snyk test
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