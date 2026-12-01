<div align="center">

<img src="../assets/banner.svg" alt="Vibe Coding for Everyone Banner" width="100%" />

<p>
  <strong>Bộ công cụ &amp; cẩm nang mã nguồn mở cho lập trình với AI thời đại mới.</strong><br />
  Chuyển từ "chat bừa rồi cầu may" sang <strong>Context Engineering</strong> &amp; <strong>Spec-Driven Development (SDD)</strong> bài bản — tương thích với mọi AI coding agent hàng đầu.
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
  <a href="../bin/vibe-init.mjs">
    <img src="https://img.shields.io/badge/CLI-0_Dependencies-27272a?style=flat-square&labelColor=18181b" alt="Zero Dependencies CLI" />
  </a>
  <a href="../LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-27272a?style=flat-square&labelColor=18181b" alt="MIT License" />
  </a>
</p>

<p>
  <strong>🌐 Ngôn ngữ:</strong>
  <a href="../README.md">English</a> · <strong>Tiếng Việt</strong> ·
  <a href="https://junndung.github.io/vibe-coding-for-everyone/">🚀 Trang Web Tương Tác</a>
</p>

<p>
  <a href="#-khởi-tạo-trong-30-giây">Khởi tạo nhanh</a> ·
  <a href="#-trong-repo-có-gì">Trong repo có gì</a> ·
  <a href="#-quy-trình-làm-việc-chuẩn">Quy trình</a> ·
  <a href="#-chọn-ai-coding-agent-nào">Chọn AI Agent</a> ·
  <a href="#-tài-liệu-chuyên-sâu">Tài liệu chi tiết</a> ·
  <a href="#-đóng-góp">Đóng góp</a>
</p>

</div>

---

## Tại sao repo này khác biệt?

Phần lớn tài liệu vibe coding hiện nay chỉ là một bài viết dài khó tra cứu, nhanh lỗi thời, hoặc bị trói vào một công cụ duy nhất. Thực tế, rất nhiều dự án vibe coding rơi vào **"Vibe Hangover"** sau ~2.000 dòng code: AI quên kiến trúc cũ, sửa chỗ này hỏng chỗ kia, và lọt lỗ hổng bảo mật lên production.

**Vibe Coding for Everyone** được thiết kế cho cả **người mới bắt đầu** lẫn **lập trình viên chuyên nghiệp**, giúp bạn áp dụng ngay trong 30 giây:

- **CLI khởi tạo 1 lệnh (0 thư viện phụ thuộc):** Chạy `npx` để sinh tự động `AGENTS.md`, `CLAUDE.md`, Cursor `.mdc` rules, thư mục `specs/` (SDD), `memory-bank/` và các skill chuẩn `SKILL.md`.
- **Không phụ thuộc vào 1 hãng AI:** Dùng các chuẩn mở (`AGENTS.md`, `SKILL.md`, **MCP**) chạy tốt trên **Claude Code**, **Codex CLI**, **Cursor**, **Gemini CLI** và **OpenCode**.
- **Hướng đến sản phẩm chạy thật (Production):** Tích hợp checklist bảo mật OWASP Web + LLM/Agentic AI, spec theo chuẩn EARS, quy trình debug theo nguyên nhân gốc và bộ prompt thực chiến.

---

## ⚡ Khởi tạo trong 30 giây

Chạy CLI ngay trong thư mục dự án của bạn (mặc định **không bao giờ** ghi đè file đã tồn tại, trừ khi bạn thêm `--force`):

```bash
# Chế độ tương tác (chọn starter, full, hoặc minimal)
npx github:JunnDung/vibe-coding-for-everyone

# Cài nhanh bộ Starter (AGENTS.md + CLAUDE.md + Cursor rules + Specs + Memory Bank + Skills)
npx github:JunnDung/vibe-coding-for-everyone init --yes

# Cài bộ Full (+ GEMINI.md + file mẫu .mcp.json)
npx github:JunnDung/vibe-coding-for-everyone init --preset full --yes

# Xem trước những file sẽ tạo mà không ghi lên ổ cứng
npx github:JunnDung/vibe-coding-for-everyone init --dry-run

# Kiểm tra sức khỏe dự án (AGENTS.md, .gitignore/.env, skill frontmatter, rà soát secret trong MCP)
npx github:JunnDung/vibe-coding-for-everyone doctor
```

