# Contributing / Đóng góp

Thank you for your interest in **Vibe Coding for Everyone**! Contributions that keep this toolkit accurate, practical, and easy to adopt for both beginners and experienced engineers are warmly welcomed.

## How to Contribute (English)

1. **Fork** this repository and create a feature branch (`feat/add-skill-xyz`, `docs/update-mcp`, `fix/cli-flag`).
2. **Choose what to improve**:
   - `templates/` — Ready-to-drop `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `specs/`, `memory-bank/`, or `mcp.json` templates.
   - `skills/` — Portable Agent Skills following the `SKILL.md` standard (YAML frontmatter + crisp instructions).
   - `prompts/` — Battle-tested, copy-paste prompts organized by workflow stage.
   - `bin/vibe-init.mjs` — Enhancements to the zero-dependency project scaffolder.
   - `docs/` & `Translations/` — Practical guides and translations (`Translations/README-vi.md` or new languages).
3. **Verify before opening a PR**:
   ```bash
   npm test
   ```
4. Open a **Pull Request** using the PR template and describe what you added or fixed.

### Style Guidelines
- Prefer **evergreen, verified commands and standards** (`AGENTS.md`, `SKILL.md`, MCP) over fleeting hype.
- Keep templates concise (e.g., `AGENTS.md` / `CLAUDE.md` under ~150 lines) so agents don't waste context tokens.
- Never include real secrets, tokens, or unverified third-party MCP servers.

---

## Cách đóng góp (Tiếng Việt)

1. **Fork** repo này và tạo nhánh mới (ví dụ: `feat/add-skill`, `docs/sync-vi`, `fix/link`).
2. **Chọn phần muốn đóng góp**:
   - `templates/` — Template chuẩn cho `AGENTS.md`, `CLAUDE.md`, `.cursor/rules/`, `specs/`, `memory-bank/`, `mcp.json`.
   - `skills/` — Các Agent Skill tái sử dụng theo chuẩn `SKILL.md`.
   - `prompts/` — Bộ prompt thực chiến theo từng giai đoạn phát triển sản phẩm.
   - `bin/vibe-init.mjs` — Cải tiến công cụ CLI khởi tạo dự án.
   - `docs/` & `Translations/` — Cập nhật hướng dẫn chi tiết hoặc đồng bộ bản dịch `Translations/README-vi.md`.
3. Chạy `npm test` để đảm bảo CLI và các link trong repo hoạt động đúng.
4. Tạo **Pull Request** mô tả ngắn gọn thay đổi của bạn.
