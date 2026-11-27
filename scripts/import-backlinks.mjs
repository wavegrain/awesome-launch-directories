// Report what changed in the backlinks records since the list was last curated.
// Reads listings/RESULTS.md, SIGNUP-METHODS.md and DR.md from the seo repo's origin/main (run `git -C <seo> fetch` first;
// the records moved there from the backlinks repo on 2026-11-27)
// and prints places missing from data/directories.json and entries whose result, DR or check date moved.
// It writes nothing: curate the changes by hand, then run `npm run build`.
// Usage: node scripts/import-backlinks.mjs [path to seo checkout]
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const BL = process.argv[2] ?? new URL('../../seo', import.meta.url).pathname;
const show = (file) => execFileSync('git', ['-C', BL, 'show', `origin/main:listings/${file}`], { encoding: 'utf8', maxBuffer: 1e8 });

// Every Markdown table row as an object keyed by its header, with the section it sits in.
function tables(md) {
  const rows = []; let section = ''; let head = null;
  for (const line of md.split('\n')) {
    if (/^#{2,3} /.test(line)) { section = line.replace(/^#+ /, ''); head = null; continue; }
    if (!line.startsWith('|')) { head = null; continue; }
    const cells = line.slice(1, -1).split(/(?<!\\)\|/).map((s) => s.trim());
    if (!head) { head = cells; continue; }
    if (cells[0].startsWith('---')) continue;
    rows.push(Object.fromEntries([['section', section], ...head.map((h, i) => [h, cells[i] ?? ''])]));
  }
  return rows;
}

const data = JSON.parse(readFileSync(new URL('../data/directories.json', import.meta.url), 'utf8'));
const results = tables(show('RESULTS.md')).filter((r) => r.Place && r.Project);
const domains = new Map(tables(show('SIGNUP-METHODS.md')).filter((r) => r.Domain !== undefined).map((r) => [r.Place, r.Domain]));
const drs = new Map(tables(show('DR.md')).filter((r) => r.Domain !== undefined).map((r) => [r.Place, r.DR]));

const norm = (u) => u.toLowerCase().replace(/^https?:\/\//, '').replace(/^www\./, '').replace(/\/+$/, '');
const host = (u) => norm(u).split('/')[0];
const entries = [...data.directories, ...data.avoid];
const find = (place) => {
  const dom = domains.get(place) ? norm(domains.get(place)) : '';
  return entries.find((e) => e.name.toLowerCase() === place.toLowerCase()) ??
    (dom && entries.find((e) => norm(e.url) === dom)) ??
    (dom && !dom.startsWith('github.com') && entries.find((e) => !host(e.url).startsWith('github.com') && host(e.url) === host(dom)));
};
const resultOf = (s) => (/^live/.test(s) ? 'live' : /^(submitted|waiting|scheduled|in review|unclear)/.test(s) ? 'pending' : 'not listed');

const missing = []; const changed = [];
for (const r of results) {
  const e = find(r.Place);
  if (!e) { missing.push(`${r.section} | ${r.Place} | ${domains.get(r.Place) ?? '-'} | DR ${drs.get(r.Place) ?? '-'} | ${r.Result} | ${r['Last update']}`); continue; }
  if (e.reason) continue; // already in "avoid"
  const diff = [];
  if (resultOf(r.Result) !== e.result) diff.push(`result ${e.result} -> ${r.Result}`);
  const dr = drs.get(r.Place);
  if (/^\d+$/.test(dr ?? '') && +dr !== e.dr) diff.push(`DR ${e.dr ?? '-'} -> ${dr}`);
  if (r['Last update'] > e.lastChecked) diff.push(`checked ${e.lastChecked} -> ${r['Last update']}`);
  if (diff.length) changed.push(`${e.name} | ${diff.join('; ')} | wait: ${r['Wait until live']} | ${r['Last note']}`);
}
console.log(`${results.length} places in the listings records, ${data.directories.length} in the list, ${data.avoid.length} to avoid.\n`);
console.log(`## Not in the list (${missing.length})\n${missing.join('\n')}\n`);
console.log(`## Changed since the last check (${changed.length})\n${changed.join('\n')}`);
