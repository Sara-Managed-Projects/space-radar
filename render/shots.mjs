// render/shots.mjs -- pictures of the LIVE download site at 1440 x 900 and at 390 x 844 (a phone), on a runner.
//
//   node render/shots.mjs   (reads job.json "urls"; writes shots/<page>-<size>.png, -full.png and shots/report.json)
//
// The cookie notice is answered "Only essentials" before the first page (the `sr_consent` cookie, platform CONTRACT:
// v1.00.<seconds>), so the pictures show the page and nothing loads from Google. Every console error, page error and
// CSP report is written down; the job fails on a page error or a CSP violation. Run inside the Playwright image
// (.github/workflows/render.yml, mode "shots"), as the internal readme-shots.yml does.
import { chromium } from 'playwright';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const job = JSON.parse(readFileSync('job.json', 'utf8'));
const urls = job.urls || [];
mkdirSync('shots', { recursive: true });
const slug = (u) => new URL(u).pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '-') || 'home';
const sizes = [
  { tag: '1440', viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, isMobile: false, hasTouch: false },
  { tag: '390', viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true },
];
const report = [];
let bad = 0;
const browser = await chromium.launch();
for (const s of sizes) {
  const ctx = await browser.newContext({ viewport: s.viewport, deviceScaleFactor: s.deviceScaleFactor, isMobile: s.isMobile, hasTouch: s.hasTouch });
  await ctx.addCookies([{ name: 'sr_consent', value: `v1.00.${Math.floor(Date.now() / 1000)}`, domain: '.spaceradar.ai', path: '/', secure: true, sameSite: 'Lax' }]);
  for (const u of urls) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text().slice(0, 300)}`); });
    page.on('pageerror', (e) => { errors.push(`pageerror: ${String(e.message).slice(0, 300)}`); bad += 1; });
    await page.goto(u, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(4000);
    const facts = await page.evaluate(() => ({
      w: innerWidth, h: innerHeight, scrollW: document.documentElement.scrollWidth, title: document.title,
      primary: document.querySelectorAll('.ui-btn--primary').length,
      videos: [...document.querySelectorAll('video')].map((v) => ({ src: v.currentSrc ? v.currentSrc.split('/').slice(-2).join('/') : '', paused: v.paused, ready: v.readyState })),
      signIn: !!document.querySelector('[data-sr-account]:not([hidden])'),
    }));
    if (errors.some((e) => /Content Security Policy|Refused to/.test(e))) bad += 1;
    if (facts.scrollW > facts.w + 1) errors.push(`the page scrolls sideways: ${facts.scrollW} > ${facts.w}`);
    const name = `${slug(u)}-${s.tag}`;
    await page.screenshot({ path: `shots/${name}.png` });
    await page.screenshot({ path: `shots/${name}-full.png`, fullPage: true });
    report.push({ url: u, size: s.tag, ...facts, errors });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
writeFileSync('shots/report.json', JSON.stringify(report, null, 1));
for (const r of report) console.log(`${r.size} ${r.url}: primary ${r.primary}, videos ${r.videos.length}, ${r.errors.length} error(s)${r.errors.length ? '\n  ' + r.errors.join('\n  ') : ''}`);
process.exit(bad ? 1 : 0);
