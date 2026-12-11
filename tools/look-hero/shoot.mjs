// Look run (never merged, 11 Dec 2026): hero candidates for the journal's Geminids post, from our own map.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
const base = process.argv[2];
mkdirSync('out', { recursive: true });
// Berlin 02:00 CET on 14 Dec (01:00 UT): the radiant near culmination, the Moon set. Denver 01:00 MST (08:00 UT) inside IMO's
// peak window. Tokyo 23:00 JST (14:00 UT): the computed maximum itself.
const V = [
  ['berlin', '#m=now&p=52.5,13.4&t=2026-12-14T01:00:00Z'],
  ['denver', '#m=now&p=39.7,-105.0&t=2026-12-14T08:00:00Z'],
  ['tokyo', '#m=now&p=35.7,139.7&t=2026-12-14T14:00:00Z'],
];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const notes = [];
for (const [name, hash] of V) {
  try {
    const page = await (await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })).newPage();
    await page.goto(`${base}/?sr-noplatform${hash}`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => window.spaceRadar && window.spaceRadar.explore, null, { timeout: 150000 }).catch(() => {});
    await page.waitForTimeout(12000);
    // Tonight's best: the Geminids row turns the sky to face the radiant
    const row = page.locator('button, a, [role=button], li').filter({ hasText: /^\s*Geminids/ }).first();
    const found = await row.count();
    if (found) { await row.click({ timeout: 10000 }).catch(() => {}); await page.waitForTimeout(7000); }
    const info = await page.evaluate(() => ({ hash: location.hash, card: ((document.querySelector('.sr-card') || {}).innerText || '').slice(0, 300) }));
    await page.screenshot({ path: `out/${name}.png` });
    await page.evaluate(() => { const c = window.spaceRadar.cleanView; if (c && c.set) c.set(true); });
    await page.waitForTimeout(2500);
    await page.screenshot({ path: `out/${name}-clean.png` });
    notes.push({ name, found, ...info });
    console.log(name, found, info.hash);
    await page.context().close();
  } catch (e) { console.log(name, 'failed', e.message.split('\n')[0]); notes.push({ name, failed: e.message.split('\n')[0] }); }
}
writeFileSync('out/notes.json', JSON.stringify(notes, null, 1));
await browser.close();
