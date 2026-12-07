// Checks bestpick.json the way Omega Console reads it (src/bestpick.js cleanList): a shop or pick the Console would drop is listed here.
// node check.mjs [file]   — exit 1 when the file cannot be read or something would be dropped.
import fs from 'fs';

const file = process.argv[2] ?? 'bestpick.json';
const problems = [];
let data;
try { data = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (error) { console.error(`✗ ${file}: not valid JSON — ${error.message}`); process.exit(1); }
if (fs.statSync(file).size > 65536) problems.push('the file is over 64 KB (the Console stops reading at 64 KB)');
if (!data || typeof data !== 'object' || Array.isArray(data)) { console.error('✗ the file must be one JSON object'); process.exit(1); }
if (!/^\d{4}-\d{2}-\d{2}$/u.test(String(data.updated ?? ''))) problems.push('"updated" should be a date like 2026-12-06');
if (data.rev !== undefined && !(Number.isInteger(data.rev) && data.rev >= 0)) problems.push('"rev" should be a whole number (0, 1, 2 … — add 1 for a second edit on the same day)');
const TAG = /^\s*\[[^\][]{1,24}\]\s*$/u;
const pick = (p, where) => {
    if (!p || typeof p !== 'object') return problems.push(`${where}: a pick must be an object`);
    if (!String(p.id ?? '').trim()) problems.push(`${where}: "id" is missing (the model id as members see it, e.g. [ONE][as逆]gemini-4-hydrogen-high — a price at the end does not matter)`);
    // since r4 the row shows the member's own model id; "name" is only read by Consoles before r4 (2.0.191 · 1.0.108 · 1.0.86) — keep it = the id
    if (!String(p.name ?? '').trim()) problems.push(`${where}: "name" is missing (Consoles before r4 skip the pick without it — put the model id there)`);
    if (String(p.name ?? '').length > 60) problems.push(`${where}: "name" is longer than 60 characters (the Console cuts it)`);
    for (const k of ['th', 'en']) if (String(p.why?.[k] ?? '').length > 160) problems.push(`${where}: why.${k} is longer than 160 characters (the Console cuts it)`);
    if (Array.isArray(p.tags) && p.tags.length > 3) problems.push(`${where}: more than 3 tags (the Console shows 3)`);
};
const shops = Array.isArray(data.shops) ? data.shops : [];
if (!Array.isArray(data.shops)) problems.push('"shops" must be a list');
if (shops.length > 60) problems.push('more than 60 shops (the Console reads 60)');
shops.forEach((s, i) => {
    const where = `shop ${i + 1} (${s?.name ?? s?.id ?? '?'})`;
    if (!/^[a-z0-9-]{1,32}$/u.test(String(s?.id ?? '').toLowerCase())) problems.push(`${where}: "id" must be short letters / digits / - (e.g. fah)`);
    if (!String(s?.name ?? '').trim()) problems.push(`${where}: "name" is missing`);
    const tags = Array.isArray(s?.tags) ? s.tags : [], hosts = Array.isArray(s?.hosts) ? s.hosts : [], endpoints = Array.isArray(s?.endpoints) ? s.endpoints : [];
    for (const tag of tags) if (!TAG.test(String(tag))) problems.push(`${where}: tag ${JSON.stringify(tag)} must look like [FAH] (the bracket tag in front of the shop's model ids)`);
    for (const e of endpoints) { try { new URL(/^[a-z][a-z0-9+.-]*:\/\//iu.test(String(e)) ? String(e) : `https://${e}`); } catch { problems.push(`${where}: endpoint ${JSON.stringify(e)} is not an address (like https://dahlia.popkoproxyhub.com/v1)`); } }
    if (!tags.length && !hosts.length && !endpoints.length) problems.push(`${where}: needs "endpoints" (like ["https://dahlia.popkoproxyhub.com/v1"]), "tags" (like ["[FAH]"]) or "hosts" — the Console finds the shop by them`);
    if (endpoints.length && !hosts.length && !tags.length) problems.push(`${where}: add "hosts" too (the host of each endpoint) — Consoles before r4 find the shop only by tags / hosts`);
    const picks = Array.isArray(s?.picks) ? s.picks : [];
    if (!picks.length) problems.push(`${where}: no "picks"`);
    if (picks.length > 5) problems.push(`${where}: more than 5 picks (the Console shows the first 3 the member's list has)`);
    picks.forEach((p, k) => pick(p, `${where} · pick ${k + 1}`));
});
(Array.isArray(data.generic) ? data.generic : []).forEach((p, k) => pick(p, `generic pick ${k + 1}`));
if (problems.length) { for (const p of problems) console.error(`✗ ${p}`); process.exit(1); }
console.log(`✓ ${file}: ${shops.length} shop(s), ${shops.reduce((n, s) => n + (s.picks?.length ?? 0), 0)} pick(s) — the Console will read all of it`);
