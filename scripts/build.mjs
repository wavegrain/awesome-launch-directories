#!/usr/bin/env node
// Builds README.md, lists/*.md, downloads/* and the header art from data/directories.json.
// Usage: node scripts/build.mjs          (write all generated files)
//        node scripts/build.mjs --check  (validate the data and fail if a generated file is out of date)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { headerSvg } from './header-svg.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');
const data = JSON.parse(read('data/directories.json'));
const check = process.argv.includes('--check');

// ---------- validation ----------

const ENUMS = {
  category: ['launch', 'ai-tools', 'saas', 'mcp-agents', 'developer', 'github-list', 'design'],
  signup: ['none', 'email only', 'email link', 'email + password', 'Google', 'GitHub', 'X', 'LinkedIn', 'other OAuth', 'phone', 'mail pitch', 'GitHub PR or issue', 'CLI or API', 'unknown'],
  gates: ['captcha', 'click test', 'phone', 'badge or backlink', 'payment', 'review', 'DNS'],
  pricing: ['free', 'free with paid upgrades', 'paid only', 'unknown'],
  link: ['dofollow', 'nofollow', 'unknown', 'no link'],
  linkSource: ['checked', 'claimed by the site', null],
  badge: ['none', 'required to be listed', 'required for dofollow', 'link back asked', 'optional'],
  result: ['live', 'pending', 'not listed'],
};
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function validate() {
  const errors = [];
  const names = new Set();
  const all = [...data.directories, ...data.avoid];
  for (const d of data.directories) {
    const at = `"${d.name}"`;
    if (!d.name) errors.push('an entry has no name');
    if (names.has(d.name.toLowerCase())) errors.push(`${at} is listed twice`);
    names.add(d.name.toLowerCase());
    if (!/^https:\/\/[^\s]+$/.test(d.url)) errors.push(`${at}: url must start with https://`);
    if (/[?&]utm_/.test(d.url)) errors.push(`${at}: url has a tracking tag`);
    for (const k of ['category', 'pricing', 'link', 'linkSource', 'badge', 'result']) {
      if (!ENUMS[k].includes(d[k])) errors.push(`${at}: ${k} "${d[k]}" is not one of ${ENUMS[k].join(', ')}`);
    }
    if (!d.signup.length) errors.push(`${at}: signup is empty`);
    for (const v of d.signup) if (!ENUMS.signup.includes(v)) errors.push(`${at}: signup "${v}" is not a value from SIGNUP-METHODS`);
    for (const v of d.gates) if (!ENUMS.gates.includes(v)) errors.push(`${at}: gate "${v}" is unknown`);
    if (d.link !== 'unknown' && d.linkSource === null) errors.push(`${at}: say how the link type is known`);
    if (d.daysToLive !== null && (d.result !== 'live' || !Number.isInteger(d.daysToLive))) errors.push(`${at}: daysToLive needs a live result and whole days`);
    if (d.dr !== null && (!Number.isInteger(d.dr) || !d.drSource)) errors.push(`${at}: a DR needs a whole number and a source`);
    if (d.pricing === 'paid only' && !d.cheapestPaid) errors.push(`${at}: paid only needs cheapestPaid`);
    for (const k of ['firstTried', 'lastChecked']) if (!DATE.test(d[k])) errors.push(`${at}: ${k} must be YYYY-MM-DD`);
    if (typeof d.launchDays !== 'boolean') errors.push(`${at}: launchDays must be true or false`);
  }
  for (const a of data.avoid) {
    if (!a.name || !a.url?.startsWith('https://') || !a.reason || !DATE.test(a.checked)) errors.push(`avoid entry "${a.name}" needs name, https url, reason and checked date`);
  }
  const text = JSON.stringify(all);
  if (text.includes('\u2014')) errors.push('the data holds an em dash; use a plain dash');
  if (/listings\+|@wavegrain|main media/i.test(text)) errors.push('the data holds a private address or company name');
  return errors;
}

