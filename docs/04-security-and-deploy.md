# 04 — The 7 Vibe Coding Pitfalls, Security Checklist & Deployment

AI helps you ship 5x faster — which also means you can ship bugs and security holes 5x faster if you skip guardrails.

---

## The 7 Most Common Vibe Coding Pitfalls

| # | Pitfall | Why It Kills Projects | Practical Fix |
| --- | --- | --- | --- |
| 1 | **Blindly trusting AI code** | Code compiles & passes the happy path, then fails silently on `null`, empty arrays, or weird user inputs. | If you can't explain what the diff does, don't merge it. Always test edge cases. |
| 2 | **Zero upfront architecture** | "Generate and hope" produces conflicting patterns, duplicated utilities, and unmaintainable spaghetti. | Spend 10 minutes writing `AGENTS.md` + `specs/feature-spec.md` before coding. |
| 3 | **Compounding tech debt** | AI says "yes, and…" and adds whole abstractions you didn't ask for. | Enforce strict **Out of Scope** lists and prune unused code at the end of every session. |
| 4 | **Skipping security** | LLMs reproduce insecure patterns (missing server auth, XSS, exposed keys, weak validation). | Run our [`pre-ship-security-audit`](../skills/pre-ship-security-audit/SKILL.md) skill before every release. |
| 5 | **Not understanding deployment** | Works locally with `.env.local`, crashes in production due to missing env vars or CORS. | Use preview deployments on every PR and run `npm run build` locally first. |
| 6 | **No Git save points** | Coding for 3 hours without committing means one bad prompt wipes out working code. | Commit after every small working milestone. |
| 7 | **Zero automated tests** | Every refactor breaks an old feature because nothing verifies behavior automatically. | Start small: 1 happy-path test + 1 edge-case test per feature. |

---

## Pre-Ship Security Checklist

### Web & API Essentials
- [ ] **Zero secrets in Git:** `.env`, `.env.local`, `.env.*.local` are in `.gitignore`; no hardcoded keys in source code.
- [ ] **Public prefix hygiene:** Never put secret keys in `NEXT_PUBLIC_*` or `VITE_*` variables.
- [ ] **Server-side Auth & Authorization:** Every mutating route/action checks authentication AND resource ownership (prevents IDOR).
- [ ] **Strict Input Validation:** Validate all incoming payloads server-side (e.g., Zod / Pydantic).
- [ ] **Injection Defense:** Parameterized queries / typed ORM (no string-concatenated SQL), sanitized HTML (avoid raw `dangerouslySetInnerHTML`), no `eval()` / unsanitized shell interpolation.
- [ ] **Cookies & CORS:** `HttpOnly`, `Secure`, `SameSite` cookies; explicit allowed origins in production (no wildcard `*` with credentials).
- [ ] **Dependency Audit:** Run `npm audit` and resolve High/Critical advisories.

### OWASP LLM & Agentic AI Security (If Your App Calls LLMs or MCP)
- [ ] **Prompt Injection (LLM01):** Never concatenate raw untrusted user/web input into privileged system instructions without clear boundaries and validation.
- [ ] **Sensitive Data Disclosure (LLM02):** Keep secrets/PII out of system prompts and scan outputs.
- [ ] **Improper Output Handling (LLM05):** Treat LLM output as untrusted input — validate schema/types before passing it to SQL, HTML, or shell commands.
- [ ] **Excessive Agency (LLM06):** Enforce least privilege and require explicit user confirmation before destructive or financial actions.
- [ ] **Unbounded Consumption (LLM10):** Add rate limiting, max token caps, and provider spending alerts/limits.

### Emergency Runbook: Accidentally Committed a Secret?
1. **Rotate/revoke the leaked key IMMEDIATELY** on the provider dashboard (treat any pushed key — even in a private repo — as permanently compromised).
2. Remove the secret from Git history (prefer `git filter-repo` or BFG Repo-Cleaner) and force-push.
3. Add a pre-commit secret scanner (`npx secretlint "**/*"` or `gitleaks`).

---

## Real Code: Vulnerable AI Output vs. Production-Safe Fix

Seeing exact patterns side-by-side makes security issues unmistakable during code review:

### 1. Missing Ownership Check (IDOR)
```typescript
// VULNERABLE: Any logged-in user can delete another user's bookmark by changing :id
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  await db.from("bookmarks").delete().eq("id", params.id);
  return Response.json({ ok: true });
}

// SAFE: Derive user.id from verified server session AND scope the query
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

  await db.from("bookmarks").delete().eq("id", params.id).eq("user_id", user.id);
  return Response.json({ ok: true });
}
```

### 2. SQL Injection via String Interpolation
```typescript
// VULNERABLE: Untrusted input concatenated straight into SQL
const rows = await db.execute(`SELECT * FROM users WHERE email = '${req.query.email}'`);

// SAFE: Parameterized query (or typed ORM like Drizzle / Prisma)
const rows = await db.execute("SELECT * FROM users WHERE email = $1", [parsed.email]);
```

### 3. Exposed Server Secret in Client Bundle
```typescript
// VULNERABLE: NEXT_PUBLIC_ embeds this secret directly into browser JavaScript!
const stripe = new Stripe(process.env.NEXT_PUBLIC_STRIPE_SECRET_KEY!);

// SAFE: Server-only env var used strictly in API Routes / Server Actions
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
```

### 4. Improper LLM Output Handling (OWASP LLM05)
```typescript
// VULNERABLE: Rendering raw LLM HTML directly enables XSS
<div dangerouslySetInnerHTML={{ __html: aiResponse.html }} />

// SAFE: Render plain text or sanitize with DOMPurify + validate structured JSON with Zod
const safeData = ResponseSchema.parse(JSON.parse(aiResponse.text));
<p>{safeData.summary}</p>
```

---

## Deployment Comparison

| Platform | Best For | Free Tier Highlights |
| --- | --- | --- |
| **[Vercel](https://vercel.com/)** | Next.js, full-stack JS/TS, PR preview URLs | Zero-config deploys, automatic HTTPS & preview branches |
| **[Cloudflare Pages / Workers](https://pages.cloudflare.com/)** | High-traffic static/edge apps, unlimited bandwidth | Unlimited static bandwidth, global edge network |
| **[Railway](https://railway.com/)** | Dockerized backends, Python/FastAPI, Postgres/Redis | Easy multi-service deployments with built-in databases |
| **[Fly.io](https://fly.io/)** | Global containers, WebSockets, persistent volumes | Fine-grained VM control close to users |
| **[GitHub Pages](https://pages.github.com/)** | Static sites & open-source documentation | 100% free for public repositories |

### Deploy to Vercel in 3 Minutes
```bash
# 1. Verify production build locally first
npm run lint && npm test && npm run build

# 2. Push to GitHub
git add -A && git commit -m "chore: ready for initial deploy"
git push -u origin main

# 3. Deploy via CLI (or connect repo in Vercel Dashboard for auto-deploy on push)
npm i -g vercel
vercel login
vercel --prod
```

> **Tip:** Local `.env.local` values are **never** uploaded automatically. Always add required environment variables in your hosting dashboard (`Project → Settings → Environment Variables`) and redeploy.

---

← [03 — Skills, MCP, Hooks & Subagents](./03-skills-mcp-hooks.md) | Next: [05 — Curated Ecosystem & Troubleshooting →](./05-ecosystem-resources.md)
