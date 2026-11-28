// HTML for each page of Hearth & Ledger, built from the household model.
// The model is computed in main.js (state + totals); every value is escaped.

import { fmt, fmt0, pct, shortDate } from './money.js';
import { donut, monthBars } from './charts.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function categoryName(model, id) {
  const c = model.categories.find((x) => x.id === id);
  return c ? c.name : 'Uncategorised';
}

function barClass(used) {
  if (used > 1) return 'red';
  if (used >= 0.85) return 'amber';
  return '';
}

function statusPill(used) {
  if (used > 1) return '<span class="pill red">Over budget</span>';
  if (used === 1) return '<span class="pill blue">Fully used</span>';
  if (used >= 0.85) return '<span class="pill amber">Nearly there</span>';
  return '<span class="pill">On track</span>';
}

export function dashboard(model) {
  const over = model.categories.filter((c) => model.spentByCategory[c.id] > c.planned && c.planned > 0);
  const top = [...model.categories]
    .map((c) => ({ name: c.name, value: model.spentByCategory[c.id] || 0, color: c.color }))
    .filter((p) => p.value > 0)
    .sort((a, b) => b.value - a.value);
  const shown = top.slice(0, 6);
  const rest = top.slice(6).reduce((s, p) => s + p.value, 0);
  if (rest > 0) shown.push({ name: 'Everything else', value: rest, color: '#cfc6b0' });
  shown[0].centerTop = fmt0(model.spent);
  shown[0].centerBottom = 'spent in Nov';

  const recent = [...model.transactions]
    .sort((a, b) => (b.date + String(b.id).padStart(4, '0')).localeCompare(a.date + String(a.id).padStart(4, '0')))
    .slice(0, 6);
  const upcoming = model.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due)).slice(0, 4);

  return `<h1>November 2026 — ${escape(model.household.name)}</h1>
<p class="lede">${escape(model.household.members)}. Take-home pay ${fmt0(model.income)} a month.
${model.daysLeft} days left in the month, ${fmt(model.left)} still unspent.</p>

<div class="grid four">
  <div class="card stat"><div class="label">Income</div><div class="value">${fmt(model.income)}</div><div class="sub">Maya ${fmt0(4150)} + Jordan ${fmt0(2700)}</div></div>
  <div class="card stat"><div class="label">Spent so far</div><div class="value">${fmt(model.spent)}</div><div class="sub">${model.transactions.filter((t) => t.type === 'expense').length} expenses recorded</div></div>
  <div class="card stat"><div class="label">Left to spend</div><div class="value good">${fmt(model.left)}</div><div class="sub">of ${fmt(model.income)} planned</div></div>
  <div class="card stat"><div class="label">Savings rate</div><div class="value good">${pct(model.savingsRate)}</div><div class="sub">${fmt(model.left)} kept of ${fmt(model.income)}</div></div>
</div>

${over.length ? `<div class="callout red"><p><strong>Heads up:</strong> ${over.map((c) => `${escape(c.name)} is over budget — ${fmt(model.spentByCategory[c.id])} spent of ${fmt(c.planned)} planned`).join('; ')}. The mobile bill landed in Utilities this month. See the <a href="#/budget">Budget</a> page.</p></div>` : ''}

<div class="grid two" style="margin-top:16px">
  <section class="card">
    <h2>Where the money went</h2>
    ${donut(shown)}
    <p class="legend">${shown.map((p) => `<span><span class="dot" style="background:${p.color}"></span>${escape(p.name)} ${fmt0(p.value)}</span>`).join('')}</p>
    <p><a href="#/budget">Open the full budget &rarr;</a></p>
  </section>

  <section class="card">
    <h2>Recent spending</h2>
    <table>
      <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>
        ${recent.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${escape(t.desc)}</td><td>${t.type === 'income' ? 'Income' : escape(categoryName(model, t.category))}</td><td class="num">${t.type === 'income' ? '+' : '&minus;'}${fmt(t.amount)}</td></tr>`).join('')}
      </tbody>
    </table>
    <p><a href="#/transactions">See all ${model.transactions.length} transactions &rarr;</a></p>
  </section>
</div>