### Cấu trúc file được tạo tự động

```text
your-project/
├── AGENTS.md                        # Hiến pháp dự án (<150 dòng) dùng chung mọi AI agent
├── CLAUDE.md                        # File cấu hình cho Claude Code (trỏ về AGENTS.md)
├── .cursor/rules/project-core.mdc   # Luật luôn áp dụng cho Cursor (định dạng .mdc mới)
├── specs/                           # Bộ khung Spec-Driven Development (SDD)
│   ├── constitution.md              # Nguyên tắc kiến trúc & bảo mật bất biến
│   ├── feature-spec.md              # Yêu cầu chuẩn EARS + ranh giới In/Out of Scope
│   ├── plan.md                      # Thiết kế kỹ thuật, danh sách file, contract, kế hoạch test
│   └── tasks.md                     # Danh sách task nhỏ gọn, kiểm chứng được
├── memory-bank/                     # Bộ nhớ dự án bền vững khi reset context
│   ├── product-requirements.md
│   ├── tech-stack.md
│   ├── implementation-plan.md
│   ├── progress.md                  # Cập nhật cuối mỗi buổi làm việc
│   ├── architecture.md
│   └── decisions.md                 # Ghi nhận quyết định kiến trúc (ADR)
└── .agents/skills/ & .claude/skills/
    ├── spec-driven-feature/SKILL.md # Spec -> Plan -> Code từng task -> Verify
    ├── test-first-tdd/SKILL.md      # Quy trình TDD (Red -> Green -> Refactor) cho AI agent
    ├── safe-debug/SKILL.md          # Tái hiện -> Tìm nguyên nhân gốc -> Test -> Fix
    ├── pr-review/SKILL.md           # Review PR/diff chuẩn staff engineer trước khi merge
    ├── pre-ship-security-audit/SKILL.md  # Audit bảo mật OWASP Web + LLM trước deploy
    └── memory-bank-sync/SKILL.md    # Khôi phục ngữ cảnh & lưu tiến độ nhanh
```

