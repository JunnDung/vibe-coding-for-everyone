# Worked Example: Building "DevMark" End-to-End with Context Engineering & SDD

> **Why read this?** Empty templates only take you halfway. This folder shows **every filled-out file, exact prompt, verification check, and Git commit** used to build a real feature (*Tag Filtering & Quick Search*) inside a small Next.js + Supabase bookmark manager.

---

## Files in This Worked Example

| File | Purpose |
| --- | --- |
| [`AGENTS.md`](./AGENTS.md) | Real, lean (<80 lines) project constitution with exact commands & guardrails |
| [`specs/feature-spec.md`](./specs/feature-spec.md) | Filled-out EARS specification with strict In Scope vs. Out of Scope |
| [`specs/plan.md`](./specs/plan.md) | Concrete technical design, file map, API contract, and security checks |
| [`specs/tasks.md`](./specs/tasks.md) | Completed atomic task breakdown mapped 1-to-1 to Git commits |
| [`memory-bank/progress.md`](./memory-bank/progress.md) | Realistic session log showing how to hand off across `/clear` |
| [`memory-bank/decisions.md`](./memory-bank/decisions.md) | Architecture Decision Records (ADRs) that keep AI aligned |

---

## Step-by-Step Walkthrough (Follow Along)

### Step 1: Scaffold & Fill `AGENTS.md` (5 Minutes)
Inside a fresh Next.js + TypeScript + Supabase repo, scaffold the workspace:

```bash
npx github:JunnDung/vibe-coding-for-everyone init --yes
npx github:JunnDung/vibe-coding-for-everyone doctor
```

Then replace the `[placeholders]` in [`AGENTS.md`](./AGENTS.md) with real commands (`npm run dev`, `npm test`, `npm run lint`, `npm run build`) and non-negotiable rules (like *"Every bookmark query MUST filter by `user_id` from the server session — never trust a client-passed `userId`"*).

---

### Step 2: Specify Before Writing Any Code (10 Minutes)
Instead of prompting *"Add search and tags to my bookmarks app"* (which leads to bloat and broken auth), we prompt:

```text
Read AGENTS.md and memory-bank/progress.md.
Draft a Feature Spec in specs/feature-spec.md for "Tag Filtering & Quick Search".
Use EARS requirements, explicitly list Out of Scope items (no AI auto-tagging, no full-text scraping, no shared folders),
and define concrete Acceptance Criteria. Do NOT write code yet.
```

**What to check as the human reviewer:**
- Are edge cases covered? (Empty search query, non-existent tag, special characters like `%` or `_` in SQL `ILIKE`, unauthenticated user.)
- Is the **Out of Scope** list ruthless? (See [`specs/feature-spec.md`](./specs/feature-spec.md).)

---

### Step 3: Approve the Technical Plan & Atomic Tasks (10 Minutes)
Next prompt:

```text
Read specs/feature-spec.md and inspect src/app/api/bookmarks/route.ts and src/components/.
Write specs/plan.md (files to create/edit, Zod schema, parameterized query plan, security checks)
and specs/tasks.md (4 small atomic tasks). Wait for my approval before editing code.
```

**What to check before saying "go":**
- Does `specs/plan.md` touch only the 4–5 files actually needed?
- Does it keep business logic (`buildBookmarkFilter`) in a pure helper under `src/lib/` so it can be unit-tested without mocking the entire database?
- See [`specs/plan.md`](./specs/plan.md) and [`specs/tasks.md`](./specs/tasks.md).

---

### Step 4: Execute One Atomic Task → Test → Commit (25 Minutes)
We execute strictly one task per prompt:

```text
Implement ONLY Task T1 from specs/tasks.md (Zod query validator + pure filter builder + unit tests).
Run `npm test` and `npm run lint` and paste exact output. Do not start T2 yet.
```

After each green test run, immediately save progress in Git:

```bash
git add src/lib/bookmark-filter.ts tests/bookmark-filter.test.ts
git commit -m "feat(bookmarks): add validated query parser and filter helper"
```

#### What if a bug appears during T2?
Suppose searching for `"100%"` matches *every* bookmark because `%` acts as a SQL wildcard!
Instead of saying *"search is broken, fix it"*, trigger [`safe-debug`](../../skills/safe-debug/SKILL.md):

```text
Bug: searching for "100%" returns all bookmarks instead of only bookmarks containing "100%".
Follow safe-debug:
1. Write a failing unit test reproducing "100%" wildcard escaping.
2. Show the exact file:line root cause.
3. Apply the minimal fix and re-run `npm test`.
```

Result: a clean 3-line escape helper + permanent regression test committed as `fix(bookmarks): escape SQL ILIKE wildcards in search query`.

---

### Step 5: Security Audit, Context Sync & Ship (10 Minutes)
Before merging to `main`:
1. Run [`pre-ship-security-audit`](../../skills/pre-ship-security-audit/SKILL.md) on the branch diff (`git diff main...HEAD`):
   - Confirms `user_id` is read from the verified server session (prevents IDOR).
   - Confirms Zod validates query length (`<= 100 chars`) and tag format.
   - Confirms `.env.local` is gitignored and `npm audit` has zero critical advisories.
2. Run `npm run lint && npm test && npm run build`.
3. Update [`memory-bank/progress.md`](./memory-bank/progress.md) and record key choices in [`memory-bank/decisions.md`](./memory-bank/decisions.md), then run `/clear` so tomorrow's session starts fresh and fast.

---

← [Back to Learning Paths](../../docs/00-start-here-learning-path.md) | [Back to README →](../../README.md)