<div class="grid two" style="margin-top:16px">
  <section class="card">
    <h2>Bills coming up</h2>
    ${upcoming.map((b) => `<div class="bill-row"><div><div class="bill-name">${escape(b.name)}</div><div class="bill-meta">Due ${shortDate(b.due)}${b.autopay ? ' &middot; autopay on' : ''}</div></div><strong>${fmt(b.amount)}</strong></div>`).join('')}
    <p><a href="#/bills">All bills &amp; due dates &rarr;</a></p>
  </section>

  <section class="card">
    <h2>Savings goals</h2>
    ${model.goals.map((g) => {
      const p = g.saved / g.target;
      return `<h3>${escape(g.name)}</h3>
      <div class="bar thin"><span style="width:${Math.min(100, Math.round(p * 100))}%"></span></div>
      <p class="small">${fmt(g.saved)} of ${fmt(g.target)} &middot; ${pct(p)}</p>`;
    }).join('')}
    <p><a href="#/goals">Add to a goal &rarr;</a></p>
  </section>
</div>`;
}

export function budgetPage(model) {
  const rows = model.categories
    .map((c) => {
      const spent = model.spentByCategory[c.id] || 0;
      const used = c.planned > 0 ? spent / c.planned : 0;
      const left = c.planned - spent;
      return `<tr${used >= 1 ? ' class="over"' : ''}>
        <td><span class="dot" style="background:${c.color}"></span>${escape(c.name)}</td>
        <td class="num"><label class="small" for="plan-${c.id}">Planned</label>
          <input id="plan-${c.id}" type="number" min="0" step="1" value="${c.planned}" data-action="edit-planned" data-category="${c.id}" style="width:96px;text-align:right" aria-label="Planned amount for ${escape(c.name)}"></td>
        <td class="num">${fmt(spent)}</td>
        <td class="num">${left >= 0 ? fmt(left) : '&minus;' + fmt(-left)}</td>
        <td style="min-width:150px"><div class="bar thin"><span class="${barClass(used)}" style="width:${Math.min(100, Math.round(used * 100))}%"></span></div>
          <span class="small">${pct(used)} used &middot; ${statusPill(used)}</span></td>
      </tr>`;
    })
    .join('');
  return `<h1>Budget planner — ${escape(model.household.month)}</h1>
<p class="lede">Every dollar of the ${fmt0(model.income)} take-home pay has a job before the month starts.
Change a planned amount and the totals update at once; the bars show what is spent so far.</p>

<div class="grid three">
  <div class="card stat"><div class="label">Planned</div><div class="value">${fmt(model.plannedTotal)}</div><div class="sub">across ${model.categories.length} categories</div></div>
  <div class="card stat"><div class="label">Spent</div><div class="value">${fmt(model.spent)}</div><div class="sub">${pct(model.spent / model.plannedTotal)} of the plan used</div></div>
  <div class="card stat"><div class="label">Still to spend</div><div class="value good">${fmt(model.left)}</div><div class="sub">${model.daysLeft} days left in November</div></div>
</div>

<div class="card" style="margin-top:16px">
<table>
  <thead><tr><th>Category</th><th class="num">Planned</th><th class="num">Spent</th><th class="num">Left</th><th>Progress</th></tr></thead>
  <tbody>${rows}</tbody>
  <tfoot><tr><td>Total</td><td class="num">${fmt(model.plannedTotal)}</td><td class="num">${fmt(model.spent)}</td><td class="num">${fmt(model.plannedTotal - model.spent)}</td><td></td></tr></tfoot>
</table>
<p style="margin-top:14px"><button class="secondary" data-action="reset-budget">Reset planned amounts</button>
<span class="small">Resets every category to the household&rsquo;s November plan.</span></p>
</div>

<div class="callout"><p><strong>How this household plans:</strong> housing, groceries and savings are set on the 1st
and never move. Dining, entertainment and clothing flex — if one goes over, the buffer covers it,
and the buffer is ${fmt(model.spentByCategory.buffer || 0)} spent of ${fmt(model.categories.find((c) => c.id === 'buffer').planned)} planned.</p></div>`;
}

export function transactionsPage(model, filter) {
  const q = (filter.q || '').toLowerCase();
  const cat = filter.category || '';
  let list = [...model.transactions].sort((a, b) => (b.date + String(b.id).padStart(4, '0')).localeCompare(a.date + String(a.id).padStart(4, '0')));
  if (cat) list = list.filter((t) => t.category === cat);
  if (q) list = list.filter((t) => t.desc.toLowerCase().includes(q) || categoryName(model, t.category).toLowerCase().includes(q));
  const shownSpent = list.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const shownIncome = list.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  return `<h1>Transactions — ${escape(model.household.month)}</h1>
<p class="lede">Every dollar in and out, newest first. Add one below and the dashboard, budget and
insights update with it.</p>

