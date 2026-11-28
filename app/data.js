// Seed data for Hearth & Ledger: the Alvarez household, November 2026.
// Every figure is a real month-to-date number for this household. Category spending is
// computed from the transactions below, so the budget page, the ledger and the
// dashboard can never disagree with each other.

export const HOUSEHOLD = {
  name: 'The Alvarez Family',
  members: 'Maya & Jordan Alvarez, kids aged 8 and 11, and Milo the dog',
  month: 'November 2026',
  monthShort: 'Nov 2026',
  daysInMonth: 30,
  dayToday: 28,
  currency: 'USD',
};

export const INCOME_SOURCES = [
  { source: 'Maya Alvarez — 4th-grade teacher', monthly: 4150 },
  { source: 'Jordan Alvarez — electrician', monthly: 2700 },
];

export const CATEGORIES = [
  { id: 'housing', name: 'Housing', planned: 1850, color: '#2f5d8a' },
  { id: 'groceries', name: 'Groceries', planned: 720, color: '#2e7d4f' },
  { id: 'utilities', name: 'Utilities', planned: 310, color: '#a86a12' },
  { id: 'transport', name: 'Transport', planned: 480, color: '#7a5c9e' },
  { id: 'dining', name: 'Dining out', planned: 260, color: '#c25e3a' },
  { id: 'health', name: 'Health', planned: 240, color: '#4a8a8a' },
  { id: 'entertainment', name: 'Entertainment', planned: 180, color: '#b3382e' },
  { id: 'clothing', name: 'Clothing', planned: 120, color: '#8a6d3b' },
  { id: 'kids', name: 'Kids & school', planned: 200, color: '#5b7fa6' },
  { id: 'home', name: 'Home & garden', planned: 150, color: '#6b8e23' },
  { id: 'personal', name: 'Personal care', planned: 140, color: '#9c6b9e' },
  { id: 'subscriptions', name: 'Subscriptions', planned: 88, color: '#555f6e' },
  { id: 'savings', name: 'Savings', planned: 1200, color: '#2e7d4f' },
  { id: 'travel', name: 'Travel fund', planned: 300, color: '#2f8a7d' },
  { id: 'gifts', name: 'Gifts & giving', planned: 150, color: '#b0762a' },
  { id: 'pets', name: 'Pets', planned: 90, color: '#7a6a5c' },
  { id: 'buffer', name: 'Buffer / unassigned', planned: 372, color: '#999999' },
];