// ---------- formatting helpers ----------

const SIGNUP_LABEL = {
  none: 'No sign-up', 'email only': 'Email field', 'email link': 'Magic link', 'email + password': 'Password account',
  Google: 'Google', GitHub: 'GitHub', X: 'X', LinkedIn: 'LinkedIn', 'other OAuth': 'OAuth', phone: 'Phone',
  'mail pitch': 'Send a mail', 'GitHub PR or issue': 'GitHub PR', 'CLI or API': 'CLI or API', unknown: 'Unknown',
};
const CATEGORY = {
  launch: { title: 'Launch sites', file: 'launch-sites.md', blurb: 'Places that launch a product on a date, with a ranking, a queue or a newsletter.' },
  'ai-tools': { title: 'AI tool directories', file: 'ai-tool-directories.md', blurb: 'Directories of AI tools. This is the biggest and noisiest group.' },
  saas: { title: 'SaaS and software directories', file: 'saas-directories.md', blurb: 'Review sites, alternatives sites and general software directories.' },
  'mcp-agents': { title: 'MCP servers, agents and skills', file: 'mcp-and-agents.md', blurb: 'Registries and directories for MCP servers, agent plugins and skills.' },
  developer: { title: 'Developer and API directories', file: 'developer-and-api.md', blurb: 'Places for API specs, open-source repos and developer tools.' },
  'github-list': { title: 'GitHub lists', file: 'github-lists.md', blurb: 'Curated lists on GitHub that take a pull request or an issue.' },
  design: { title: 'Design galleries', file: 'design-galleries.md', blurb: 'Galleries that pick sites for their look. Most decline more than they take.' },
};

const esc = (s) => String(s).replace(/\|/g, '\\|');
const nameCell = (d) => `[${esc(d.name)}](${d.url})`;
const signupCell = (d) => {
  const first = SIGNUP_LABEL[d.signup[0]];
  const lower = (l) => (/^(Google|GitHub|X|LinkedIn|OAuth|CLI)/.test(l) ? l : l[0].toLowerCase() + l.slice(1));
  const more = d.signup.slice(1).filter((v) => v !== 'unknown').map((v) => lower(SIGNUP_LABEL[v]));
  const gates = d.gates.filter((g) => g !== 'review' && g !== 'badge or backlink' && g !== 'payment');
  return [first + (more.length ? ` (or ${more.join(', ')})` : '') + (d.signupClaimed ? ' ²' : ''), ...gates].join(', ');
};
const costCell = (d) => {
  if (d.pricing === 'paid only') return `💲 Paid (${d.cheapestPaid})`;
  if (d.pricing === 'free with paid upgrades') return d.cheapestPaid ? `Free, paid from ${d.cheapestPaid}` : 'Free, paid options';
  if (d.pricing === 'free') return 'Free';
  return 'Unknown';
};
const linkCell = (d) => {
  if (d.link === 'dofollow') return d.linkSource === 'checked' ? '🟢\u00a0Dofollow' : '🟡\u00a0Dofollow\u00a0¹';
  if (d.link === 'nofollow') return d.linkSource === 'checked' ? '⚪\u00a0Nofollow' : '⚪\u00a0Nofollow\u00a0¹';
  if (d.link === 'no link') return 'No\u00a0link';
  return '?';
};
const badgeCell = (d) => ({
  none: '-', 'required to be listed': '🏷️\u00a0To\u00a0be\u00a0listed', 'required for dofollow': '🏷️\u00a0For\u00a0dofollow',
  'link back asked': '🔗\u00a0Link\u00a0back', optional: 'Optional',
}[d.badge]);
const liveCell = (d) => {
  if (d.result === 'live') {
    if (d.daysToLive === 0) return '⚡\u00a0Same\u00a0day';
    if (d.daysToLive === 1) return '⚡\u00a01\u00a0day';
    if (d.daysToLive !== null) return `${d.daysToLive}\u00a0days`;
    return 'Live';
  }
  return d.result === 'pending' ? 'Waiting' : 'Not\u00a0listed';
};
const drCell = (d) => (d.dr === null ? '-' : `${d.dr} ³`);

