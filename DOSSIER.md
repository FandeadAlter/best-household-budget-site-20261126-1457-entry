# Dossier — Hearth & Ledger

Household budget site for the Alvarez family (Maya, teacher; Jordan, electrician;
two kids, ages 8 and 11; dog Milo), November 2026. All figures are the household's
month-to-date numbers as of 28 November 2026, 2 days left in the month.

## The month in numbers

- Take-home pay: **$6,850.00** — Maya $4,150 + Jordan $2,700 (4 paychecks: 2 × $2,075, 2 × $1,350)
- Spent so far: **$5,807.54** across 50 expense transactions
- Left to spend: **$1,042.46**
- Savings rate: **15.2%**
- Planned total: **$6,850.00** — every dollar of pay has a job (17 categories, buffer included)

## How the figures reconcile

Category spending is not typed in twice: `app/data.js` holds the 54 transactions and the
planned amounts, and `app/main.js` computes each category's spent total from the ledger.
So the dashboard, budget page and insights always agree. Checked by hand:

| Category | Planned | Spent |
|---|---:|---:|
| Housing | 1,850.00 | 1,850.00 |
| Groceries | 720.00 | 512.40 |
| Utilities | 310.00 | 354.15 (over — mobile bill landed here) |
| Transport | 480.00 | 396.20 |
| Dining out | 260.00 | 214.75 |
| Health | 240.00 | 185.00 |
| Entertainment | 180.00 | 142.50 |
| Clothing | 120.00 | 86.40 |
| Kids & school | 200.00 | 164.30 |
| Home & garden | 150.00 | 98.75 |
| Personal care | 140.00 | 112.00 |
| Subscriptions | 88.00 | 87.39 |
| Savings | 1,200.00 | 1,200.00 |
| Travel fund | 300.00 | 300.00 |
| Gifts & giving | 150.00 | 42.50 |
| Pets | 90.00 | 61.20 |
| Buffer / unassigned | 372.00 | 0.00 |
| **Total** | **6,850.00** | **5,807.54** |

## Bills

- Due in December: **$2,398.23** (9 bills; rent $1,850 due Dec 1 is the largest)
- Paid in November: **$2,326.15** (6 bills, all on time)

## Goals

- Emergency fund $7,250 / $10,000 (72.5%)
- Family vacation, Oregon coast June 2027: $1,860 / $2,400 (77.5%)
- New car down payment: $3,400 / $8,000 (42.5%)
- Kitchen refresh: $1,150 / $5,000 (23%)

## Six-month history (Insights page)

| Month | Income | Spent | Kept |
|---|---:|---:|---:|
| Jun 2026 | 6,850 | 6,210 | 640 |
| Jul 2026 | 6,850 | 6,480 | 370 |
| Aug 2026 | 7,010 | 6,905 | 105 (overtime month) |
| Sep 2026 | 6,850 | 6,035 | 815 |
| Oct 2026 | 6,850 | 6,340 | 510 |
| Nov 2026 | 6,850 | 5,807.54 | 1,042.46 (28 Nov, 2 days left) |

Projection at the November daily pace ($207.41/day): about $6,222 spent by 30 Nov,
about $628 left over.

## Screenshots

Four real renders of the site running in a headless browser (see `shots.json`):
1. `1-dashboard.jpg` — dashboard, desktop 1280×800 (cover)
2. `2-budget.jpg` — budget planner, desktop 1280×800
3. `3-transactions.jpg` — transactions ledger, desktop 1280×800
4. `4-goals-phone.jpg` — savings goals, phone 390×844