> [!TIP]
> Muốn tick chọn cấu hình trực quan? Mở trang web tương tác tại **[junndung.github.io/vibe-coding-for-everyone](https://junndung.github.io/vibe-coding-for-everyone/)** hoặc chạy `npx github:JunnDung/vibe-coding-for-everyone list`.

<details>
<summary><strong>Kết quả mẫu khi chạy <code>vibe-init doctor</code> (Kiểm tra sức khỏe dự án)</strong></summary>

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

## 🧭 Mới bắt đầu? Chọn lộ trình học phù hợp

Đừng đọc dàn trải — mở ngay **[00 — Lộ trình học theo trình độ](../docs/00-start-here-learning-path.md)**:

- **Người mới hoàn toàn (Lộ trình 7 ngày):** Checklist từng ngày từ cài Git/Node đến deploy sản phẩm HTTPS thật lên internet.
- **Lập trình viên đã có kinh nghiệm (60 phút tăng tốc):** Nâng cấp quy trình sang `AGENTS.md`, MCP (Context7/Playwright), SDD + TDD và `doctor`.
- **Học qua ví dụ hoàn chỉnh:** Xem dự án mẫu đã điền sẵn mọi file tại **[DevMark Bookmark Manager Walkthrough](../examples/bookmark-manager-walkthrough/README.md)** — kèm prompt thật, spec EARS thật, plan, tasks và ADR.

---

## 🔄 Quy trình làm việc chuẩn

Đừng yêu cầu AI "code nguyên cả app trong 1 prompt". Hãy chạy theo vòng lặp **Context Engineering + Spec-Driven Development**:

```mermaid
flowchart LR
    A[💡 Ý tưởng / PRD] --> B[📝 Feature Spec<br/>EARS + Scope]
    B --> C[🗺️ Technical Plan<br/>Files & Contracts]
    C --> D[✅ Task nhỏ<br/>1 phạm vi rõ ràng]
    D --> E[🤖 AI viết code<br/>+ Viết test]
    E --> F{Test & Build<br/>Pass?}
    F -- Chưa --> G[🔍 Safe Debug<br/>Tìm nguyên nhân gốc]
    G --> E
    F -- Đạt --> H[💾 Git Commit<br/>Save Game]
    H --> I{Còn task?}
    I -- Còn --> D
    I -- Hết --> J[🛡️ Security Audit<br/>& Deploy]
```

---

## 📦 Trong repo có gì?

| Thành phần | Đường dẫn | Công dụng |
| --- | --- | --- |
| **CLI (`init` + `doctor`)** | [`bin/vibe-init.mjs`](../bin/vibe-init.mjs) | Công cụ Node.js 0 dependency với preset `minimal`/`starter`/`full`, `--agents`, `--mcp`, `--dry-run` và lệnh kiểm tra sức khỏe `doctor` |
| **Bộ Template chuẩn** | [`templates/`](../templates/) | `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/project-core.mdc`, `mcp.json`, `specs/`, `memory-bank/` |
| **Portable Agent Skills** | [`skills/`](../skills/) | 6 skill chuẩn `SKILL.md` chạy chung cho Claude Code, Codex CLI, Cursor, Gemini CLI, OpenCode |
| **Ví dụ hoàn chỉnh** | [`examples/bookmark-manager-walkthrough/`](../examples/bookmark-manager-walkthrough/README.md) | Dự án mẫu điền sẵn đầy đủ `AGENTS.md`, spec EARS, plan, tasks, prompt thật và ADR |
| **Thư viện Prompt** | [`prompts/`](../prompts/) | 6 nhóm prompt thực chiến copy-paste dùng ngay từ PRD đến Security Audit & PR |
| **Tài liệu chuyên sâu** | [`docs/`](../docs/) | 7 bài hướng dẫn chi tiết gồm Lộ trình học, ví dụ code lỗi vs. chuẩn bảo mật, và Từ điển thuật ngữ |

---

## 🤖 Chọn AI Coding Agent nào?

Toàn bộ template, `SKILL.md` và cấu hình MCP trong repo đều tương thích đa công cụ:

| Agent | Giao diện | Thế mạnh nổi bật | File ngữ cảnh | Phương án tiết kiệm / Free |
| --- | --- | --- | --- | --- |
| **[Cursor](https://cursor.com/)** | IDE tích hợp AI | UX trực quan nhất, xem diff dễ, đổi qua lại nhiều model | `AGENTS.md` + `.cursor/rules/*.mdc` | Có gói Hobby miễn phí |
| **[Claude Code](https://code.claude.com/docs/en/quickstart)** | Terminal CLI / IDE | Suy luận sâu đa file, refactor phức tạp, subagent, hooks | `CLAUDE.md` + `AGENTS.md` | Claude Pro / API |
| **[Codex CLI](https://github.com/openai/codex)** | Terminal CLI / Cloud | Chạy nhanh trong sandbox, tích hợp GitHub PR mạnh | `AGENTS.md` | Gói ChatGPT Plus / API |
| **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** | CLI mã nguồn mở | Hạn mức miễn phí hào phóng, context window cực lớn | `GEMINI.md` + `AGENTS.md` | Miễn phí qua tài khoản Google |
| **[OpenCode](https://opencode.ai/)** | CLI mã nguồn mở | Tự chọn mọi model (BYOK / model local), không bị lock-in | `AGENTS.md` | Miễn phí (mã nguồn mở) |

> **Combo được coder dùng nhiều nhất:** **Cursor** làm editor chính để duyệt code & chỉnh nhanh + **Claude Code**, **Codex CLI** hoặc **Gemini CLI** ngay trong terminal để giao các task dài nhiều file.

---

## 📚 Tài liệu chuyên sâu

Đọc đúng phần bạn cần theo tiến độ dự án:

0. **[00 — Bắt đầu từ đây: Lộ trình học theo trình độ](../docs/00-start-here-learning-path.md)** — Lộ trình 7 ngày cho người mới, 60 phút cho coder và checklist triển khai cho team.
1. **[01 — Cài đặt & chọn AI Coding Agent](../docs/01-agents-setup.md)** — So sánh công cụ, chiến lược ngân sách ($0/$20/Team), mẹo Windows/macOS/Linux và Tech Stack tối ưu.
2. **[02 — Context Engineering & Spec-Driven Development](../docs/02-context-engineering-and-sdd.md)** — So sánh prompt xấu vs. chuẩn, biểu đồ chống Context Rot, spec EARS và bảng lệnh Git cứu nguy.
3. **[03 — Portable Skills (`SKILL.md`), MCP Servers, Hooks & Subagents](../docs/03-skills-mcp-hooks.md)** — Tự viết `SKILL.md` trong 5 phút, ma trận chọn Rule/Skill/MCP/Hook và top 6 MCP server.
4. **[04 — 7 lỗi Vibe Coding phổ biến, Bảo mật & Deploy](../docs/04-security-and-deploy.md)** — Ví dụ code lỗi bảo mật vs. đã fix (IDOR, SQLi, XSS, LLM05), checklist OWASP và deploy 3 phút.
5. **[05 — Hệ sinh thái, Công cụ & Xử lý lỗi thường gặp](../docs/05-ecosystem-resources.md)** — Tài nguyên chính thức, sơ đồ gỡ kẹt khi gặp lỗi và thói quen bảo trì repo 10 phút/tuần.
6. **[06 — Từ điển thuật ngữ AI Coding dễ hiểu](../docs/06-glossary.md)** — Giải thích dễ hiểu cho Context Rot, EARS, ADR, MCP, IDOR, Worktree, Subagent...

### Bộ Prompt Copy-Paste Theo Giai Đoạn
- [`prompts/01-idea-to-prd.md`](../prompts/01-idea-to-prd.md) — Từ ý tưởng sang PRD gọn & chọn Tech Stack đơn giản nhất
- [`prompts/02-spec-and-plan.md`](../prompts/02-spec-and-plan.md) — Viết Feature Spec (EARS) → Technical Plan & chia task nhỏ
- [`prompts/03-step-by-step-build.md`](../prompts/03-step-by-step-build.md) — Code từng task, khôi phục sau `/clear` & cập nhật Memory Bank
- [`prompts/04-debug-and-refactor.md`](../prompts/04-debug-and-refactor.md) — Debug theo nguyên nhân gốc, refactor an toàn & review code trước merge
- [`prompts/05-security-and-deploy.md`](../prompts/05-security-and-deploy.md) — Audit bảo mật OWASP Web/LLM & checklist deploy production
- [`prompts/06-git-and-pr.md`](../prompts/06-git-and-pr.md) — Viết Conventional Commit & mô tả Pull Request chuyên nghiệp

<details>
<summary><strong>⚡ Cheat Sheet dùng hằng ngày (bấm để mở)</strong></summary>

1. **Đầu buổi code:** Nhờ AI đọc `AGENTS.md`, `memory-bank/progress.md` và chạy `git status`.
2. **Trước khi làm tính năng mới:** Viết và duyệt `specs/feature-spec.md` (ghi rõ *Out of Scope*) cùng `specs/plan.md`.
3. **Trong lúc code:** Làm **1 task nhỏ** mỗi lượt → chạy test & build → `git commit` ngay.
4. **Khi đoạn chat quá dài:** Đồng bộ `memory-bank/progress.md`, sau đó chạy `/compact` hoặc `/clear`.
5. **Trước khi deploy:** Chạy skill `pre-ship-security-audit`, kiểm tra `npm run build` + `npm audit`, test kỹ trên preview URL.

</details>

---

## 🤝 Đóng góp

Mọi đóng góp thêm `SKILL.md`, prompt thực chiến, template chuẩn, cải tiến CLI hoặc bản dịch đều được hoan nghênh!

1. Fork repo & tạo nhánh mới (`git checkout -b feat/add-my-skill`).
2. Chạy `npm test` để kiểm tra CLI, frontmatter của skill và toàn bộ link Markdown.
3. Mở Pull Request — xem thêm [CONTRIBUTING.md](../CONTRIBUTING.md), [CODE_OF_CONDUCT.md](../CODE_OF_CONDUCT.md) và [SECURITY.md](../SECURITY.md).

---

## ⭐ Ủng hộ dự án

Nếu bộ công cụ này giúp bạn tiết kiệm hàng giờ debug hoặc ship sản phẩm nhanh hơn, **hãy tặng dự án 1 ngôi sao ⭐** và chia sẻ cho bạn bè cùng xây dựng với AI nhé!

<a href="https://star-history.com/#JunnDung/vibe-coding-for-everyone&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=JunnDung/vibe-coding-for-everyone&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=JunnDung/vibe-coding-for-everyone&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=JunnDung/vibe-coding-for-everyone&type=Date" width="100%" />
  </picture>
</a>

---

<div align="center">
  <em>Giấy phép MIT · Từ ý tưởng đến sản phẩm chạy thật cùng quy trình AI bài bản.</em>
</div>