<div class="card">
  <h2>Add a transaction</h2>
  <form class="inline" id="add-tx" data-action="add-tx">
    <label><span>Date</span><input type="date" name="date" value="2026-11-28" required></label>
    <label><span>Description</span><input class="wide" type="text" name="desc" placeholder="e.g. Farmers market" maxlength="80" required></label>
    <label><span>Category</span><select name="category">${model.categories.filter((c) => c.id !== 'buffer').map((c) => `<option value="${c.id}">${escape(c.name)}</option>`).join('')}</select></label>
    <label><span>Amount ($)</span><input class="money" type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
    <label><span>Type</span><select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
    <button type="submit">Add transaction</button>
  </form>
</div>

<div class="card" style="margin-top:16px">
  <div class="toolbar">
    <input type="search" id="tx-search" placeholder="Search transactions…" value="${escape(filter.q || '')}" data-action="search-tx" aria-label="Search transactions">
    <select id="tx-category" data-action="filter-tx" aria-label="Filter by category">
      <option value="">All categories</option>
      ${model.categories.map((c) => `<option value="${c.id}"${cat === c.id ? ' selected' : ''}>${escape(c.name)}</option>`).join('')}
    </select>
    <span class="small">Showing ${list.length} of ${model.transactions.length} &middot; spent ${fmt(shownSpent)} &middot; income ${fmt(shownIncome)}</span>
  </div>
  <table>
    <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th><span class="hide-phone">Remove</span></th></tr></thead>
    <tbody>
      ${list.length ? list.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${escape(t.desc)}</td><td>${t.type === 'income' ? 'Income' : escape(categoryName(model, t.category))}</td><td class="num">${t.type === 'income' ? '+' : '&minus;'}${fmt(t.amount)}</td><td><button class="danger small" data-action="delete-tx" data-id="${t.id}">Delete</button></td></tr>`).join('') : '<tr><td colspan="5">No transactions match. Clear the search or pick another category.</td></tr>'}
    </tbody>
  </table>
</div>`;
}

export function billsPage(model) {
  const upcoming = model.bills.filter((b) => !b.paid).sort((a, b) => a.due.localeCompare(b.due));
  const paid = model.bills.filter((b) => b.paid);
  const upcomingTotal = upcoming.reduce((s, b) => s + b.amount, 0);
  const paidNovTotal = model.paidBills.reduce((s, b) => s + b.amount, 0);
  return `<h1>Bills — December is already lined up</h1>
<p class="lede">Recurring bills, their due dates and whether autopay handles them. Mark one paid and it
moves to the paid list; the December total updates with it.</p>

<div class="grid three">
  <div class="card stat"><div class="label">Due in December</div><div class="value">${fmt(upcomingTotal)}</div><div class="sub">${upcoming.length} bills still to pay</div></div>
  <div class="card stat"><div class="label">Paid in November</div><div class="value">${fmt(paidNovTotal)}</div><div class="sub">${model.paidBills.length} bills, all on time</div></div>
  <div class="card stat"><div class="label">On autopay</div><div class="value">${model.bills.filter((b) => b.autopay).length} of ${model.bills.length}</div><div class="sub">rent, power, internet, phone and more</div></div>
</div>

<div class="card" style="margin-top:16px">
  <h2>Coming up — December</h2>
  ${upcoming.length ? upcoming.map((b) => `<div class="bill-row">
    <div><div class="bill-name">${escape(b.name)}</div><div class="bill-meta">Due ${shortDate(b.due)}${b.autopay ? ' &middot; autopay on' : ' &middot; pay by hand'}${b.note ? ' &middot; ' + escape(b.note) : ''}</div></div>
    <div><strong>${fmt(b.amount)}</strong> <button class="small" data-action="pay-bill" data-id="${b.id}">Mark paid</button></div>
  </div>`).join('') : '<p>Nothing left due in December — everything is paid.</p>'}
</div>

${paid.length ? `<div class="card" style="margin-top:16px">
  <h2>Paid in December</h2>
  ${paid.map((b) => `<div class="bill-row"><div><div class="bill-name">${escape(b.name)}</div><div class="bill-meta">Due ${shortDate(b.due)}</div></div><strong>${fmt(b.amount)}</strong> <span class="pill">Paid</span></div>`).join('')}
</div>` : ''}

<div class="card" style="margin-top:16px">
  <h2>Paid in November</h2>
  <table>
    <thead><tr><th>Bill</th><th>Paid on</th><th class="num">Amount</th></tr></thead>
    <tbody>
      ${model.paidBills.map((b) => `<tr><td>${escape(b.name)}</td><td>${shortDate(b.paidOn)}</td><td class="num">${fmt(b.amount)}</td></tr>`).join('')}
    </tbody>
    <tfoot><tr><td colspan="2">Total paid in November</td><td class="num">${fmt(paidNovTotal)}</td></tr></tfoot>
  </table>
</div>`;
}

