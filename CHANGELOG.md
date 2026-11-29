# Changelog

All notable changes to **Vibe Coding for Everyone** are documented in this file.

## [v2.0.0] — Context Engineering, SDD Toolkit & Zero-Dependency CLI

### Added
- **Zero-dependency CLI scaffolder** (`bin/vibe-init.mjs` + `package.json`) runnable via `npx github:JunnDung/vibe-coding-for-everyone init --yes` with `minimal`, `starter`, and `full` presets, `--agents`, `--mcp`, `--dry-run`, and safe non-overwrite defaults.
- **Ready-to-use Templates (`templates/`):**
  - Cross-agent context files: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, Cursor `.cursor/rules/project-core.mdc`, and starter `mcp.json`.
  - Spec-Driven Development (`specs/`): `constitution.md`, `feature-spec.md` (EARS format), `plan.md`, `tasks.md`.
  - Memory Bank (`memory-bank/`): 6 structured session/architecture/ADR templates.
- **4 Portable Agent Skills (`skills/*/SKILL.md`):** `spec-driven-feature`, `safe-debug`, `pre-ship-security-audit`, and `memory-bank-sync`.
- **6 Modular Copy-Paste Prompt Packs (`prompts/`):** Day-0 PRD through Security Audit, Deployment, and PR descriptions.
- **5 Deep-Dive Playbook Guides (`docs/`):** Covering Claude Code, Codex CLI, Cursor, Gemini CLI, OpenCode, Context Engineering + SDD, MCP servers (Context7, Playwright, GitHub, Supabase), OWASP Web + LLM/Agentic security, and curated resources.
- **Interactive GitHub Pages Site (`site/`):** Bilingual (EN/VI), dark/light mode landing page with an interactive CLI Command Builder, deployed automatically via `.github/workflows/pages.yml`.
- **Automated Testing & Open-Source Polish:** Node `node:test` test suite (`test/vibe-init.test.mjs`), GitHub Actions CI + Release workflows, SVG hero banner, Issue & PR templates.

### Changed
- Rebuilt `README.md` into a concise, visually clear English-first landing page with badges, Mermaid workflow diagram, and Star History chart.
- Synced and modernized the Vietnamese translation in `Translations/README-vi.md` (replacing the outdated `Translations/README-en.md`).
