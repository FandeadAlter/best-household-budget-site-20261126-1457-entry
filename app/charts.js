// Small SVG charts, drawn from numbers — no library, no network.
// donut(parts): a spending donut; bars(months): income vs spending columns.

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function donut(parts) {
  const total = parts.reduce((sum, p) => sum + p.value, 0);
  if (total <= 0) return '<p class="small">No spending yet.</p>';
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const r = 78;
  const hole = 52;
  let angle = -Math.PI / 2;
  const slices = parts
    .map((p) => {
      const frac = p.value / total;
      const a0 = angle;
      angle += frac * Math.PI * 2;
      const a1 = angle;
      const large = frac > 0.5 ? 1 : 0;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      return `<path d="M ${cx} ${cy} L ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} Z" fill="${p.color}"/>`;
    })
    .join('');
  return `<svg class="chart" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category">
  ${slices}
  <circle cx="${cx}" cy="${cy}" r="${hole}" fill="#fffdf8"/>
  <text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#26221b">${escape(parts[0].centerTop)}</text>
  <text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="12" fill="#6f675a">${escape(parts[0].centerBottom)}</text>
</svg>`;
}

export function monthBars(months) {
  const width = 640;
  const height = 260;
  const padLeft = 56;
  const padBottom = 28;
  const padTop = 14;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spent))) * 1.05;
  const plotW = width - padLeft - 16;
  const plotH = height - padTop - padBottom;
  const slot = plotW / months.length;
  const barW = Math.min(34, slot / 3);
  const y = (v) => padTop + plotH - (v / max) * plotH;
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const gy = padTop + plotH - f * plotH;
    const val = Math.round((max * f) / 100) * 100;
    return `<line x1="${padLeft}" y1="${gy.toFixed(1)}" x2="${width - 16}" y2="${gy.toFixed(1)}" stroke="#e4dccb"/>
    <text x="${padLeft - 8}" y="${(gy + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#6f675a">$${val.toLocaleString('en-US')}</text>`;
  }).join('');
  const bars = months
    .map((m, i) => {
      const x = padLeft + i * slot + slot / 2;
      const incomeH = plotH - (y(m.income) - padTop);
      const spentH = plotH - (y(m.spent) - padTop);
      return `<rect x="${(x - barW - 3).toFixed(1)}" y="${y(m.income).toFixed(1)}" width="${barW}" height="${incomeH.toFixed(1)}" rx="2" fill="#2e7d4f"/>
      <rect x="${(x + 3).toFixed(1)}" y="${y(m.spent).toFixed(1)}" width="${barW}" height="${spentH.toFixed(1)}" rx="2" fill="#c25e3a"/>
      <text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="12" fill="#26221b">${escape(m.month.replace(' 2026', ''))}</text>`;
    })
    .join('');
  return `<div class="chart-wrap"><svg class="chart" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="Income versus spending, last six months">
  ${grid}
  ${bars}
</svg></div>
<p class="legend"><span><span class="dot" style="background:#2e7d4f"></span>Income</span><span><span class="dot" style="background:#c25e3a"></span>Spent</span></p>`;
}