const SHORT_COLS = ['Directory', 'Sign-up', 'Cost', 'Link', 'Badge', 'Live for us'];
const shortRow = (d) => [nameCell(d), signupCell(d), costCell(d), linkCell(d), badgeCell(d), liveCell(d)];
const FULL_COLS = ['Directory', 'Sign-up', 'Cost', 'Link', 'Badge', 'Live for us', 'DR', 'Checked', 'Notes'];
const fullRow = (d) => [...shortRow(d), drCell(d), d.lastChecked, esc(d.note || '-')];

// Pipes are aligned by string length, which is what awesome-lint's table-pipe-alignment rule measures.
function table(cols, rows) {
  const widths = cols.map((c, i) => Math.max(3, c.length, ...rows.map((r) => String(r[i]).length)));
  const line = (cells) => `| ${cells.map((c, i) => String(c).padEnd(widths[i])).join(' | ')} |`;
  return [line(cols), line(widths.map((w) => '-'.repeat(w))), ...rows.map(line)].join('\n');
}

// Order inside every table: live first, then fastest, then dofollow, then by name.
const rank = (d) => (d.result === 'live' ? 0 : d.result === 'pending' ? 1 : 2);
const linkRank = (d) => ({ dofollow: 0, nofollow: 1, unknown: 2, 'no link': 3 }[d.link]);
const byUse = (a, b) =>
  rank(a) - rank(b) || (a.daysToLive ?? 99) - (b.daysToLive ?? 99) || linkRank(a) - linkRank(b) ||
  a.name.localeCompare(b.name, 'en', { sensitivity: 'base' });
const sorted = (list) => [...list].sort(byUse);

// ---------- filters ----------

const D = data.directories;
const notPaidOnly = (d) => d.pricing !== 'paid only';
const FILTERS = [
  {
    id: 'live-in-a-day', title: 'Live in a day',
    intro: 'Places where our listing went live on the same day or the next day.',
    pick: (d) => d.result === 'live' && d.daysToLive !== null && d.daysToLive <= 1,
  },
  {
    id: 'free-and-dofollow', title: 'Free and dofollow',
    intro: 'A free path exists and the listing link is dofollow, which passes search ranking.\n🟢 means we read the link on a live page; 🟡 means the site says so and we have not seen it yet.\nMany of these want a badge first; see the Badge column.',
    pick: (d) => notPaidOnly(d) && d.link === 'dofollow',
  },
  {
    id: 'no-account-needed', title: 'No account needed',
    intro: 'An open form, one email field, one command or one pull request.\nNo password, no OAuth sign-in and no phone number.',
    pick: (d) => notPaidOnly(d) && ['none', 'email only', 'CLI or API'].includes(d.signup[0]) && !d.gates.includes('phone') && d.category !== 'github-list',
  },
  {
    id: 'needs-a-badge', title: 'Needs a badge',
    intro: 'These want their badge or a link back on your site, either to list you at all or to make the link dofollow.\nA badge is a link from your site to theirs, so decide how many you want in your footer before you start.',
    pick: (d) => ['required to be listed', 'required for dofollow', 'link back asked'].includes(d.badge),
  },
  {
    id: 'launch-days', title: 'Launch days',
    intro: 'Sites that put you on a launch date or a weekly board.\nFree slots are often weeks or months out; the paid plans sell an earlier date.',
    pick: (d) => d.launchDays,
  },
];

// ---------- output builders ----------

