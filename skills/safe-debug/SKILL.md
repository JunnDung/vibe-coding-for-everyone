---
name: safe-debug
description: Diagnose and fix bugs systematically by reproducing first, isolating root cause, writing a regression test, and applying a minimal fix. Use when investigating errors, failing tests, or broken runtime behavior.
---

# Safe Debug Protocol

Never guess-and-patch blindly. Follow these 5 steps in order:

## 1. Capture Evidence
- Read the exact error message, full stack trace, logs, and failing command output.
- Identify the exact file, function, and line where execution diverges from expectation.

## 2. Reproduce Reliably
- Re-run the failing test, script, or build command to confirm the failure exists locally before editing anything.
- If no automated test reproduces it, write a minimal reproduction test first.

## 3. Root-Cause Analysis
- Trace data flow backward from the symptom to the root cause.
- List the top 1–3 hypotheses ranked by evidence.
- Verify the winning hypothesis by inspecting actual code, config, or runtime values — do not assume.

## 4. Minimal Targeted Fix
- Fix the root cause cleanly without masking symptoms (no empty `catch {}`, no `@ts-ignore`, no disabling linters or tests).
- Keep the diff tightly scoped to the bug.

## 5. Regression Verification
- Re-run the reproduction test and confirm it now passes.
- Run the broader test suite and build to confirm zero regressions.
- Report: root cause, exact fix, and verification output.
