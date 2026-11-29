# CLAUDE.md

Read and follow `./AGENTS.md` as the single source of truth for project rules, commands, and engineering standards.

## Claude Code Specific Workflow
- **Context hygiene:** Keep context lean. Use `/compact` or `/clear` between unrelated tasks, and re-ground by reading `memory-bank/progress.md` and active `specs/`.
- **Skills:** Check `.claude/skills/` (or `.agents/skills/`) before starting complex tasks like feature specs, debugging, or pre-ship security audits.
- **Verification:** Always run the project's test and build commands after edits and report exact pass/fail output.
- **Safety:** Ask for confirmation before destructive actions (deleting data, force-pushing, running production migrations, or modifying `.env` files).
