// pages/tools.js -- the question pages (scripts/seo_tools.py, internal #676). No words; nothing is sent or fetched. Pure parts: tests/test_tools.mjs.
export const C_KM_S = 299792.458, AU_KM = 149597870.7, DAY = 864e5;
export const weightOn = (w, g, g0) => w * g / g0;
export const lightMinutes = (km) => km / C_KM_S / 60;
/** Age in a planet's years, and the moment of the next whole one (never now itself: a birthday today names the next). */
export function ageOn(birthMs, nowMs, yearDays) { const y = (nowMs - birthMs) / (yearDays * DAY), n = Math.floor(y + 1e-9) + 1; return { years: y, next: birthMs + n * yearDays * DAY }; }
/** A yyyy-mm-dd from 1900 to the day of `nowMs` (in UTC), as a time at 0h UTC; null for anything else, 30 February included. */
export function readDay(s, nowMs) { const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(String(s || '')); if (!m) return null; const t = Date.UTC(+m[1], m[2] - 1, +m[3]); return new Date(t).toISOString().slice(0, 10) === s && +m[1] >= 1900 && t <= nowMs ? t : null; }
export const readWeight = (s) => { const v = Number(String(s ?? '').replace(',', '.')); return String(s ?? '').trim() && v >= 1 && v <= 1000 ? v : null; };
/** Kilometres between a body and the Earth at an instant, middle to middle. A is Astronomy Engine. */
export function kmFromEarth(A, body, date) { const a = A.HelioVector(body, date), e = A.HelioVector('Earth', date); return Math.hypot(a.x - e.x, a.y - e.y, a.z - e.z) * AU_KM; }
export async function boot(doc = document, now = Date.now) {
  const root = doc.querySelector('[data-tool]'), $ = (i) => doc.getElementById(i), table = $('tool-table'); if (!root || !table) return;
  const rows = [...table.tBodies[0].rows], lang = doc.documentElement.lang || 'en', num = (v, d) => new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
  const kind = root.dataset.tool, row = (w) => rows.find((r) => r.dataset.world === w), bar = (r, share) => r.style.setProperty('--v', `${Math.max(0, Math.min(100, share * 100)).toFixed(2)}%`);
  if (kind === 'weight-on-other-worlds') {
    const g0 = Number(row('earth').dataset.g), top = Math.max(...rows.filter((r) => r.dataset.world !== 'sun').map((r) => Number(r.dataset.g))), run = () => { const w = readWeight($('tool-weight').value); $('tool-bad').hidden = w !== null; for (const r of rows) { const g = Number(r.dataset.g); r.cells[1].textContent = w === null ? '–' : num(weightOn(w, g, g0), 1); r.cells[2].textContent = num(g, 2); bar(r, g / top); } };
    $('tool-weight').addEventListener('input', run); run();
  } else if (kind === 'age-on-other-planets') {
    const day = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeZone: 'UTC' }), inp = $('tool-birth'), e0 = Number(row('earth').dataset.year); inp.max = new Date(now()).toISOString().slice(0, 10);
    const run = () => { const t = inp.value ? readDay(inp.value, now()) : 0, sample = !inp.value; $('tool-bad').hidden = t !== null; for (const r of rows) { const y = Number(r.dataset.year); r.cells[3].textContent = num(y, 1); const a = t === null ? null : sample ? { years: 30 * e0 / y, next: null } : ageOn(t, now(), y); r.cells[1].textContent = a ? num(a.years, 2) : '–'; r.cells[2].textContent = a && a.next ? day.format(a.next) : '–'; bar(r, a ? a.years - Math.floor(a.years) : 0); } };
    inp.addEventListener('input', run); run();
  } else {
    try {
      const A = await import('../../vendor/astronomy.js'), when = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });
      const run = () => { const d = new Date(now()), list = rows.map((r) => ({ r, km: kmFromEarth(A, r.dataset.world[0].toUpperCase() + r.dataset.world.slice(1), d) })), far = Math.max(...list.map((q) => q.km)); for (const { r, km } of list) { r.cells[4].textContent = num(km / 1e6, 1); r.cells[5].textContent = num(lightMinutes(km), 1); bar(r, km / far); } const n = list.reduce((a, b) => (b.km < a.km ? b : a)); $('tool-near').textContent = n.r.cells[0].textContent; $('tool-now').hidden = false; $('tool-when').hidden = false; $('tool-time').textContent = when.format(d); $('tool-time').dateTime = d.toISOString(); };
      for (const r of rows) for (const c of [1, 2, 3]) r.cells[c].textContent = num(Number(r.cells[c].textContent.replace(/\s/g, '')), c === 1 ? 0 : c === 2 ? 2 : 1);
      run(); setInterval(() => { if (!doc.hidden) run(); }, 60000);
    } catch (e) { $('tool-failed').hidden = false; console.warn('tools:', e.message); }
  }
}
if (typeof document !== 'undefined') boot();
