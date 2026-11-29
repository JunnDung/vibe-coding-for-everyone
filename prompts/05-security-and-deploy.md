# 05 — Security Audit & Production Deployment

Run these prompts **before every production release**.

---

## Prompt 5A: Pre-Ship Security Audit (OWASP Web + LLM + Agentic)

```text
Perform a pre-ship security audit of this repository.

Check for:
1. Exposed secrets, API keys, tokens, or committed .env files
2. Missing server-side auth / authorization / IDOR checks
3. SQL injection, XSS (e.g., dangerouslySetInnerHTML), command injection, path traversal
4. Unvalidated user input at API / Server Action boundaries
5. Insecure cookies, CORS misconfiguration, or missing rate limits
6. If AI/LLM/MCP features exist: Prompt Injection (LLM01), Improper Output Handling (LLM05), Excessive Agency (LLM06), Unbounded Consumption (LLM10)
7. Dependency vulnerabilities (`npm audit`)

For each finding, report:
- Severity (Critical / High / Medium / Low)
- Exact `file:line`
- Exploit scenario
- Concrete fix
```

---

## Prompt 5B: Production Deployment Checklist & Runbook

```text
Create a deployment checklist for this project:
- Framework: [Next.js / Vite / FastAPI / Astro]
- Database & Auth: [Supabase / Neon / None]
- Hosting: [Vercel / Cloudflare Pages / Railway]

Verify the repo and provide:
1. Required build & start commands
2. Complete list of required environment variables (names only, distinguishing public vs. server-only)
3. Pre-deploy local verification commands (`lint`, `test`, `build`)
4. Post-deploy smoke test steps (desktop + mobile + error logs)
5. Common production failure modes and how to inspect logs
```
