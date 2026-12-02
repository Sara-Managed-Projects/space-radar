// A link to a record in a layer that loads after the first visit opens it, in a fresh page, and arrives as "Fly to it" does.
//
//   node scripts/check-at-links.mjs --base=http://127.0.0.1:8177
//   node scripts/check-at-links.mjs --base=http://127.0.0.1:8177 --chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
//   node scripts/check-at-links.mjs --help
//
// CI runs it in the `ui` job of .github/workflows/screens.yml (Playwright's Chromium, software GL).
//
// WHY. Seen on the live site on 2 Dec 2026 (build 1ddaf93): a fresh `/#at=dso-m82` showed the Earth and no card, on the
// very link the map writes when M82 is opened by search; `/#at=exotic-cl-el-gordo` opened its card with the camera far
// off, a dot on black, where "Fly to it" shows the cluster. The deep sky, the stars and the extra catalogues load after
// the first visit (main.js LATER_LAYERS, MORE_CATALOGUES), so a link to one of their records is a race no unit test
// runs. So, each link below in a page of its own:
//   1. the record named is selected and its card is open, within the time a link may wait (ui/resolveid.js LINK_WAIT_MS);
//   2. `at=` is still in the address (a link copied from there is the same link);
//   3. the camera stands within a quarter of the distance from the record that the card's "Fly to it" then gives;
//   4. an id that is on no layer says so in the scene's line and selects nothing.
// A run that opened none of them is a failure and not a pass.
import { fileURLToPath } from 'node:url';

/** [link, record id or null for one that names nothing]. */
export const LINKS = [
  ['#at=dso-m82&stage=stellar', 'dso-m82'],
  ['#at=exotic-cl-el-gordo', 'exotic-cl-el-gordo'],
  ['#at=dso-radcliffe-wave', 'dso-radcliffe-wave'],
  ['#at=dso-no-such-object', null],
];
/** How far the link's arrival may be from "Fly to it"'s, as a share of the latter. */
export const ARRIVAL_SLACK = 0.25;

const USAGE = `usage: node scripts/check-at-links.mjs [--base=URL] [--chrome=PATH] [--out=FILE]
  --base=URL     the served site (default http://127.0.0.1:8177; tools/serve.py site 8177)
  --chrome=PATH  a browser to launch instead of Playwright's own
  --out=FILE     write the measurements as JSON
  --help         this text`;

/**
 * The findings of one link: m = { link, want, selected, card, hash, note, linkDist, flyDist }. Pure, so
 * tests/test_at_links_gate.mjs can break each rule on purpose.
 */
export function linkFindings(m) {
  const out = [];
  if (m.want === null) {
    if (m.selected) out.push(`${m.link} names nothing, and ${m.selected} was selected`);
    if (!m.note) out.push(`${m.link} names nothing, and the scene did not say so`);
    return out;
  }
  if (m.selected !== m.want) return [`${m.link} did not open ${m.want} (selected: ${m.selected || 'nothing'})`];
  if (!m.card) out.push(`${m.link} selected ${m.want} with no card open`);
  if (!/(^|[#&])at=/.test(String(m.hash || ''))) out.push(`${m.link}: at= left the address (${m.hash || 'empty'})`);
  if (!(m.flyDist > 0) || !(m.linkDist > 0)) out.push(`${m.link}: the camera's distance from it could not be measured`);
  else if (Math.abs(m.linkDist / m.flyDist - 1) > ARRIVAL_SLACK) out.push(`${m.link}: the link left the camera ${fmt(m.linkDist)} from it, "Fly to it" ${fmt(m.flyDist)}`);
  return out;
}
const fmt = (ly) => `${Number(ly).toPrecision(3)} light-years`;

/** Runs in the page: wait for the link's record, then measure; then "Fly to it" and measure again. */
const MEASURE = `async ([want, waitMs]) => {
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const ctx = window.spaceRadar;
  const LY = 9460730472580.8;
  const dist = () => {
    const r = want && ctx.recordById(want);
    const p = r ? ctx.positionOfRecord(r) : null;
    const c = ctx.camera.position;
    return p ? Math.hypot(c.x - p.x, c.y - p.y, c.z - p.z) * ctx.stage.unitKm / LY : NaN;
  };
  const settled = async () => { let quiet = 0; const t0 = Date.now(); while (quiet < 8 && Date.now() - t0 < 30000) { quiet = ctx.cameraRig.state.flying ? 0 : quiet + 1; await wait(250); } };
  const t0 = Date.now();
  while (Date.now() - t0 < waitMs) {
    const s = ctx.selected();
    if (want ? s && s.id === want : false) break;
    await wait(500);
  }
  if (!want) await wait(4000);
  await settled();
  await wait(1500);
  const s = ctx.selected();
  const card = document.getElementById('sr-card');
  const note = document.querySelector('.sr-scenenote__text');
  const out = { selected: s ? s.id : null, card: !!(card && card.offsetParent !== null && card.textContent.trim()), hash: location.hash,
    note: note && note.offsetParent !== null ? note.textContent.trim() : '', linkDist: dist(), flyDist: NaN };
  if (s && s.id === want) {
    ctx.flyToRecord(s, 800);
    await wait(500);
    await settled();
    out.flyDist = dist();
  }
  return out;
}`;

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const arg = (n, d) => { const h = process.argv.find((a) => a.startsWith('--' + n + '=')); return h ? h.slice(n.length + 3) : d; };
  if (process.argv.includes('--help') || process.argv.includes('-h')) { console.log(USAGE); process.exit(0); }
  const BASE = arg('base', 'http://127.0.0.1:8177');
  const OUT = arg('out', '');
  const BLOCKED = /(^|\.)(celestrak\.org|ll\.thespacedevs\.com)$/;
  const { chromium } = await import('playwright'); // here, so tests/test_at_links_gate.mjs imports the rules without a browser
  const chrome = arg('chrome', '');
  const browser = await chromium.launch(chrome ? { executablePath: chrome } : {});
  const report = {};
  const failing = [];
  let opened = 0;
  for (const [link, want] of LINKS) {
    // A page of its own for each: a fresh load, as a pasted or bookmarked link is.
    const context = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    await context.route((url) => BLOCKED.test(url.hostname), (route) => route.abort());
    const page = await context.newPage();
    const pageErrors = [];
    page.on('pageerror', (e) => pageErrors.push(e.message));
    try {
      await page.goto(`${BASE}/index.html?sw=0${link}`, { waitUntil: 'domcontentloaded', timeout: 60_000 });
      await page.waitForFunction(() => window.spaceRadar && window.__srLayersReady, null, { timeout: 240_000 });
      const m = { link, want, ...(await page.evaluate(`(${MEASURE})(${JSON.stringify([want, 90_000])})`)) };
      report[link] = m;
      if (want && m.selected === want) opened += 1;
      for (const f of linkFindings(m)) failing.push(f);
    } catch (e) {
      failing.push(`${link}: the check did not finish: ${String(e.message).split('\n')[0]}`);
    }
    pageErrors.forEach((msg) => failing.push(`${link}: page error: ${msg}`));
    await context.close();
  }
  await browser.close();
  if (OUT) (await import('node:fs')).writeFileSync(OUT, JSON.stringify(report, null, 1));
  if (!opened) failing.push('no link opened its record: the check did not look');
  for (const p of failing) console.error(`::error::${p}`);
  console.log(failing.length ? `links FAILED: ${failing.length} finding(s)` : `links ok: ${opened} links to deep-sky records opened them in a fresh page, kept at= and arrived as Fly to it does; an unknown id said so`);
  process.exit(failing.length ? 1 : 0);
}