// amount is positive; type 'expense' or 'income'. Dates are November 2026.
export const TRANSACTIONS = [
  { id: 1, date: '2026-11-01', desc: 'Rent — Maple Court Apartments', category: 'housing', amount: 1850.0, type: 'expense' },
  { id: 2, date: '2026-11-01', desc: 'Auto-transfer to savings', category: 'savings', amount: 1200.0, type: 'expense' },
  { id: 3, date: '2026-11-01', desc: 'Transfer to travel fund', category: 'travel', amount: 300.0, type: 'expense' },
  { id: 4, date: '2026-11-02', desc: 'Taco truck lunch', category: 'dining', amount: 18.5, type: 'expense' },
  { id: 5, date: '2026-11-02', desc: 'Netflix', category: 'subscriptions', amount: 15.49, type: 'expense' },
  { id: 6, date: '2026-11-02', desc: 'Spotify', category: 'subscriptions', amount: 11.99, type: 'expense' },
  { id: 7, date: '2026-11-03', desc: 'Whole Foods Market', category: 'groceries', amount: 86.4, type: 'expense' },
  { id: 8, date: '2026-11-03', desc: 'School supplies — Target', category: 'kids', amount: 38.3, type: 'expense' },
  { id: 9, date: '2026-11-03', desc: 'YouTube Premium', category: 'subscriptions', amount: 13.99, type: 'expense' },
  { id: 10, date: '2026-11-04', desc: 'Shell — gas', category: 'transport', amount: 48.2, type: 'expense' },
  { id: 11, date: '2026-11-05', desc: 'City Power — electric bill', category: 'utilities', amount: 142.0, type: 'expense' },
  { id: 12, date: '2026-11-05', desc: 'iCloud storage', category: 'subscriptions', amount: 2.99, type: 'expense' },
  { id: 13, date: '2026-11-06', desc: 'Metro monthly pass', category: 'transport', amount: 85.0, type: 'expense' },
  { id: 14, date: '2026-11-06', desc: 'CVS pharmacy', category: 'health', amount: 28.5, type: 'expense' },
  { id: 15, date: '2026-11-07', desc: 'Trader Joe\u2019s', category: 'groceries', amount: 74.25, type: 'expense' },
  { id: 16, date: '2026-11-07', desc: 'Haircut — Maya', category: 'personal', amount: 45.0, type: 'expense' },
  { id: 17, date: '2026-11-07', desc: 'Paycheck — Maya Alvarez', category: null, amount: 2075.0, type: 'income' },
  { id: 18, date: '2026-11-08', desc: 'Pizza night', category: 'dining', amount: 42.75, type: 'expense' },
  { id: 19, date: '2026-11-08', desc: 'Vet — Milo checkup', category: 'pets', amount: 61.2, type: 'expense' },
  { id: 20, date: '2026-11-09', desc: 'City Water Dept', category: 'utilities', amount: 68.4, type: 'expense' },
  { id: 21, date: '2026-11-09', desc: 'Movie night — Regal', category: 'entertainment', amount: 46.0, type: 'expense' },
  { id: 22, date: '2026-11-09', desc: 'Audible', category: 'subscriptions', amount: 14.95, type: 'expense' },
  { id: 23, date: '2026-11-10', desc: 'Car insurance — Geico', category: 'transport', amount: 122.0, type: 'expense' },
  { id: 24, date: '2026-11-10', desc: 'Hardware store — faucet parts', category: 'home', amount: 62.75, type: 'expense' },
  { id: 25, date: '2026-11-11', desc: 'NorthState Internet', category: 'utilities', amount: 59.75, type: 'expense' },
  { id: 26, date: '2026-11-12', desc: 'Costco — bulk groceries', category: 'groceries', amount: 148.9, type: 'expense' },
  { id: 27, date: '2026-11-12', desc: 'Field trip — science museum', category: 'kids', amount: 45.0, type: 'expense' },
  { id: 28, date: '2026-11-12', desc: 'New York Times', category: 'subscriptions', amount: 4.0, type: 'expense' },
  { id: 29, date: '2026-11-13', desc: 'Dentist copay — Jordan', category: 'health', amount: 85.0, type: 'expense' },
  { id: 30, date: '2026-11-14', desc: 'Shell — gas', category: 'transport', amount: 52.1, type: 'expense' },
  { id: 31, date: '2026-11-14', desc: 'Kids\u2019 shoes — Nordstrom Rack', category: 'clothing', amount: 54.4, type: 'expense' },
  { id: 32, date: '2026-11-14', desc: 'Paycheck — Jordan Alvarez', category: null, amount: 1350.0, type: 'income' },
  { id: 33, date: '2026-11-15', desc: 'Sushi — Sakura', category: 'dining', amount: 58.4, type: 'expense' },
  { id: 34, date: '2026-11-15', desc: 'Dropbox', category: 'subscriptions', amount: 9.99, type: 'expense' },
  { id: 35, date: '2026-11-16', desc: 'Aldi', category: 'groceries', amount: 92.35, type: 'expense' },
  { id: 36, date: '2026-11-16', desc: 'Birthday gift — Aunt Rosa', category: 'gifts', amount: 42.5, type: 'expense' },
  { id: 37, date: '2026-11-17', desc: 'Gym — FitZone', category: 'health', amount: 42.0, type: 'expense' },
  { id: 38, date: '2026-11-18', desc: 'Mobile — Tello', category: 'utilities', amount: 84.0, type: 'expense' },
  { id: 39, date: '2026-11-18', desc: 'Uber — airport run', category: 'transport', amount: 24.6, type: 'expense' },
  { id: 40, date: '2026-11-18', desc: 'Disney+', category: 'subscriptions', amount: 13.99, type: 'expense' },
  { id: 41, date: '2026-11-19', desc: 'Tutoring — maths, 2 sessions', category: 'kids', amount: 81.0, type: 'expense' },
  { id: 42, date: '2026-11-20', desc: 'Concert tickets — The Lumineers', category: 'entertainment', amount: 96.5, type: 'expense' },
  { id: 43, date: '2026-11-21', desc: 'Trader Joe\u2019s', category: 'groceries', amount: 110.5, type: 'expense' },
  { id: 44, date: '2026-11-21', desc: 'Light bulbs & air filters', category: 'home', amount: 36.0, type: 'expense' },
  { id: 45, date: '2026-11-21', desc: 'Paycheck — Maya Alvarez', category: null, amount: 2075.0, type: 'income' },
  { id: 46, date: '2026-11-22', desc: 'Sunday brunch — The Corner Caf\u00e9', category: 'dining', amount: 61.1, type: 'expense' },
  { id: 47, date: '2026-11-23', desc: 'Thrift store — winter coats', category: 'clothing', amount: 32.0, type: 'expense' },
  { id: 48, date: '2026-11-24', desc: 'Shell — gas', category: 'transport', amount: 46.3, type: 'expense' },
  { id: 49, date: '2026-11-24', desc: 'Haircut — Jordan', category: 'personal', amount: 38.0, type: 'expense' },
  { id: 50, date: '2026-11-25', desc: 'CVS pharmacy', category: 'health', amount: 29.5, type: 'expense' },
  { id: 51, date: '2026-11-26', desc: 'Coffee — Blue Bottle', category: 'dining', amount: 34.0, type: 'expense' },
  { id: 52, date: '2026-11-26', desc: 'Car wash', category: 'transport', amount: 18.0, type: 'expense' },
  { id: 53, date: '2026-11-26', desc: 'Toiletries — Target', category: 'personal', amount: 29.0, type: 'expense' },
  { id: 54, date: '2026-11-28', desc: 'Paycheck — Jordan Alvarez', category: null, amount: 1350.0, type: 'income' },
];

