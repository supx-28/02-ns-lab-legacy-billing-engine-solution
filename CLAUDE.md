# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A **training lab**, not a production service. `legacy-billing-engine` is a small Express/TypeScript
subscription billing engine that is **intentionally broken**: `npm run build` fails to compile and
several Jest tests are red. The exercise (see `README.md` and `docs/ISSUES.md`) is to diagnose and
fix each root cause, then open a PR explaining symptom → cause → fix per bug.

Consequences for how to work here:

- **Never weaken, skip, or edit a test to make it pass.** The tests encode the spec; the code is wrong.
- **Fix the smallest thing** that makes each stated rule true — the JSDoc comment above each function
  is the authoritative spec, and in every case the implementation contradicts its own doc comment.
- The current `main` is deliberately reverted to the broken state (`git log`: "Revert to broken lab
  state and remove solution"). Red build/tests on checkout are expected, not a regression to report.

## Commands

```bash
npm install
npm run build                  # tsc -> dist/ (currently fails)
npm run typecheck              # tsc --noEmit, faster loop while fixing compile errors
npm test                       # jest (ts-jest), all suites under src/__tests__
npm test -- prorationService   # single suite by filename substring
npm test -- -t "rounds days remaining UP"   # single test by name
npm run dev                    # tsx watch src/index.ts -> http://localhost:3000
npm start                      # node dist/index.js (requires a successful build)
```

## Architecture

Invoice assembly is a single pipeline; understanding it is the point of the lab.

```
POST /invoices  (billingRoutes)  -> buildInvoice -> JSON Invoice
POST /statements (statementRoutes) -> buildInvoice -> renderStatement -> text/plain
```

`buildInvoice` (`src/services/billingService.ts`) is the orchestrator and the only place the
invoice arithmetic lives:

```
base     = proratedBaseCents(...)      // src/services/prorationService.ts  (sync, date math)
usage    = await totalUsageCents(...)  // src/services/usageService.ts      (async)
subtotal = base + usage
discount = min(credit, subtotal)
tax      = taxOf(subtotal - discount)  // src/lib/money.ts, 7% via TAX_BPS, Math.round half-up
total    = (subtotal - discount) + tax
```

Deliberate async seams — the lab's bugs hide in them:

- `usageRepo.forSubscription` (`src/repositories/usageRepo.ts`) and `ratePerUnit`
  (`src/services/rateProvider.ts`) both `await tick()` before returning. They exist purely to force
  correct `async`/`await` handling in `totalUsageCents`.
- `usageRepo` is a module-level in-memory array. Tests call `usageRepo.seed()` in `beforeEach`;
  `createApp()` seeds the same store at startup. State is global across a process.

Money is always integer **cents** (`Cents = number` in `src/types.ts`) — never floats, never a
decimal library. Dates are ISO strings converted with `new Date(...).getTime()`.

`src/reporting/statementRenderer.ts` is the compile break: it imports and uses type names that
`src/types.ts` does not export. `src/types.ts` is the single source of truth for the domain shapes
(`Invoice`, `InvoiceLine`, `Plan`, `UsageRecord`, `BillingPeriod`) — reconcile the renderer to it
rather than inventing new types.

## Reference

`docs/ISSUES.md` maps each Finance complaint (BUG-201 proration rounding, BUG-202 zero usage,
BUG-203 tax on pre-discount subtotal) to the test that reproduces it and the expected numbers. The
end-to-end acceptance case is sub_1 with a 200 credit: subtotal 1800 / discount 200 / tax 112 /
total 1712.