const isBadge = (d) => ['required to be listed', 'required for dofollow', 'link back asked'].includes(d.badge);
const stats = {
  total: D.length,
  live: D.filter((d) => d.result === 'live').length,
  dofollow: D.filter((d) => d.link === 'dofollow').length,
  checkedDofollow: D.filter((d) => d.link === 'dofollow' && d.linkSource === 'checked').length,
  paidOnly: D.filter((d) => d.pricing === 'paid only').length,
  badge: D.filter(isBadge).length,
  avoid: data.avoid.length,
};

const FOOTNOTES = [
  '¹ Claimed by the site, not yet seen by us on a live page.',
  '² The site says it offers this sign-up; we did not use it.',
  '³ DR (Ahrefs Domain Rating) as claimed by the site or a third party, not measured by us.',
].join('<br>\n');

// awesome-lint allows each URL once per README, so every directory sits in exactly one README section:
// the first quick filter it matches, else its category. The full, overlapping views live in filters/ and lists/.
const placed = new Set();
const takeFor = (pick) => {
  const rows = sorted(D.filter((d) => !placed.has(d) && pick(d)));
  rows.forEach((d) => placed.add(d));
  return rows;
};
const collapse = (rows, body) =>
  rows.length > 30 ? `<details>\n<summary>Show all ${rows.length}</summary>\n\n${body}\n\n</details>` : body;

function filterSection(f, i) {
  const all = D.filter(f.pick);
  const rows = takeFor(f.pick);
  f.count = all.length;
  f.shown = rows.length;
  const above = i === 0 ? '' : ` Places already shown in a section above are not repeated here; [the full view](filters/${f.id}.md) has all ${all.length}.`;
  return `### ${f.title}\n\n${f.intro}${above ? '\n' + above.trim() : `\nThe [full view](filters/${f.id}.md) adds notes and dates.`}\n\n${collapse(rows, table(SHORT_COLS, rows.map(shortRow)))}`;
}

function categorySection(cat) {
  const c = CATEGORY[cat];
  const all = D.filter((d) => d.category === cat);
  const rows = takeFor((d) => d.category === cat);
  c.count = all.length;
  c.shown = rows.length;
  const lead = `${c.blurb}\nThe rest of this group, ${rows.length} of ${all.length}; [${c.file}](lists/${c.file}) has all of them with notes, DR claims and dates.`;
  return `### ${c.title}\n\n${lead}\n\n${collapse(rows, table(SHORT_COLS, rows.map(shortRow)))}`;
}

function avoidSection() {
  const rows = data.avoid.map((a) => [`${esc(a.name)} (\`${new URL(a.url).hostname}\`)`, esc(a.reason), a.checked]);
  return table(['Place', 'What we saw', 'Checked'], rows);
}

const LEGEND = [
  ['Sign-up', 'What the place asked for first: no sign-up, an email field, a magic link, a password account, Google, a GitHub PR, a CLI'],
  ['Cost', 'Free, free with paid upgrades (with the cheapest one we saw), or paid only'],
  ['Link', '🟢 dofollow, read by us on a live page · 🟡 dofollow, claimed by the site · ⚪ nofollow · No link · ? not known yet'],
  ['Badge', '🏷️ their badge on your site, to be listed at all or to get a dofollow link · 🔗 a link back asked · Optional'],
  ['Live for us', '⚡ same day or next day · the days it took · Waiting · Not listed (we stopped, or it refused)'],
];

const GENERATED = '<!-- Generated by scripts/build.mjs from data/directories.json. Do not edit this file; edit the data file and run npm run build. -->';

function page(title, intro, rows) {
  return `${GENERATED}

# ${title}

${intro}
${rows.length} places, last checked ${minMax(rows)}.
Back to the [main list](../README.md).

${table(FULL_COLS, rows.map(fullRow))}

${FOOTNOTES}
`;
}

function minMax(rows) {
  const dates = rows.map((d) => d.lastChecked).sort();
  return dates[0] === dates.at(-1) ? `on ${dates[0]}` : `between ${dates[0]} and ${dates.at(-1)}`;
}

