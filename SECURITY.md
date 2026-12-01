# Security Policy

## Supported Versions

| Version | Supported |
| --- | --- |
| `2.x` (latest) | Yes |
| `< 2.0` | No |

## Scope

This repository distributes:
- A zero-dependency Node.js CLI (`bin/vibe-init.mjs`) that copies local Markdown/JSON templates and inspects local configuration hygiene (`doctor`).
- Markdown templates, portable `SKILL.md` workflows, prompts, and static GitHub Pages files (`site/`).

The CLI **never** sends telemetry, makes network requests, executes remote code, or modifies files outside the target directory.

## Reporting a Vulnerability

If you discover a security issue in the CLI, templates, MCP configs, or workflows (for example: path traversal, command injection, unsafe template defaults, or prompt-injection vulnerabilities):

1. **Do not** disclose exploitable details in a public issue before a fix is available.
2. Report it privately using GitHub's **Security Advisories** tab (`Security → Advisories → Report a vulnerability`) or contact the maintainer directly.
3. Include reproduction steps, affected file paths, and suggested remediation if available.

We aim to acknowledge reports within 48 hours and release a fix promptly.

## Security Resources for Users

- Pre-ship audit skill: [`skills/pre-ship-security-audit/SKILL.md`](./skills/pre-ship-security-audit/SKILL.md)
- OWASP Web + LLM + Agentic AI guide: [`docs/04-security-and-deploy.md`](./docs/04-security-and-deploy.md)
- Local secret & `.gitignore` health check: `npx github:JunnDung/vibe-coding-for-everyone doctor`
