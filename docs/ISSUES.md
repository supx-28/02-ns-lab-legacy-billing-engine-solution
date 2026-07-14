# Reported issues — legacy-billing-engine

Three complaints from Finance. All three are reproduced by the failing tests.
`npm run build` must be green first (it currently does not compile).

---

## BUG-201 — Mid-cycle upgrades are under-charged
Customers who change plan mid-period are billed for **one day too few**.
A started day should count as a full day (round remaining days **up**).

- Example: 31-day period, change at 2025-01-21 12:00Z → **11** days remain (not 10).
  Pro plan 3100/mo → prorated base should be **1100**.
- Test: `prorationService.test.ts`

## BUG-202 — Usage is billed as **zero**
Metered usage never shows up on invoices — the usage line is always 0, even when
there is usage. (Hint: how is the per-record cost being summed?)

- Example: sub_1 has 100 + 40 units at 5/unit → usage should be **700**.
- Test: `usageService.test.ts`

## BUG-203 — Discounted invoices are over-taxed
When a credit/discount applies, tax is calculated on the **pre-discount** subtotal,
so discounted invoices are taxed too much.

- Tax must be 7% of **(subtotal − discount)**.
- Test: `billingService.test.ts`

---

## Definition of done
- [ ] `npm run build` green
- [ ] `npm test` fully green (proration, usage, billing, money)
- [ ] full invoice for sub_1 with a 200 credit = subtotal 1800 / discount 200 / tax 112 / **total 1712**
- [ ] PR explains each of BUG-201/202/203: symptom → root cause → fix