function csv() {
  const cols = ['name', 'url', 'category', 'signup', 'gates', 'pricing', 'cheapestPaid', 'link', 'linkSource', 'badge', 'launchDays', 'daysToLive', 'dr', 'drSource', 'result', 'firstTried', 'lastChecked', 'note'];
  const cell = (v) => {
    const s = Array.isArray(v) ? v.join('; ') : v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [cols.join(','), ...D.map((d) => cols.map((k) => cell(d[k])).join(','))].join('\n') + '\n';
}

function render(template) {
  const filters = FILTERS.map(filterSection).join('\n\n');
  const categories = Object.keys(CATEGORY).map(categorySection).join('\n\n');
  if (placed.size !== D.length) throw new Error('some directories are in no README section');
  const vars = {
    ...stats,
    updated: data.updated,
    filters,
    categories,
    avoidTable: avoidSection(),
    footnotes: FOOTNOTES,
    legend: table(['Column', 'What it means'], LEGEND),
    ...Object.fromEntries(FILTERS.map((f) => [`count_${f.id.replace(/-/g, '_')}`, f.count])),
    ...Object.fromEntries(Object.entries(CATEGORY).map(([k, c]) => [`count_${k.replace(/-/g, '_')}`, c.count])),
  };
  return template.replace(/\{\{(\w+)\}\}/g, (m, k) => {
    if (!(k in vars)) throw new Error(`template uses unknown {{${k}}}`);
    return String(vars[k]);
  });
}

// ---------- main ----------

const errors = validate();
if (errors.length) {
  console.error(`data/directories.json has ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}

const outputs = new Map();
outputs.set('README.md', render(read('templates/README.md')));
for (const [cat, c] of Object.entries(CATEGORY)) outputs.set(`lists/${c.file}`, page(c.title, c.blurb, sorted(D.filter((d) => d.category === cat))));
for (const f of FILTERS) outputs.set(`filters/${f.id}.md`, page(f.title, f.intro, sorted(D.filter(f.pick))));
outputs.set('downloads/directories.csv', csv());
outputs.set('downloads/directories.json', JSON.stringify({ updated: data.updated, directories: D, avoid: data.avoid }) + '\n');
// Header rows: live places with a known link type, dofollow and fastest first; one per group first, then
// the next best. GitHub lists are left out because their owner/repo names do not fit on the tiles.
const candidates = D.filter((x) => x.result === 'live' && x.link !== 'unknown' && x.daysToLive !== null && x.category !== 'github-list')
  .sort((a, b) => linkRank(a) - linkRank(b) || a.daysToLive - b.daysToLive || a.name.localeCompare(b.name));
const top = [];
for (const d of candidates) if (!top.some((t) => t.category === d.category)) top.push(d);
for (const d of candidates) if (top.length < 5 && !top.includes(d)) top.push(d);
top.splice(5);
top.sort((a, b) => linkRank(a) - linkRank(b) || a.daysToLive - b.daysToLive);
outputs.set('assets/header-dark.svg', headerSvg({ theme: 'dark', rows: top, stats }));
outputs.set('assets/header-light.svg', headerSvg({ theme: 'light', rows: top, stats }));
outputs.set('assets/social-board.svg', headerSvg({ theme: 'dark', rows: top, stats, still: true }));

for (const [file, content] of outputs) {
  if (content.includes('\u2014')) {
    console.error(`${file} would contain an em dash; fix the template or data`);
    process.exit(1);
  }
}

let stale = [];
for (const [file, content] of outputs) {
  const p = join(root, file);
  const current = existsSync(p) ? readFileSync(p, 'utf8') : null;
  if (current === content) continue;
  if (check) stale.push(file);
  else {
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, content);
  }
}
if (check && stale.length) {
  console.error(`Out of date, run npm run build: ${stale.join(', ')}`);
  process.exit(1);
}
console.log(`${check ? 'Checked' : 'Built'} ${outputs.size} files from ${D.length} directories (${stats.live} live, ${stats.avoid} to avoid).`);
