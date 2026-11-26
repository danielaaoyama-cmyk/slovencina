// Builds printable fridge flashcards: one sheet = one 3-day set of 10 small cards.
//   node tools/flashcards.js                       -> workbook/Slovak-Flashcards.pdf (sets start today)
//   node tools/flashcards.js --start 2026-12-01    -> date the sets from another day
//   node tools/flashcards.js --unit 8              -> only one unit
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const arg = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : null; };
const DAYS_PER_SET = 3, PER_SHEET = 10;

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of fs.readdirSync(path.join(root, 'data', 'units')).filter((f) => f.endsWith('.js')).sort()) {
  vm.runInContext(fs.readFileSync(path.join(root, 'data', 'units', f), 'utf8'), sandbox);
}
let units = sandbox.window.SK_UNITS.slice().sort((a, b) => a.id.localeCompare(b.id, 'en', { numeric: true }));
units.forEach((u, i) => { u.num = i + 1; });
if (arg('--unit')) units = units.filter((u) => u.num === Number(arg('--unit')));

const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const alts = (x) => String(x).split(' | ').map((y) => y.trim());

// ---- cards: words/phrases in unit order, plus each unit's grammar tables after its words ----
const cards = [];
for (const u of units) {
  const tag = `${u.num} · ${u.title}`;
  for (const it of u.items || []) {
    const o = Array.isArray(it) ? { sk: it[0], en: it[1], note: it[2] } : it;
    const a = alts(o.sk);
    cards.push({ kind: 'word', tag, sk: a[0], also: a.slice(1), en: o.en, note: o.note });
  }
  for (const t of u.grammar || []) {
    if (t.drill === false) continue;
    cards.push({ kind: 'table', tag, title: t.title, rows: t.rows.slice(0, 8) });
  }
}

const skSize = (s) => (s.length <= 10 ? 26 : s.length <= 18 ? 21 : s.length <= 30 ? 17 : s.length <= 45 ? 14 : 12);
function cardHtml(c) {
  if (!c) return '<div class="card empty"></div>';
  if (c.kind === 'table') {
    const two = c.rows.length > 6;
    return `<div class="card"><div class="tag">${esc(c.tag)}</div><div class="ttitle">${esc(c.title)}</div>
      <div class="trows ${two ? 'two' : ''}">${c.rows.map((r) => `<div class="tr"><span>${esc(r[0])}</span><b>${esc(alts(r[1])[0])}</b></div>`).join('')}</div></div>`;
  }
  return `<div class="card"><div class="tag">${esc(c.tag)}</div>
    <div class="sk" style="font-size:${skSize(c.sk)}pt">${esc(c.sk)}</div>
    <div class="en">${esc(c.en)}</div>
    ${c.also.length ? `<div class="also">also: ${esc(c.also.join(', '))}</div>` : ''}
    ${c.note ? `<div class="also">💡 ${esc(c.note)}</div>` : ''}</div>`;
}

const startArg = arg('--start');
const start = startArg ? new Date(startArg + 'T00:00:00') : new Date();
start.setHours(0, 0, 0, 0);
const fmt = (d) => d.toLocaleDateString('en-CA', { weekday: 'short', month: 'short', day: 'numeric' });

let sheets = '';
const total = Math.ceil(cards.length / PER_SHEET);
for (let i = 0; i < total; i++) {
  const set = cards.slice(i * PER_SHEET, (i + 1) * PER_SHEET);
  while (set.length < PER_SHEET) set.push(null);
  const from = new Date(start); from.setDate(start.getDate() + i * DAYS_PER_SET);
  const to = new Date(from); to.setDate(from.getDate() + DAYS_PER_SET - 1);
  const topics = [...new Set(set.filter(Boolean).map((c) => c.tag))].join('  ·  ');
  sheets += `<section class="sheet"><div class="head"><b>Set ${i + 1} of ${total}</b><span>On the fridge: ${fmt(from)} – ${fmt(to)}</span></div>
    <div class="topics">${esc(topics)}</div>
    <div class="grid">${set.map(cardHtml).join('')}</div>
    <div class="foot">✂ Cut along the dashed lines. Say each card out loud every time you open the fridge!</div></section>`;
}

const html = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>Slovak Flashcards</title><style>
@page { size: Letter; margin: 0.45in 0.5in; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; color: #1d2433; }
.sheet { break-after: page; }
.sheet:last-child { break-after: auto; }
.head { display: flex; justify-content: space-between; align-items: baseline; font-size: 11pt; color: #0b4ea2; }
.topics { font-size: 8.5pt; color: #687085; margin: 2px 0 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.grid { display: grid; grid-template-columns: 3.5in 3.5in; grid-auto-rows: 1.8in; justify-content: center; }
.card { border: 1.2px dashed #9aa3b5; margin: -0.6px; padding: 0.12in 0.16in; display: flex; flex-direction: column; justify-content: center; align-items: center; text-align: center; position: relative; overflow: hidden; }
.card.empty { border-color: #e1ddd2; }
.tag { position: absolute; top: 6px; left: 9px; font-size: 6.5pt; color: #e0312b; text-transform: uppercase; letter-spacing: .05em; font-weight: 700; }
.sk { font-weight: 800; color: #0b4ea2; line-height: 1.15; }
.en { font-size: 10.5pt; color: #4a5266; margin-top: 6px; }
.also { font-size: 7.5pt; color: #687085; margin-top: 3px; }
.ttitle { font-weight: 800; color: #0b4ea2; font-size: 10.5pt; margin: 14px 0 3px; }
.trows { font-size: 10.5pt; width: 78%; }
.trows.two { display: grid; grid-template-columns: 1fr 1fr; column-gap: 12px; font-size: 8.5pt; width: 100%; }
.tr { display: flex; justify-content: space-between; gap: 6px; border-bottom: 1px dotted #d6d1c4; padding: 1px 0; }
.tr span { color: #687085; text-align: left; }
.foot { text-align: center; font-size: 8pt; color: #9aa3b5; margin-top: 6px; }
</style></head><body>${sheets}</body></html>`;

const outDir = path.join(root, 'workbook');
fs.mkdirSync(outDir, { recursive: true });
const name = arg('--unit') ? `Slovak-Flashcards-unit${arg('--unit')}` : 'Slovak-Flashcards';
const htmlPath = path.join(outDir, name + '.html');
const pdfPath = path.join(outDir, name + '.pdf');
fs.writeFileSync(htmlPath, html);
const browser = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find((p) => fs.existsSync(p));
if (!browser) { console.log('Wrote', htmlPath, '— open it and print to PDF.'); process.exit(0); }
execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, 'file:///' + htmlPath.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 120000 });
console.log(`Wrote ${pdfPath} — ${cards.length} cards in ${total} sets`);
