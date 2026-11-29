# Atomic Task Breakdown: [Feature Name]

> Work strictly top-to-bottom. Complete, test, and commit each task before starting the next.

## Phase 1: Data & Backend
- [ ] **T1:** Define types / schema & validation rules
  - *Verify:* Typecheck passes
- [ ] **T2:** Implement core service/API handler with server-side auth & validation
  - *Verify:* Happy-path + invalid-input tests pass

## Phase 2: UI & Integration
- [ ] **T3:** Build UI component(s) with loading, empty, and error states
  - *Verify:* Renders cleanly on desktop and mobile viewports
- [ ] **T4:** Connect UI to API/service and handle edge cases
  - *Verify:* End-to-end flow works locally

## Phase 3: Hardening & Ship
- [ ] **T5:** Run full verification (`npm run lint`, `npm test`, `npm run build`)
- [ ] **T6:** Security review (no exposed secrets, XSS/SQLi/auth checks) & update `memory-bank/progress.md`
