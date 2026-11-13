// Header art: a split-flap departures board whose rows come from the data.
// Plain SVG with CSS animation, so it works as an <img> on GitHub. Motion stops under prefers-reduced-motion.

const THEMES = {
  dark: { bg: '#0d1117', panel: '#151b23', tile: '#212830', tileEdge: '#2f3742', ink: '#e6edf3', muted: '#8b949e', line: '#30363d', green: '#3fb950', amber: '#d29922', scan: '#58a6ff' },
  light: { bg: '#ffffff', panel: '#f6f8fa', tile: '#ffffff', tileEdge: '#d1d9e0', ink: '#1f2328', muted: '#59636e', line: '#d1d9e0', green: '#1a7f37', amber: '#9a6700', scan: '#0969da' },
};

const SIGNUP_SHORT = {
  none: 'NO SIGN-UP', 'email only': 'EMAIL FIELD', 'email link': 'MAGIC LINK', 'email + password': 'PASSWORD',
  Google: 'GOOGLE', GitHub: 'GITHUB', 'GitHub PR or issue': 'GITHUB PR', 'CLI or API': 'CLI / API', 'mail pitch': 'MAIL',
  phone: 'PHONE', X: 'X', LinkedIn: 'LINKEDIN', 'other OAuth': 'OAUTH', unknown: '?',
};

const xml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function headerSvg({ theme, rows, stats, still = false }) {
  const t = THEMES[theme];
  const W = 1280;
  const H = 400;
  const TILES = 15;
  const tileW = 25;
  const tileH = 32;
  const gap = 3;
  const x0 = 72;
  const y0 = 106;
  const rowH = 42;
  const cols = { signup: 560, link: 770, live: 935, status: 1088 };

  const font = "ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace";
  let tiles = '';
  let cells = '';
  rows.forEach((d, r) => {
    const y = y0 + r * rowH;
    const name = d.name.toUpperCase().replace(/\s+\(.*\)$/, '').slice(0, TILES).padEnd(TILES);
    [...name].forEach((ch, c) => {
      const x = x0 + c * (tileW + gap);
      const delay = (0.15 + r * 0.22 + c * 0.035).toFixed(3);
      tiles += `<g class="flap" style="animation-delay:${delay}s"><rect x="${x}" y="${y}" width="${tileW}" height="${tileH}" rx="4"/><line x1="${x}" y1="${y + tileH / 2}" x2="${x + tileW}" y2="${y + tileH / 2}"/>${ch.trim() ? `<text x="${x + tileW / 2}" y="${y + 22}">${xml(ch)}</text>` : ''}</g>`;
    });
    const delay = (0.6 + r * 0.22).toFixed(2);
    const link = d.link === 'dofollow' ? 'DOFOLLOW' : d.link === 'nofollow' ? 'NOFOLLOW' : d.link === 'no link' ? 'NO LINK' : '?';
    const live = d.daysToLive === 0 ? 'SAME DAY' : d.daysToLive === 1 ? '1 DAY' : `${d.daysToLive} DAYS`;
    cells += `<g class="cell" style="animation-delay:${delay}s">`;
    cells += `<text class="val" x="${cols.signup}" y="${y + 22}">${xml(SIGNUP_SHORT[d.signup[0]] ?? '?')}</text>`;
    cells += `<text class="val" x="${cols.link}" y="${y + 22}">${link}</text>`;
    cells += `<text class="val" x="${cols.live}" y="${y + 22}">${live}</text>`;
    cells += `<rect class="pill" x="${cols.status}" y="${y + 4}" width="106" height="24" rx="12"/><circle class="dot" cx="${cols.status + 18}" cy="${y + 16}" r="5" style="animation-delay:${(r * 0.4).toFixed(1)}s"/><text class="pilltext" x="${cols.status + 32}" y="${y + 21}">LIVE</text>`;
    cells += '</g>';
  });

  const boardBottom = y0 + rows.length * rowH;
  const footY = boardBottom + 34;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="title desc">
<title id="title">Awesome Launch Directories</title>
<desc id="desc">A departures board listing launch directories with their sign-up method, link type and how fast a listing went live.</desc>
<style>
  text { font-family: ${font}; }
  .head { fill: ${t.muted}; font-size: 13px; letter-spacing: 2.5px; }
  .flap rect { fill: ${t.tile}; stroke: ${t.tileEdge}; }
  .flap line { stroke: ${t.bg}; stroke-width: 1.5; opacity: .9; }
  .flap text { fill: ${t.ink}; font-size: 20px; font-weight: 600; text-anchor: middle; }
  .flap { transform-box: fill-box; transform-origin: center; animation: flip .42s cubic-bezier(.3,.7,.4,1) both; }
  .val { fill: ${t.ink}; font-size: 15px; letter-spacing: 1px; }
  .cell { animation: fade .6s ease-out both; }
  .pill { fill: none; stroke: ${t.green}; stroke-width: 1.5; }
  .pilltext { fill: ${t.green}; font-size: 13px; font-weight: 700; letter-spacing: 2px; }
  .dot { fill: ${t.green}; animation: pulse 2.4s ease-in-out infinite; }
  .scan { fill: ${t.scan}; opacity: 0; animation: scan 7s ease-in-out 2.4s infinite; }
  .foot { fill: ${t.muted}; font-size: 14px; letter-spacing: 1px; }
  .foot tspan.n { fill: ${t.ink}; font-weight: 700; }
  @keyframes flip { 0% { transform: scaleY(0); opacity: 0; } 60% { transform: scaleY(1.06); opacity: 1; } 100% { transform: scaleY(1); opacity: 1; } }
  @keyframes fade { from { opacity: 0; transform: translateX(-6px); } to { opacity: 1; transform: none; } }
  @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .25; } }
  @keyframes scan { 0% { opacity: 0; transform: translateY(0); } 8% { opacity: .07; } 85% { opacity: .07; transform: translateY(${(rows.length - 1) * rowH}px); } 100% { opacity: 0; transform: translateY(${(rows.length - 1) * rowH}px); } }
  @media (prefers-reduced-motion: reduce) { .flap, .cell, .dot, .scan { animation: none; } }${still ? '\n  .flap, .cell, .dot, .scan { animation: none !important; }' : ''}
</style>
<rect width="${W}" height="${H}" fill="${t.bg}"/>
<rect x="40" y="36" width="${W - 80}" height="${H - 72}" rx="18" fill="${t.panel}" stroke="${t.line}"/>
<text class="head" x="${x0}" y="84">DIRECTORY</text>
<text class="head" x="${cols.signup}" y="84">SIGN-UP</text>
<text class="head" x="${cols.link}" y="84">LINK</text>
<text class="head" x="${cols.live}" y="84">LIVE IN</text>
<text class="head" x="${cols.status}" y="84">STATUS</text>
<line x1="${x0}" y1="94" x2="${W - 72}" y2="94" stroke="${t.line}"/>
<rect class="scan" x="56" y="${y0 - 4}" width="${W - 112}" height="${tileH + 8}" rx="8"/>
${tiles}
${cells}
<line x1="${x0}" y1="${boardBottom + 6}" x2="${W - 72}" y2="${boardBottom + 6}" stroke="${t.line}"/>
<text class="foot" x="${x0}" y="${footY}"><tspan class="n">${stats.total}</tspan> PLACES TRIED  ·  <tspan class="n">${stats.live}</tspan> LIVE SO FAR  ·  <tspan class="n">${stats.badge}</tspan> WANT A BADGE  ·  <tspan class="n">${stats.paidOnly}</tspan> PAID ONLY</text>
</svg>
`;
}
