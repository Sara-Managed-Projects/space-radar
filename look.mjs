import { chromium } from 'playwright';
import { appendFileSync } from 'node:fs';
const log = (s) => { console.log(s); appendFileSync('out/log.txt', s + '\n'); }, b = await chromium.launch(), P = ['weight-on-other-worlds', 'age-on-other-planets', 'how-far-are-the-planets'];
for (const [k, w, h, pre, phone] of [['1440', 1440, 900, '', 0], ['390', 390, 844, '', 1], ['320', 320, 640, '', 1], ['he', 390, 844, 'he/', 1]]) for (const p of P) {
  const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: !!phone, hasTouch: !!phone }), g = await c.newPage(); g.on('pageerror', (e) => log(`${k} ${p} pageerror ${e.message}`));
  const r = await g.goto(`http://127.0.0.1:8177/${pre}${p}/index.html`); await g.waitForTimeout(1500);
  if (p[0] === 'w') await g.fill('#tool-weight', '80'); if (p[0] === 'a') await g.fill('#tool-birth', '1990-06-15'); await g.waitForTimeout(300);
  log(`${k} ${p} ${r.status()} screen ${w} layout ${await g.evaluate(() => innerWidth)} past the edge: ${await g.evaluate((W) => [...document.querySelectorAll('main *')].filter((e) => !e.closest('.tbl__s table') && (e.getBoundingClientRect().right > W + 1 || e.getBoundingClientRect().left < -1)).map((e) => e.tagName + '.' + e.className).slice(0, 6).join(' ') || 'none', w)} table ${await g.evaluate(() => { const b = document.querySelector('.tbl__s'); return b.scrollWidth + '/' + b.clientWidth; })} | ${await g.evaluate(() => [...document.querySelectorAll('#tool-table tbody tr')].slice(0, 5).map((t) => [...t.cells].map((c) => c.textContent).join(' ; ')).join(' | '))}`);
  if (p[0] === 'w') { await g.fill('#tool-weight', '-3'); log(`${k} bad weight told: ${await g.isVisible('#tool-bad')}`); await g.fill('#tool-weight', '80'); }
  await g.screenshot({ path: `out/shot-${k}-${p}.png`, fullPage: true }); await c.close();
}
await b.close();
