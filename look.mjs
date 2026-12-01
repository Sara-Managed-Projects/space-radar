import { chromium } from 'playwright';
import { appendFileSync } from 'node:fs';
const log = (s) => { console.log(s); appendFileSync('out/log.txt', s + '\n'); };
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
for (const [w, h] of [[1440, 900], [390, 844], [320, 640]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1, timezoneId: 'Europe/Madrid' });
  p.on('console', (m) => ['error', 'warning'].includes(m.type()) && log(`${w} ${m.type()} ${m.text()}`)); p.on('pageerror', (e) => log(`${w} pageerror ${e.message}`));
  await p.goto('http://127.0.0.1:8177/long-light/', { waitUntil: 'load' }); await p.waitForFunction(() => window.srLongLight && window.srLongLight.ready(), null, { timeout: 60000 }).catch(() => log(w + ' not ready'));
  log(`${w} width ${await p.evaluate(() => document.documentElement.scrollWidth)}`);
  const shot = async (n) => { await p.waitForTimeout(1200); log(`${w} ${n} scene ${await p.evaluate(() => window.srLongLight.at().toFixed(2))}`); const g = await p.evaluate(() => [document.querySelector('.ll-top').getBoundingClientRect().top, document.getElementById('sky').getBoundingClientRect().top, visualViewport.offsetTop, getComputedStyle(document.body).transform]); if (g[0] || g[1] || g[2] || g[3] !== 'none') log(`${w} ${n} SHIFTED ${g}`); await p.waitForTimeout(1500); await p.screenshot({ path: `out/${w}-${n}.png`, timeout: 120000 }); };
  await shot('00-open'); { const o = await p.evaluate(() => { const r = document.getElementById('sound').getBoundingClientRect(); return [r.right, r.height, innerWidth]; }); log(`${w} sound button right ${o[0]} of ${o[2]}, ${o[1]} tall`); }
  for (let s = 0; s <= 8; s++) { await p.evaluate((x) => window.srLongLight.go(x), s); if (s === 8) await p.waitForFunction(() => window.srLongLight.sky(), null, { timeout: 60000 }).catch(() => log(w + ' no sky')); await shot(`${s + 1}0`); if (w !== 320 && s < 8) { await p.evaluate((x) => window.srLongLight.go(x + 0.5), s); await shot(`${s + 1}5`); } }
  if (w === 390) { await p.evaluate(() => document.querySelectorAll('.ll-know')[3].scrollIntoView()); await shot('95-know'); }
  if (w === 1440) for (let i = 0; i < 4; i++) { await p.evaluate(() => window.srLongLight.go(6)); await shot('zz-again' + i); await p.evaluate(() => window.srLongLight.go(2)); await p.waitForTimeout(300); }
  await p.close();
}
const r = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); await r.goto('http://127.0.0.1:8177/long-light/'); await r.waitForTimeout(3000); await r.evaluate(() => window.srLongLight.go(2.6)); await r.waitForTimeout(1500); log('reduced motion at 2.6 draws ' + await r.evaluate(() => window.srLongLight.at()));
await b.close();
