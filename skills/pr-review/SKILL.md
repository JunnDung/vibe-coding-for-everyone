---
name: pr-review
description: Review a branch diff or pull request as a skeptical staff engineer checking correctness, edge cases, test quality, scope creep, and security before merge. Use before opening or merging a pull request.
---

# Staff-Level Pull Request Review

Inspect the actual diff (`git diff main...HEAD` or staged changes) thoroughly before commenting. Never rubber-stamp generated code.

## Review Dimensions
1. **Correctness & Edge Cases:** Trace null/empty inputs, boundary values, async race conditions, error paths, and off-by-one bugs.
2. **Scope Discipline:** Flag unrelated refactors, dead code, leftover debug logs, or unrequested new dependencies.
3. **Test Quality:** Verify new behavior has real assertions covering both happy path and failure/edge cases—flag tests that only assert mocks were called.
4. **Security & Data Safety:** Check server-side auth/ownership (IDOR), input validation, injection risks, and secret handling.
5. **Maintainability:** Check naming clarity, separation of concerns, and whether `memory-bank/progress.md` or docs need updating.

## Output Format
Group findings by severity (**Blocker**, **Major**, **Minor**, **Nit**):
- **Location:** `path/to/file:line`
- **Problem:** Clear explanation of what can fail and why
- **Suggested Fix:** Concrete code-level recommendation

End with an explicit verdict: **Approve**, **Approve with minor nits**, or **Request changes**.
