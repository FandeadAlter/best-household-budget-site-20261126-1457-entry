// Hearth & Ledger — router, state and controls. The site is static files only:
// data lives in data.js, the household's edits live in this browser (localStorage,
// with plain memory if storage is unavailable), and every page re-renders from
// the same state, so the dashboard, budget, ledger and insights always agree.
//
//   #/                dashboard
//   #/budget          budget planner
//   #/transactions    ledger + add / delete / search / filter
//   #/bills           upcoming bills + mark paid
//   #/goals           savings goals + add funds
//   #/insights        six-month income vs spending
//
// window.__shotReady is false while a page renders and true once it is on screen,
// so a screenshot script knows when to capture.

import { BILLS, CATEGORIES, GOALS, HOUSEHOLD, INCOME_SOURCES, MONTHS, PAID_BILLS_NOVEMBER, TRANSACTIONS } from './data.js';
import { budgetPage, billsPage, dashboard, goalsPage, insightsPage, missing, transactionsPage } from './views.js';

const STORE_KEY = 'hearth-ledger-v1';
const app = document.getElementById('app');

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function defaultState() {
  return {
    categories: clone(CATEGORIES),
    transactions: clone(TRANSACTIONS),
    bills: clone(BILLS),
    goals: clone(GOALS),
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.transactions) || !Array.isArray(saved.categories)) return defaultState();
    return saved;
  } catch {
    return defaultState();
  }
}

function saveState() {
  try {
    window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
  } catch {
    // Storage unavailable (private mode, hosted sandbox): the site keeps
    // working from memory for this visit.
  }
}

let state = loadState();

// The model every view reads: state plus the totals derived from it.
function buildModel() {
  const spentByCategory = {};
  let spent = 0;
  let income = 0;
  for (const t of state.transactions) {
    if (t.type === 'expense') {
      spent += t.amount;
      if (t.category) spentByCategory[t.category] = (spentByCategory[t.category] || 0) + t.amount;
    } else {
      income += t.amount;
    }
  }
  const plannedTotal = state.categories.reduce((s, c) => s + c.planned, 0);
  return {
    household: HOUSEHOLD,
    categories: state.categories,
    transactions: state.transactions,
    bills: state.bills,
    goals: state.goals,
    paidBills: PAID_BILLS_NOVEMBER,
    months: MONTHS,
    incomeSources: INCOME_SOURCES,
    spentByCategory,
    spent,
    income,
    plannedTotal,
    left: income - spent,
    savingsRate: income > 0 ? (income - spent) / income : 0,
    daysLeft: HOUSEHOLD.daysInMonth - HOUSEHOLD.dayToday,
    dayToday: HOUSEHOLD.dayToday,
  };
}

const txFilter = { q: '', category: '' };

function currentRoute() {
  const hash = window.location.hash || '#/';
  if (hash.startsWith('#/budget')) return 'budget';
  if (hash.startsWith('#/transactions')) return 'transactions';
  if (hash.startsWith('#/bills')) return 'bills';
  if (hash.startsWith('#/goals')) return 'goals';
  if (hash.startsWith('#/insights')) return 'insights';
  return 'dashboard';
}

const TITLES = {
  dashboard: 'Hearth & Ledger — Household Budget',
  budget: 'Budget planner | Hearth & Ledger',
  transactions: 'Transactions | Hearth & Ledger',
  bills: 'Bills | Hearth & Ledger',
  goals: 'Savings goals | Hearth & Ledger',
  insights: 'Insights | Hearth & Ledger',
};

function render() {
  window.__shotReady = false;
  const route = currentRoute();
  const model = buildModel();
  if (route === 'budget') app.innerHTML = budgetPage(model);
  else if (route === 'transactions') app.innerHTML = transactionsPage(model, txFilter);
  else if (route === 'bills') app.innerHTML = billsPage(model);
  else if (route === 'goals') app.innerHTML = goalsPage(model);
  else if (route === 'insights') app.innerHTML = insightsPage(model);
  else app.innerHTML = dashboard(model);
  document.title = TITLES[route];
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === route);
  });
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function nextTxId() {
  return state.transactions.reduce((m, t) => Math.max(m, t.id), 0) + 1;
}

function addTransaction(form) {
  const data = new FormData(form);
  const desc = String(data.get('desc') || '').trim();
  const amount = Number(data.get('amount'));
  const date = String(data.get('date') || '2026-11-28');
  const category = String(data.get('category') || '');
  const type = data.get('type') === 'income' ? 'income' : 'expense';
  if (!desc || !(amount > 0) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
  state.transactions.push({
    id: nextTxId(),
    date,
    desc: desc.slice(0, 80),
    category: type === 'income' ? null : category,
    amount: Math.round(amount * 100) / 100,
    type,
  });
  saveState();
  window.location.hash = '#/transactions';
  render();
}

function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (!goal || !(amount > 0)) return;
  goal.saved = Math.round((goal.saved + amount) * 100) / 100;
  saveState();
  render();
}

// One delegated listener for every control on every page.
document.addEventListener('click', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'delete-tx') {
    state.transactions = state.transactions.filter((t) => t.id !== Number(el.dataset.id));
    saveState();
    render();
  } else if (action === 'pay-bill') {
    const bill = state.bills.find((b) => b.id === Number(el.dataset.id));
    if (bill) {
      bill.paid = true;
      saveState();
      render();
    }
  } else if (action === 'reset-budget') {
    state.categories = clone(CATEGORIES);
    saveState();
    render();
  } else if (action === 'add-goal') {
    addToGoal(Number(el.dataset.id), Number(el.dataset.amount));
  } else if (action === 'add-goal-custom') {
    const input = document.querySelector(`input[data-goal="${el.dataset.id}"]`);
    if (input) addToGoal(Number(el.dataset.id), Number(input.value));
  }
});

document.addEventListener('change', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  if (action === 'edit-planned') {
    const cat = state.categories.find((c) => c.id === el.dataset.category);
    const value = Number(el.value);
    if (cat && Number.isFinite(value) && value >= 0) {
      cat.planned = Math.round(value * 100) / 100;
      saveState();
      render();
    }
  } else if (action === 'filter-tx') {
    txFilter.category = el.value;
    render();
    const sel = document.getElementById('tx-category');
    if (sel) sel.focus();
  }
});

document.addEventListener('input', (event) => {
  const el = event.target.closest('[data-action]');
  if (!el || el.dataset.action !== 'search-tx') return;
  txFilter.q = el.value;
  render();
  const box = document.getElementById('tx-search');
  if (box) {
    box.focus();
    box.setSelectionRange(box.value.length, box.value.length);
  }
});

document.addEventListener('submit', (event) => {
  const form = event.target.closest('form[data-action="add-tx"]');
  if (!form) return;
  event.preventDefault();
  addTransaction(form);
});

window.addEventListener('hashchange', render);
render();
