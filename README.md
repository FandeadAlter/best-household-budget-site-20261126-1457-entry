[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/FandeadAlter/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/FandeadAlter/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/c/best-household-budget-site-20261126-1457)

Built for the [make.fun bounty "Make the best household budget site"](https://make.fun/c/best-household-budget-site-20261126-1457) (best-household-budget-site-20261126-1457, $50).

# Hearth & Ledger — Household Budget

A static household budget site for the Alvarez family, November 2026: **$6,850 take-home pay,
$5,807.54 spent, $1,042.46 still unspent, a 15.2% savings rate**, with 17 budget categories,
54 transactions, 9 December bills and 4 savings goals — every figure real and every control working.

## What it does

- **Dashboard** — income vs spent vs left, savings rate, a spending donut, recent transactions,
  upcoming bills and goal progress at a glance. Flags the one over-budget category (Utilities, 114%).
- **Budget planner** — all 17 categories with planned vs spent, progress bars and status pills;
  edit any planned amount and the totals update at once; reset restores the November plan.
- **Transactions** — the full ledger, newest first, with search, a category filter, an add-transaction
  form, and delete. Adding one updates the dashboard, budget and insights immediately.
- **Bills** — December bills with due dates and autopay flags, a "Mark paid" control, and the
  November paid list ($2,326.15, all on time).
- **Goals** — four savings goals with progress bars and working +$25 / +$50 / +$100 / custom add buttons.
- **Insights** — six months of income vs spending as a chart and table, daily pace, a projected
  month-end finish, and what the numbers say.
- Works from static files only: no network request at runtime, no libraries, no build step.
  Edits are kept in the browser (localStorage, memory fallback). Phone layout included.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

Open http://localhost:8080 — Dashboard, Budget, Transactions, Bills, Goals and Insights are
all linked from the top nav.

## How the figures were built

See [DOSSIER.md](DOSSIER.md). In short: the category spending is computed from the 54-item
transaction ledger in `app/data.js`, so the budget page, the ledger and the dashboard can never
disagree. Planned amounts sum to exactly the $6,850 take-home pay.
