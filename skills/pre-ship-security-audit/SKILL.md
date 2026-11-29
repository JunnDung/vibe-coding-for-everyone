---
name: pre-ship-security-audit
description: Perform a practical pre-deployment security audit covering OWASP Web Top 10, OWASP LLM/Agentic AI risks, exposed secrets, auth boundaries, and dependency hygiene. Use before merging to main or deploying to production.
---

# Pre-Ship Security Audit

Audit the codebase systematically and report actionable findings with exact `file:line` references.

## Audit Checklist

### 1. Secrets & Configuration
- Search for hardcoded API keys, tokens, passwords, private keys, or connection strings.
- Confirm `.gitignore` excludes `.env`, `.env.local`, `.env.*.local`, and credential files.
- Confirm no server-only secrets use public client prefixes (e.g., `NEXT_PUBLIC_`, `VITE_`).

### 2. Authentication & Authorization
- Verify every mutating API route, server action, or admin endpoint checks authentication AND authorization server-side (never trust client-only checks).
- Check for IDOR (missing ownership checks when fetching/updating records by ID).
- Verify cookies/sessions use `HttpOnly`, `Secure`, and appropriate `SameSite` settings.

### 3. Input Validation & Injection
- Verify all untrusted input is validated server-side with strict schemas (e.g., Zod, Pydantic).
- Check for SQL injection (raw string concatenation in queries instead of parameterized queries/ORM).
- Check for XSS (`dangerouslySetInnerHTML`, unsanitized `innerHTML`, `v-html`, unsafe URL protocols like `javascript:`).
- Check for command injection (`exec`/`spawn` with unsanitized user strings) and path traversal (`../`).

### 4. AI / LLM / MCP Specific Checks (if applicable)
- **Prompt Injection (LLM01):** Untrusted user/web content clearly separated from system instructions.
- **Improper Output Handling (LLM05):** AI output validated/sanitized before passing to DB, shell, or HTML.
- **Excessive Agency (LLM06):** Destructive or costly actions require explicit human confirmation and least-privilege scopes.
- **Unbounded Consumption (LLM10):** Rate limits and max-token / budget caps configured on AI endpoints.

### 5. Dependencies & Headers
- Run `npm audit` (or ecosystem equivalent) and flag High/Critical vulnerabilities.
- Verify production CORS does not blindly allow `*` with credentials.

## Output Format
Group findings by severity (**Critical**, **High**, **Medium**, **Low**):
- **Location:** `path/to/file:line`
- **Issue:** What is vulnerable and how it can be exploited
- **Fix:** Concrete code-level remediation
