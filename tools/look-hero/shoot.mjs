// Look run (never merged, 11 Dec 2026): hero candidates for the journal's Geminids post, from our own map.
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync } from 'node:fs';
const base = process.argv[2];
mkdirSync('out', { recursive: true });
// Berlin 02:00 CET on 14 Dec (01:00 UT): the radiant near culmination, the Moon set. Denver 01:00 MST (08:00 UT) inside IMO's
// peak window. Tokyo 23:00 JST (14:00 UT): the computed maximum itself.
const V = [
  ['berlin', '#m=now&p=52.5,13.4&t=2026-12-14T01:00:00Z'],
];
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const notes = [];
for (const [name, hash] of V) {
  try {
    const page = await (await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1 })).newPage();
    await page.goto(`${base}/?sr-noplatform${hash}`, { waitUntil: 'load', timeout: 120000 });
    await page.waitForFunction(() => window.spaceRadar && window.spaceRadar.explore, null, { timeout: 150000 }).catch(() => {});
    await page.waitForTimeout(12000);
    // Tonight's best: the Geminids row turns the sky to face the radiant. Tried until the radiant's label is on screen (one run
    // clicked before the place and time were applied, and the sky stayed on the southern horizon).
    const facing = () => page.evaluate(() => [...document.querySelectorAll('#labels *')].some((e) => /^\s*Geminids radiant\s*$/.test(e.textContent || '') && (() => { const r = e.getBoundingClientRect(); return r.width > 0 && r.left > 200 && r.right < innerWidth - 200 && r.top > 100 && r.bottom < innerHeight - 200; })()));
    let found = 0;
    for (let k = 0; k < 4 && !(await facing()); k++) {
      await page.waitForTimeout(4000);
      const row = page.locator('button, a, [role=button], li').filter({ hasText: /^\s*Geminids/ }).first();
      found = await row.count();
      if (found) { await row.click({ timeout: 10000 }).catch(() => {}); await page.waitForTimeout(6000); }
    }
    const faced = await facing();
    console.log(name, 'facing the radiant:', faced);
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
    await page.waitForTimeout(4000);
    // a clean frame for the journal: the time bar, the live line and the share and eye buttons hidden; the sky's own labels
    // (#labels) and the field note kept
    await page.addStyleTag({ content: '#sr-time, .sr-time, .sr-liveline, .sr-rail__btn--share, .sr-keyhint, .sr-toast, body > button, .sr-over-clean:not(#labels):not(#labels *) { display: none !important; }' });
    await page.waitForTimeout(2000);
    const left = await page.evaluate(() => [...document.querySelectorAll('body *')].filter((e) => { if (e.closest('#labels')) return false; const s = getComputedStyle(e); if (s.visibility !== 'visible' || s.display === 'none' || +s.opacity === 0) return false; if (!['fixed', 'absolute'].includes(s.position)) return false; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && r.width < 1500 && (e.innerText || e.getAttribute('aria-label') || '').trim(); }).map((e) => `${e.tagName}.${[...e.classList].slice(0, 3).join('.')} "${(e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 30)}"`).slice(0, 25));
    console.log('still visible:', JSON.stringify(left));
    const info = await page.evaluate(() => ({ hash: location.hash, card: '' }));
    for (let k = 0; k < 5; k++) { await page.screenshot({ path: `out/${name}-labels-${k}.png` }); await page.waitForTimeout(2500); }
    info.meteors = meteors;
    notes.push({ name, found, faced, ...info });
    console.log(name, found, info.hash);
    await page.context().close();
  } catch (e) { console.log(name, 'failed', e.message.split('\n')[0]); notes.push({ name, failed: e.message.split('\n')[0] }); }
}
writeFileSync('out/notes.json', JSON.stringify(notes, null, 1));
await browser.close();
