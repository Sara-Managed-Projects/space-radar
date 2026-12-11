// Look run (never merged, 11 Dec 2026): hero candidates for the journal's Geminids post, from our own map.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
const base = process.argv[2];
mkdirSync('out', { recursive: true });
// Berlin 02:00 CET on 14 Dec (01:00 UT): the radiant near culmination, the Moon set. Denver 01:00 MST (08:00 UT) inside IMO's
// peak window. Tokyo 23:00 JST (14:00 UT): the computed maximum itself.
const V = [
  ['berlin', '#m=now&p=52.5,13.4&t=2026-12-14T01:00:00Z'],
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
    // the Meteors layer: More sky settings, then the Meteors option (its streaks are a modelled rate, illustrative)
    const more = page.getByText(/More sky settings/i).first();
    let meteors = false;
    if (await more.count()) {
      await more.click({ timeout: 8000 }).catch(() => {});
      await page.waitForTimeout(1200);
      const m = page.getByText(/^\s*Meteors\s*$/).first();
      if (await m.count()) { await m.click({ timeout: 8000 }).catch(() => {}); meteors = true; }
      await page.waitForTimeout(800);
      await page.keyboard.press('Escape');
    }
    // Shift+H: the panels away, the labels and the time kept
    await page.mouse.move(800, 300);
    await page.keyboard.press('Shift+H');
    await page.waitForTimeout(6000);
    const info = await page.evaluate(() => ({ hash: location.hash, card: '' }));
    for (let k = 0; k < 5; k++) { await page.screenshot({ path: `out/${name}-labels-${k}.png` }); await page.waitForTimeout(2500); }
    info.meteors = meteors;
    notes.push({ name, found, ...info });
    console.log(name, found, info.hash);
    await page.context().close();
  } catch (e) { console.log(name, 'failed', e.message.split('\n')[0]); notes.push({ name, failed: e.message.split('\n')[0] }); }
}
writeFileSync('out/notes.json', JSON.stringify(notes, null, 1));
await browser.close();
