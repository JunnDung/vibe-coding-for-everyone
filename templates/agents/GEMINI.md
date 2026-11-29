# GEMINI.md

Read and follow `./AGENTS.md` as the single source of truth for project rules, commands, and engineering standards.

## Gemini CLI Specific Workflow
- Use `specs/` and `memory-bank/progress.md` to restore project context at the start of every session.
- Inspect relevant files directly before proposing architectural changes.
- Verify every code modification with the project's lint, test, and build commands before finishing.
- Never hardcode secrets or execute destructive shell commands without explicit user confirmation.