export function goalsPage(model) {
  const totalSaved = model.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = model.goals.reduce((s, g) => s + g.target, 0);
  return `<h1>Savings goals</h1>
<p class="lede">Four things the family is saving for. ${fmt(totalSaved)} saved of ${fmt(totalTarget)}
in total — add money to any goal and its bar moves at once.</p>

<div class="grid two">
  ${model.goals.map((g) => {
    const p = g.saved / g.target;
    return `<section class="card">
    <div class="goal-head"><h2>${escape(g.name)}</h2><span class="pct">${pct(p)}</span></div>
    <div class="bar"><span style="width:${Math.min(100, Math.round(p * 100))}%"></span></div>
    <p><strong>${fmt(g.saved)}</strong> of ${fmt(g.target)} &middot; ${fmt(g.target - g.saved)} to go</p>
    <p class="small">${escape(g.note)}</p>
    <div class="goal-actions">
      <button class="secondary small" data-action="add-goal" data-id="${g.id}" data-amount="25">+ $25</button>
      <button class="secondary small" data-action="add-goal" data-id="${g.id}" data-amount="50">+ $50</button>
      <button class="secondary small" data-action="add-goal" data-id="${g.id}" data-amount="100">+ $100</button>
      <input type="number" min="1" step="1" placeholder="Custom $" data-goal="${g.id}" aria-label="Custom amount for ${escape(g.name)}">
      <button class="small" data-action="add-goal-custom" data-id="${g.id}">Add</button>
    </div>
  </section>`;
  }).join('')}
</div>

<div class="callout green"><p><strong>The rule that works:</strong> savings move on payday, not at month&rsquo;s end.
${fmt(1200)} left the checking account on 1 November, before any spending — that is why the
emergency fund is already at ${pct(model.goals[0].saved / model.goals[0].target)}.</p></div>`;
}

export function insightsPage(model) {
  const daily = model.spent / model.dayToday;
  const projected = model.spent + daily * model.daysLeft;
  const projectedLeft = model.income - projected;
  const topCats = [...model.categories]
    .map((c) => ({ name: c.name, spent: model.spentByCategory[c.id] || 0, planned: c.planned }))
    .filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);
  return `<h1>Insights — six months of the household</h1>
<p class="lede">Income against spending, June to November 2026. November is still open — 2 days left —
so its bar is the month to date.</p>

<div class="card">
  <h2>Income vs spending</h2>
  ${monthBars(model.months)}
  <table style="margin-top:10px">
    <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Kept</th><th class="num">Savings rate</th></tr></thead>
    <tbody>
      ${model.months.map((m) => `<tr><td>${escape(m.month)}${m.note ? ` <span class="small">— ${escape(m.note)}</span>` : ''}</td><td class="num">${fmt(m.income)}</td><td class="num">${fmt(m.spent)}</td><td class="num">${fmt(m.income - m.spent)}</td><td class="num">${pct((m.income - m.spent) / m.income)}</td></tr>`).join('')}
    </tbody>
  </table>
</div>

<div class="grid two" style="margin-top:16px">
  <section class="card">
    <h2>November at a glance</h2>
    <dl class="kv">
      <dt>Average day</dt><dd>${fmt(daily)} spent per day</dd>
      <dt>Projected finish</dt><dd>${fmt(projected)} spent by 30 Nov — ${fmt(projectedLeft)} left over</dd>
      <dt>Biggest category</dt><dd>${escape(topCats[0].name)} — ${fmt(topCats[0].spent)}</dd>
      <dt>Best month</dt><dd>September — ${fmt(815)} kept (${pct(815 / 6850)})</dd>
      <dt>Tightest month</dt><dd>August — ${fmt(105)} kept, overtime covered it</dd>
    </dl>
  </section>
  <section class="card">
    <h2>Biggest November categories</h2>
    ${topCats.map((c) => `<p style="margin:8px 0"><strong>${escape(c.name)}</strong> — ${fmt(c.spent)} of ${fmt(c.planned)} planned<br><span class="small">${pct(c.spent / c.planned)} of its budget used</span></p>`).join('')}
    <p><a href="#/budget">See the full budget &rarr;</a></p>
  </section>
</div>

<div class="callout"><p><strong>What the numbers say:</strong> the household keeps about ${fmt(1000)} a month
on average. The leak is not one big purchase — it is dining out (${fmt(214.75)} in November)
and the phone bill landing in Utilities. Moving ${fmt(50)} a month from dining to the vacation
goal would close it two months early.</p></div>`;
}

export function missing() {
  return `<h1>Not found</h1>
<p>There is no page at this address. <a href="#/">Back to the dashboard</a>.</p>`;
}
