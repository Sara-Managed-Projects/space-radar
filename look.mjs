import { chromium } from 'playwright';
import { appendFileSync, readFileSync } from 'node:fs';
const log = (s) => { console.log(s); appendFileSync('out/log.txt', s + '\n'); }, b = await chromium.launch(), P = ['families', 'curious', 'worksheets'], B = 'http://127.0.0.1:8177/';
let bad = 0; const want = (ok, s) => { log(`${ok ? 'GREEN' : 'RED'} look ${s}`); if (!ok) bad++; };
for (const [k, w, h, pre] of [['1440', 1440, 900, ''], ['390', 390, 844, ''], ['320', 320, 640, ''], ['he', 390, 844, 'he/']]) for (const p of P) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 800, hasTouch: w < 800 }), g = await c.newPage(), hosts = new Set();
  g.on('pageerror', (e) => { log(`${k} ${p} pageerror ${e.message}`); }); g.on('request', (r) => hosts.add(new URL(r.url()).host));
  const r = await g.goto(`${B}${pre}${p}/index.html`); await g.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((q) => setTimeout(q, 80)); } scrollTo(0, 0); }); await g.waitForTimeout(800);
  const d = await g.evaluate((W) => { const lines = (e) => { const r = document.createRange(); r.selectNodeContents(e); return new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size; }, cs = getComputedStyle(document.querySelector('h1'));
    return { over: [...document.querySelectorAll('main *')].filter((e) => { const q = e.getBoundingClientRect(); return !e.closest('svg') && q.width && (q.right > W + 1 || q.left < -1); }).map((e) => e.tagName + '.' + e.className).slice(0, 6), h1: parseFloat(cs.lineHeight) / parseFloat(cs.fontSize), imgs: [...document.querySelectorAll('main .cards--pic img')].map((i) => i.naturalWidth), cards: document.querySelectorAll('.cards--pic>li').length, eyebrow: lines(document.querySelector('main .eyebrow')), names: [...document.querySelectorAll('.sheet__name span')].filter((e) => e.textContent.trim()).map(lines), ember: document.querySelectorAll('main .btn--map').length,
      small: [...document.querySelectorAll('main .ph a, main .sheet__go a, main .cards--pic>li')].map((e) => e.getBoundingClientRect()).filter((q) => q.height < 43.5).length, heads: [...document.querySelectorAll('main h1, main h2, main h3')].filter((e) => e.scrollWidth > e.clientWidth + 1).length, svgs: document.querySelectorAll('.sheet__fig').length }; }, w);
  log(`${k} ${p} ${r.status()} ${JSON.stringify(d)} hosts ${[...hosts].join(' ')}`);
  want(r.status() === 200 && !d.over.length && Math.abs(d.h1 - 1.1) < 0.02 && d.ember === 1 && !d.small && !d.heads && d.eyebrow === 1 && d.names.every((n) => n === 1), `${k} ${p} layout`);
  want(p === 'worksheets' ? d.svgs === 5 : d.cards === 5 && d.imgs.length === 5 && d.imgs.every((n) => n === 640), `${k} ${p} pictures`);
  await g.screenshot({ path: `out/shot-${k}-${p}.png`, fullPage: true }); await c.close();
}
const count = (f) => (readFileSync(f).toString('latin1').match(/\/Type\s*\/Page\b(?!s)/g) || []).length;
for (const fmt of ['A4', 'Letter']) for (const pre of ['', 'he/']) {
  const g = await (await b.newContext()).newPage(); await g.goto(`${B}${pre}worksheets/index.html`); await g.waitForTimeout(500);
  const ids = await g.evaluate(() => [...document.querySelectorAll('.sheet')].map((e) => e.id)), n = pre ? 'he' : 'en';
  await g.pdf({ path: `out/pdf-all-${n}-${fmt}.pdf`, format: fmt }); want(count(`out/pdf-all-${n}-${fmt}.pdf`) === 5, `all ${n} ${fmt}: ${count(`out/pdf-all-${n}-${fmt}.pdf`)} pages`);
  await g.emulateMedia({ media: 'print' }); await g.setViewportSize({ width: fmt === 'A4' ? 748 : 768, height: 1000 }); await g.waitForTimeout(300);
  for (const id of ids) { const mm = await g.evaluate((i) => document.getElementById(i).getBoundingClientRect().height * 25.4 / 96, id), room = (fmt === 'A4' ? 297 : 279.4) - 24 - 8; want(mm <= room, `${n} ${fmt} ${id} height ${mm.toFixed(1)} mm of ${room.toFixed(1)}`); }
  await g.emulateMedia({ media: 'screen' }); await g.setViewportSize({ width: 1280, height: 720 });
  if (!pre) for (const id of ids) { await g.evaluate((i) => document.querySelectorAll('.sheet').forEach((e) => { e.style.display = e.id === i ? '' : 'none'; e.style.breakAfter = 'auto'; }), id); const f = `out/pdf-${id}-${fmt}.pdf`; await g.pdf({ path: f, format: fmt }); want(count(f) === 1, `${id} ${fmt}: ${count(f)} page`); }
}
await b.close(); process.exit(bad ? 1 : 0);
