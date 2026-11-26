// Builds a PDF summary of every class with Anna from private/classes.js (kept off GitHub).
//   node tools/class-summary.js   -> workbook/Slovak-Class-Summary.pdf
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const root = path.join(__dirname, '..');
const classes = require(path.join(root, 'private', 'classes.js'));
const esc = (x) => String(x).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const day = (iso) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const long = (iso) => day(iso).toLocaleDateString('en-CA', { weekday: 'long', month: 'long', day: 'numeric' });
const short = (iso) => day(iso).toLocaleDateString('en-CA', { month: 'short', day: 'numeric' });

const pairs = (list, one) => `<div class="pairs${one ? ' one' : ''}">${list.map(([sk, en]) => `<div class="pair"><b>${esc(sk)}</b><span>${esc(en)}</span></div>`).join('')}</div>`;
const grammar = (g) => g.map((x) => typeof x === 'string'
  ? `<div class="gnote">${esc(x)}</div>`
  : `<table class="gt"><caption>${esc(x.title)}</caption>${x.rows.map((r) => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`).join('');

let wordCount = 0, phraseCount = 0;
const body = classes.map((c, i) => {
  wordCount += (c.w || []).length; phraseCount += (c.p || []).length;
  const tables = (c.g || []).filter((x) => typeof x !== 'string');
  const notes = (c.g || []).filter((x) => typeof x === 'string');
  return `<article class="class">
    <header><span class="num">${i + 1}</span><div><div class="date">${esc(long(c.d))}</div><h2>${esc(c.t)}</h2></div></header>
    ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
    ${c.w && c.w.length ? `<h3>Words</h3>${pairs(c.w)}` : ''}
    ${c.p && c.p.length ? `<h3>Phrases</h3>${pairs(c.p, true)}` : ''}
    ${(c.g || []).length ? `<h3>Grammar</h3>${notes.length ? grammar(notes) : ''}${tables.length ? `<div class="gtables">${grammar(tables)}</div>` : ''}` : ''}
  </article>`;
}).join('');

const index = classes.map((c, i) => `<tr><td>${i + 1}</td><td>${esc(short(c.d))}</td><td>${esc(c.t)}</td></tr>`).join('');
const first = classes[0].d, last = classes[classes.length - 1].d;

const html = `<!doctype html><html lang="sk"><head><meta charset="utf-8"><title>Slovak Class Summary</title><style>
@page { size: Letter; margin: 0.6in 0.65in; }
* { box-sizing: border-box; }
body { margin: 0; font-family: "Segoe UI", Arial, sans-serif; color: #1d2433; font-size: 10pt; line-height: 1.35; }
.cover { break-after: page; }
.flag { height: 9px; width: 140px; background: linear-gradient(#fff 0 33%, #0b4ea2 33% 66%, #e0312b 66%); border: 1px solid #ddd; margin-bottom: 16px; }
h1 { font-size: 30pt; color: #0b4ea2; margin: 0; line-height: 1.05; }
.sub { color: #687085; font-size: 12pt; margin: 8px 0 18px; }
.stats { display: flex; gap: 12px; margin-bottom: 18px; }
.stat { border: 1.5px solid #e1ddd2; border-radius: 10px; padding: 8px 14px; background: #faf8f3; }
.stat b { display: block; font-size: 17pt; color: #0b4ea2; }
.index { width: 100%; border-collapse: collapse; font-size: 9.5pt; }
.index td { padding: 3px 6px; border-bottom: 1px solid #ece8de; }
.index td:first-child { color: #e0312b; font-weight: 700; width: 26px; }
.index td:nth-child(2) { color: #687085; width: 62px; }
.class { break-inside: avoid; border-top: 2.5px solid #e0312b; padding: 8px 0 12px; }
.class header { display: flex; gap: 10px; align-items: center; }
.num { flex: none; width: 28px; height: 28px; border-radius: 50%; background: #0b4ea2; color: #fff; display: grid; place-items: center; font-weight: 800; font-size: 11pt; }
.date { font-size: 8.5pt; text-transform: uppercase; letter-spacing: .06em; color: #e0312b; font-weight: 700; }
h2 { margin: 0; font-size: 14pt; color: #0b4ea2; }
h3 { font-size: 8.5pt; text-transform: uppercase; letter-spacing: .07em; color: #687085; margin: 8px 0 3px; }
.note { margin: 6px 0 0; font-style: italic; color: #4a5266; }
.pairs { display: grid; grid-template-columns: 1fr 1fr; column-gap: 22px; }
.pairs.one { grid-template-columns: 1fr; }
.pair { display: flex; justify-content: space-between; gap: 10px; padding: 2px 0; border-bottom: 1px dotted #d6d1c4; break-inside: avoid; }
.pair b { color: #1d2433; }
.pair span { color: #687085; text-align: right; }
.gnote { background: #faf8f3; border-left: 3px solid #0b4ea2; padding: 3px 8px; margin: 3px 0; }
.gtables { display: flex; flex-wrap: wrap; gap: 10px 14px; margin-top: 4px; }
.gt { border-collapse: collapse; font-size: 9pt; min-width: 165px; }
.gt caption { text-align: left; font-weight: 700; color: #0b4ea2; padding-bottom: 2px; }
.gt td { border: 1px solid #e1ddd2; padding: 2px 7px; }
.gt td:first-child { color: #687085; background: #faf8f3; }
.gt td:last-child { font-weight: 700; }
</style></head><body>
<section class="cover">
  <div class="flag"></div>
  <h1>Slovak classes<br>with Anna</h1>
  <div class="sub">Class-by-class summary · ${esc(short(first))} – ${esc(day(last).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' }))}</div>
  <div class="stats"><div class="stat"><b>${classes.length}</b>classes</div><div class="stat"><b>${wordCount}</b>words</div><div class="stat"><b>${phraseCount}</b>phrases</div></div>
  <table class="index">${index}</table>
</section>
${body}
</body></html>`;

const outDir = path.join(root, 'workbook');
fs.mkdirSync(outDir, { recursive: true });
const htmlPath = path.join(outDir, 'Slovak-Class-Summary.html');
const pdfPath = path.join(outDir, 'Slovak-Class-Summary.pdf');
fs.writeFileSync(htmlPath, html);
const browser = ['C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe', 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'].find((p) => fs.existsSync(p));
if (!browser) { console.log('Wrote', htmlPath); process.exit(0); }
execFileSync(browser, ['--headless=new', '--disable-gpu', '--no-pdf-header-footer', `--print-to-pdf=${pdfPath}`, 'file:///' + htmlPath.replace(/\\/g, '/')], { stdio: 'ignore', timeout: 120000 });
console.log(`Wrote ${pdfPath} — ${classes.length} classes`);