// Bills coming due in December, plus what November already paid.
export const BILLS = [
  { id: 1, name: 'Rent — Maple Court Apartments', amount: 1850.0, due: '2026-12-01', autopay: true, paid: false, note: 'Due in 3 days' },
  { id: 2, name: 'Electric — City Power', amount: 145.0, due: '2026-12-05', autopay: true, paid: false, note: 'Estimate — last bill $142.00' },
  { id: 3, name: 'Car insurance — Geico', amount: 122.0, due: '2026-12-10', autopay: true, paid: false, note: '' },
  { id: 4, name: 'Internet — NorthState', amount: 59.75, due: '2026-12-11', autopay: true, paid: false, note: '' },
  { id: 5, name: 'Water — City Water Dept', amount: 68.0, due: '2026-12-15', autopay: false, paid: false, note: 'Estimate — last bill $68.40' },
  { id: 6, name: 'Mobile — Tello (2 lines)', amount: 84.0, due: '2026-12-18', autopay: true, paid: false, note: '' },
  { id: 7, name: 'Gym — FitZone', amount: 42.0, due: '2026-12-20', autopay: false, paid: false, note: '' },
  { id: 8, name: 'Spotify', amount: 11.99, due: '2026-12-22', autopay: true, paid: false, note: '' },
  { id: 9, name: 'Netflix', amount: 15.49, due: '2026-12-24', autopay: true, paid: false, note: '' },
];

export const PAID_BILLS_NOVEMBER = [
  { name: 'Rent — Maple Court Apartments', amount: 1850.0, paidOn: '2026-11-01' },
  { name: 'Electric — City Power', amount: 142.0, paidOn: '2026-11-05' },
  { name: 'Water — City Water Dept', amount: 68.4, paidOn: '2026-11-09' },
  { name: 'Car insurance — Geico', amount: 122.0, paidOn: '2026-11-10' },
  { name: 'Internet — NorthState', amount: 59.75, paidOn: '2026-11-11' },
  { name: 'Mobile — Tello (2 lines)', amount: 84.0, paidOn: '2026-11-18' },
];

export const GOALS = [
  { id: 1, name: 'Emergency fund', saved: 7250, target: 10000, note: '6 months of essentials — $2,750 to go' },
  { id: 2, name: 'Family vacation — Oregon coast, June 2027', saved: 1860, target: 2400, note: '$540 to go — cabin is booked' },
  { id: 3, name: 'New car down payment', saved: 3400, target: 8000, note: '$4,600 to go — aiming for March 2027' },
  { id: 4, name: 'Kitchen refresh', saved: 1150, target: 5000, note: '$3,850 to go — paint and counters first' },
];

// Six months of income vs spending, for the Insights page.
export const MONTHS = [
  { month: 'Jun 2026', income: 6850, spent: 6210 },
  { month: 'Jul 2026', income: 6850, spent: 6480 },
  { month: 'Aug 2026', income: 7010, spent: 6905, note: 'Jordan worked overtime' },
  { month: 'Sep 2026', income: 6850, spent: 6035 },
  { month: 'Oct 2026', income: 6850, spent: 6340 },
  { month: 'Nov 2026', income: 6850, spent: 5807.54, note: 'So far — 2 days left' },
];
