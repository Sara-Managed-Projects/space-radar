// Look run (never merged, 11 Dec 2026): the Planets tab at 390 x 844 with the real undo toast up, on main and on the fix.
// node tools/look-toast/shoot.mjs <base> <tag>   (Playwright, in the ui job's container)
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
const [base, tag] = process.argv.slice(2);
mkdirSync('out', { recursive: true });
const browser = await chromium.launch();
const results = [];
for (const [w, h] of [[360, 780], [390, 844]]) {
  const page = await (await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage();
  await page.goto(`${base}/?sr-noplatform`, { waitUntil: 'load' });
  await page.waitForFunction(() => window.spaceRadar && window.spaceRadar.explore && window.spaceRadar.rail, null, { timeout: 150000 });
  await page.evaluate(() => new Promise((r) => { if (window.__srLayersReady) r(); window.addEventListener('sr:layers-ready', r, { once: true }); setTimeout(r, 90000); }));
  await page.waitForTimeout(1500);
  await page.evaluate(async () => { const s = window.spaceRadar.shell.sheet && window.spaceRadar.shell.sheet(); if (s) s.set('half'); await new Promise((r) => setTimeout(r, 500)); document.getElementById('sr-tab-planets').click(); });
  const chipUp = await page.waitForFunction(() => { const c = document.querySelector('.sr-helio-chip'); return c && !c.hidden && c.getBoundingClientRect().height > 0; }, null, { timeout: 30000 }).then(() => true, () => false);
  await page.waitForTimeout(2500);
  const R = () => page.evaluate(() => { const box = (e) => { if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }; const c = document.querySelector('.sr-helio-chip'); const t = document.querySelector('.sr-toast:not([hidden])'); let hit = null; if (c) { const r = c.getBoundingClientRect(); const e = document.elementFromPoint(r.left + r.width / 2, r.bottom - 2); hit = e ? (e === c || c.contains(e) ? 'the chip' : e.className || e.tagName) : null; } const k = document.querySelector('.sr-keyhint:not([hidden])'); return { card: box(k), chip: box(c), chipVisible: !!c && getComputedStyle(c).visibility === 'visible', chipInert: !!c && c.inert, toast: box(t), toastText: t ? t.textContent : null, atChipFoot: hit }; });
  const before = await R();
  await page.screenshot({ path: `out/${tag}-${w}-chip.png` });
  await page.evaluate(() => { const t = document.querySelector('.sr-toast'); if (t) t.hidden = true; if (window.spaceRadar.keyhint) window.spaceRadar.keyhint.show(); });
  await page.waitForTimeout(2500);
  const up = await R();
  await page.screenshot({ path: `out/${tag}-${w}-card.png` });
  await page.evaluate(() => window.spaceRadar.keyhint && window.spaceRadar.keyhint.hide());
  await page.waitForTimeout(1500);
  const gone = await R();
  await page.screenshot({ path: `out/${tag}-${w}-after.png` });
  results.push({ tag, w, chipUp, before, up, gone });
  console.log(JSON.stringify(results.at(-1)));
}
writeFileSync(`out/${tag}.json`, JSON.stringify(results, null, 1));
await browser.close();
