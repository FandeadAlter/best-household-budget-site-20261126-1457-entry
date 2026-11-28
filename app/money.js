// Money formatting for the budget site. One job: turn numbers into readable dollars.

export function fmt(n) {
  return '$' + Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function fmt0(n) {
  return '$' + Math.round(Number(n)).toLocaleString('en-US');
}

export function pct(n) {
  return Math.round(Number(n) * 100) + '%';
}

// Short date: '2026-11-07' -> 'Nov 7'
export function shortDate(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = String(iso).split('-');
  if (parts.length !== 3) return String(iso);
  return months[Number(parts[1]) - 1] + ' ' + Number(parts[2]);
}
