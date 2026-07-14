# legacy-billing-engine — ✅ SOLUTION BRANCH (สำหรับผู้สอน)

A legacy subscription **billing engine**. It computes an invoice from a prorated
plan base, metered usage, a credit/discount, and tax. **It is intentionally broken.**

You have inherited it: the build is red and CI has several failing tests.

Stack: Node.js · TypeScript · Express · Jest.

## Mission (~45 min)
1. **Understand it** — how is an invoice assembled? (proration + usage + discount + tax)
2. **Fix the build** — `npm run build` does not compile.
3. **Make CI green** — `npm test` has multiple red tests. Fix each root cause.
4. **Open a PR** explaining every symptom → cause → fix.
5. Finish with **`/team-onboarding`** to generate a ramp-up guide.

## Commands
```bash
npm install
npm run build     # ❌ compile errors first
npm test          # ❌ several red — read them, then fix the code
npm run dev       # http://localhost:3000
```

## Reported issues
See **`docs/ISSUES.md`** — three separate finance complaints. Reproduce each with the
failing tests, then fix.

## Rules
- Keep the Lab A permission boundary (`.claude/settings.json`) in place.
- Fix the **code**, never weaken a test to make it pass.
- Use `/plan` before big edits and `/diff` before every commit.
- Fix the smallest thing that makes each stated rule true — don't over-correct.
