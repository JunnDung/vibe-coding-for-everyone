---
name: memory-bank-sync
description: Restore project context after a session reset or synchronize memory-bank/ and AGENTS.md at the end of a work session. Use at session start/end or before running /clear.
---

# Memory Bank Sync

Keep persistent project memory crisp, accurate, and low-token so any AI agent can resume seamlessly.

## Mode A: Resume Context (Start of Session)
1. Read `AGENTS.md` and `memory-bank/progress.md`.
2. Read `memory-bank/architecture.md` and `memory-bank/decisions.md` if structural work is planned.
3. Check `git status` and recent `git log -n 5 --oneline` to verify docs match reality.
4. Report in 5 bullet points or fewer:
   - Current phase & branch
   - What was recently completed
   - Any uncommitted changes or discrepancies
   - Exact next atomic task to execute

## Mode B: Save Context (End of Session / Before `/clear`)
1. Review `git diff --stat` and recent commits from this session.
2. Update `memory-bank/progress.md`:
   - Move completed items to the session log with today's date
   - Record any blockers or open questions
   - Write the exact next actionable task
3. If architecture or tech stack changed, update `memory-bank/architecture.md` or `memory-bank/tech-stack.md`.
4. If a major technical decision was made, append a concise entry to `memory-bank/decisions.md`.
5. Keep every file concise — prune obsolete notes rather than letting files grow endlessly.
