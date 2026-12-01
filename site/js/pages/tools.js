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
/** A jump that rises h0 metres where the pull is g0: how high, and how long in the air, where it is g (same push-off speed, no air). */
export const jump = (g, g0, h0 = 0.45) => { const h = h0 * g0 / g; return { h, t: 2 * Math.sqrt(2 * h / g) }; };
export const laps = (a) => Math.floor(a + 1e-9);
/** Equatorial J2000 to the ecliptic, seen from the north: [x, y, z] in au. */
export const ecliptic = (v) => { const e = 23.4392911 * Math.PI / 180; return [v.x, v.y * Math.cos(e) + v.z * Math.sin(e), v.z * Math.cos(e) - v.y * Math.sin(e)]; };
/** Where a distance stands on a strip of `end` au and `w` pixels, and where light is after `min` minutes. */
export const onStrip = (au, end, w) => au / end * w;
export const lightAu = (min) => min * 60 * C_KM_S / AU_KM;
/** The orbits' place in a panel: scale and the Sun's point, so that every orbit stays between a band of names above and one below. */
export const BAND = 70, ROW = 20;
export function orbitFrame(paths, b) { const xs = paths.flat().map((p) => p[0]), ys = paths.flat().map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), s = Math.min((b.w - 28) / (x1 - x0), (b.h - 2 * BAND - 28) / (y1 - y0)); return { s, x: b.x + b.w / 2 - s * (x0 + x1) / 2, y: b.y + b.h / 2 + s * (y0 + y1) / 2 }; }
const cuts = (p, q, b) => { let t0 = 0, t1 = 1; for (const [o, d, lo, hi] of [[p[0], q[0] - p[0], b.x - b.w / 2, b.x + b.w / 2], [p[1], q[1] - p[1], b.y - b.h / 2, b.y + b.h / 2]]) { if (Math.abs(d) < 1e-9) { if (o < lo || o > hi) return false; } else { let a = (lo - o) / d, c = (hi - o) / d; if (a > c) [a, c] = [c, a]; t0 = Math.max(t0, a); t1 = Math.min(t1, c); if (t0 > t1) return false; } } return true; };
export { cuts as lineCutsBox };
const perms = (n) => (n < 2 ? [[...Array(n).keys()]] : perms(n - 1).flatMap((p) => Array.from({ length: n }, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
/** Names for balls ({x, y, r, w: the name's width}) in the bands above and below a panel, one to a row, each with the end of its leader; a leader keeps off the other names. */
export function layoutLabels(balls, b) {
  const order = balls.map((q, i) => i).sort((i, j) => balls[i].y - balls[j].y), half = balls.length > 6 ? Math.ceil(balls.length / 2) : 3, top = [], bot = [], mid = b.y + b.h / 2; for (const i of order) (balls[i].y < mid ? top : bot).push(i); while (top.length > half) bot.unshift(top.pop()); while (bot.length > half) top.push(bot.shift());
  const out = [];
  for (const [set, up] of [[top, 1], [bot, 0]]) { let best = null; const n = set.length, shifts = [0, 1, -1, 2, -2];
    for (const row of perms(n)) for (let c = 0; c < shifts.length ** n; c++) { const L = set.map((i, k) => { const q = balls[i], w = Math.min(q.w, 118), sh = shifts[Math.floor(c / shifts.length ** k) % shifts.length], x = Math.max(b.x + w / 2 + 6, Math.min(b.x + b.w - w / 2 - 6, q.x + sh * (w / 2 + 8) * (Math.abs(sh) === 2 ? 0.75 : 1))), y = up ? b.y + 14 + row[k] * ROW : b.y + b.h - 14 - row[k] * ROW; return { i, x, y, w, h: 17, end: [Math.max(x - w / 2 + 4, Math.min(x + w / 2 - 4, q.x)), y + (up ? 9 : -9)] }; });
      let cost = 0; for (const l of L) { const q = balls[l.i]; cost += Math.abs(l.end[0] - q.x) * 0.2 + Math.abs(l.x - q.x) * 0.05 + Math.abs(l.y - q.y) * 0.02; for (const m of L) if (m !== l && cuts([q.x, q.y], l.end, { ...m, w: m.w + 4 })) cost += 1000; balls.forEach((o, j) => { if (j !== l.i && cuts([q.x, q.y], l.end, { x: o.x, y: o.y, w: 2 * o.r, h: 2 * o.r })) cost += 15; }); }
      if (!best || cost < best[0]) best = [cost, L]; }
    out.push(...best[1]); }
  return out;
}
/** A jump's number: on a narrow picture two heights in turn, and no unit (the scale at the side carries it). */
export const jumpLabel = (i, cw) => ({ up: cw < 70 ? (i % 2) * 13 : 0, unit: cw >= 70, px: cw < 70 ? 11 : 14 });
const HUE = { sun: [42, 100, 66], mercury: [32, 10, 62], venus: [42, 62, 74], earth: [212, 68, 56], moon: [40, 4, 66], mars: [18, 62, 54], jupiter: [30, 42, 68], saturn: [44, 52, 70], uranus: [184, 44, 70], neptune: [222, 68, 62], pluto: [28, 30, 72] };
const hsl = (w, dl = 0, a = 1) => { const [h, s, l] = HUE[w]; return `hsl(${h} ${s}% ${Math.max(4, l + dl)}% / ${a})`; };
/** A canvas sized to its box: draw(g, w, h) again on a new size; text in the page's faces. */
function stage(doc, cv, draw) {
  const css = getComputedStyle(doc.documentElement), T = { tx: css.getPropertyValue('--tx').trim(), dim: css.getPropertyValue('--dim').trim(), line: css.getPropertyValue('--line').trim(), atm: css.getPropertyValue('--atm').trim(), bg: css.getPropertyValue('--bg2').trim(), sans: css.getPropertyValue('--sans').trim(), mono: css.getPropertyValue('--mono').trim() };
  const g = cv.getContext('2d'); const paint = () => { const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(2, devicePixelRatio || 1); if (!w || !h) return; if (cv.width !== Math.round(w * d) || cv.height !== Math.round(h * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); } g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); draw(g, w, h, T); };
  new ResizeObserver(paint).observe(cv); doc.fonts?.ready.then(paint); return paint;
}
const dots = (g, w, h, n) => { let s = 7; const q = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < n; i++) { g.globalAlpha = 0.12 + q() * 0.4; g.fillStyle = 'white'; g.fillRect(q() * w, q() * h, q() > 0.9 ? 1.6 : 1, 1); } g.globalAlpha = 1; };
const ball = (g, w, x, y, r, sx = -0.4, sy = -0.4) => { const a = g.createRadialGradient(x + sx * r, y + sy * r, r * 0.05, x, y, r); a.addColorStop(0, hsl(w, 18)); a.addColorStop(0.55, hsl(w)); a.addColorStop(1, hsl(w, -40)); g.fillStyle = a; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
const label = (g, s, x, y, font, fill, align = 'center', max = 1e4) => { g.font = font; g.fillStyle = fill; g.textAlign = align; g.direction = 'inherit'; g.fillText(s, x, y, max); };
/** Run a drawing from t = 0 to `sec` once; straight to its end when motion is not wanted. Answers a way to run it again. */
function once(doc, cv, sec, paint) { let id = 0; const still = matchMedia('(prefers-reduced-motion: reduce)'); const run = () => { cancelAnimationFrame(id); if (still.matches) return paint(sec); let t0 = null; const f = (t) => { t0 ??= t; const s = Math.min(sec, (t - t0) / 1000); paint(s); if (s < sec) id = requestAnimationFrame(f); }; id = requestAnimationFrame(f); };
  paint(0); const io = new IntersectionObserver((e) => { if (e.some((q) => q.isIntersecting)) { io.disconnect(); run(); } }, { threshold: 0.4 }); io.observe(cv); return run; }
const unit = (lang, u, d) => { const f = new Intl.NumberFormat(lang, { style: 'unit', unit: u, unitDisplay: 'short', minimumFractionDigits: d, maximumFractionDigits: d }); return (v) => f.format(v); };
/** What a ground is known by, drawn and not mapped: craters, plains, clouds, ice. Clipped to its world's disc. */
function ground(g, w, x, y, R) { let s = w.length * 991 + 5; const q = () => (s = s * 16807 % 2147483647) / 2147483647; g.beginPath(); g.arc(x, y, R, 0, 7); g.clip(); const air = { earth: 1, venus: 1, mars: 0.5 }[w] || 0;
  for (let i = 0; i < 26; i++) { const a = -Math.PI / 2 + (q() - 0.5) * 1.5, d = R * (1 - 0.02 - q() * 0.5), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d, m = R * (0.02 + q() * 0.07); g.beginPath();
    if (w === 'earth' || w === 'venus') { g.fillStyle = w === 'earth' ? (i % 3 ? `hsl(0 0% 100% / ${0.1 + q() * 0.3})` : `hsl(${96 + q() * 30} 34% 36% / .85)`) : `hsl(40 70% ${60 + q() * 26}% / .22)`; g.ellipse(px, py, m * 3, m * 0.8, a + Math.PI / 2, 0, 7); g.fill(); }
    else if (w === 'mars' || w === 'pluto') { g.fillStyle = w === 'mars' ? `hsl(${12 + q() * 14} 50% ${30 + q() * 24}% / .35)` : `hsl(${22 + q() * 14} ${q() * 40}% ${46 + q() * 46}% / .4)`; g.ellipse(px, py, m * 2.2, m * 1.1, a + Math.PI / 2, 0, 7); g.fill(); }
    else { g.fillStyle = hsl(w, -20, 0.5); g.ellipse(px, py, m, m * 0.6, a + Math.PI / 2, 0, 7); g.fill(); g.strokeStyle = hsl(w, 20, 0.4); g.lineWidth = 1; g.beginPath(); g.ellipse(px, py + 1, m, m * 0.6, a + Math.PI / 2, 0, 7); g.stroke(); } }
  if (air) { g.strokeStyle = w === 'mars' ? hsl('mars', 24, 0.5) : hsl(w, 26, 0.8); g.lineWidth = 4 * air; g.beginPath(); g.arc(x, y, R - 1, 0, 7); g.stroke(); } }
/** A person 1.7 m tall whose feet are at (x, y); k pixels a metre; up 0 standing to 1 stretched in the air. */
function person(g, x, y, k, up, fill) { const p = (a, b) => [x + a * k, y - b * k]; g.strokeStyle = g.fillStyle = fill; g.lineCap = g.lineJoin = 'round'; g.lineWidth = Math.max(2.2, 0.15 * k);
  const ln = (...q) => { g.beginPath(); q.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](...p(...v))); g.stroke(); }; const kn = 0.06 + up * 0.14, ft = 0.1 + up * 0.04;
  ln([0, 0.86], [-kn, 0.46], [-ft, 0.06 + up * 0.04]); ln([0, 0.86], [kn, 0.46], [ft, 0.06]); ln([-0.2, 1.34 + up * 0.02], [-0.36, 1.06 + up * 0.5], [-0.3 - up * 0.12, 0.8 + up * 1.1]); ln([0.2, 1.34 + up * 0.02], [0.36, 1.06 + up * 0.5], [0.3 + up * 0.12, 0.8 + up * 1.1]);
  g.lineWidth = Math.max(3, 0.26 * k); ln([-0.09, 1.28], [0, 0.9], [0.09, 1.28], [-0.09, 1.28]); g.beginPath(); g.arc(...p(0, 1.58), Math.max(2.4, 0.13 * k), 0, 7); g.fill(); }
function drawJumps(doc, cv, rows, name, lang) {
  const g0 = Number(rows.find((r) => r.dataset.world === 'earth').dataset.g), list = rows.filter((r) => /^(mercury|venus|earth|moon|mars|pluto)$/.test(r.dataset.world)).map((r) => ({ w: r.dataset.world, n: name(r), ...jump(Number(r.dataset.g), g0) })).sort((a, b) => a.h - b.h), m = unit(lang, 'meter', 2), m0 = unit(lang, 'meter', 0), n2 = new Intl.NumberFormat(lang, { minimumFractionDigits: 2, maximumFractionDigits: 2 }), num2 = (v) => n2.format(v), end = Math.max(...list.map((q) => q.t)); let T = end;
  const paint = stage(doc, cv, (g, w, h, c) => { const rtl = doc.dir === 'rtl', base = h - 96, k = (base - 30) / (Math.max(...list.map((q) => q.h)) + 2.45), l = 34, cw = (w - l) / list.length; dots(g, w, base, 70);
    for (let i = 0; i <= 8; i += 2) { const y = base - i * k; g.strokeStyle = c.line; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(w, y + 0.5); g.stroke(); label(g, m0(i), rtl ? w - 4 : 4, y - 4, `400 11px ${c.mono}`, c.dim, rtl ? 'right' : 'left'); }
    list.forEach((q, i) => { const x = rtl ? w - l - cw * (i + 0.5) : l + cw * (i + 0.5), R = cw * 0.85, done = T >= q.t, u = done ? 0 : T / q.t, now = 4 * q.h * u * (1 - u);
      g.save(); g.beginPath(); g.rect(x - cw / 2 + 3, base - 2, cw - 6, 68); g.clip(); ball(g, q.w, x, base + R, R, -0.2, -0.85); ground(g, q.w, x, base + R, R); g.restore();
      const top = T >= q.t / 2 ? q.h : 4 * q.h * u * (1 - u); g.strokeStyle = hsl(q.w, 0, 0.55); g.lineWidth = 1.5; g.lineCap = 'butt'; g.setLineDash([2, 6]); g.beginPath(); g.moveTo(x, base); g.lineTo(x, base - top * k); g.stroke(); g.setLineDash([]);
      if (T >= q.t / 2) { const y = base - q.h * k; person(g, x, y, k, 1, done ? hsl(q.w, 12) : hsl(q.w, 0, 0.35)); const J = jumpLabel(i, cw); label(g, J.unit ? m(q.h) : num2(q.h), x, Math.max(12, y - 2.12 * k - J.up), `400 ${J.px}px ${c.mono}`, c.tx, 'center', cw - 4); }
      if (!done) person(g, x, base - now * k, k, Math.min(1, now / q.h * 1.6), c.tx);
      label(g, q.n, x, h - 10, `600 ${cw < 70 ? 11 : 15}px ${c.sans}`, c.tx, 'center', cw - 4); }); });
  return once(doc, cv, end, (t) => { T = t; paint(); });
}
function drawOrbits(doc, cv, A, rows, name, span) {
  const day = 864e5, body = (w) => w[0].toUpperCase() + w.slice(1), list = rows.map((r) => ({ w: r.dataset.world, n: name(r), y: Number(r.dataset.year) })), at = (q, ms) => ecliptic(A.HelioVector(body(q.w), new Date(ms)));
  let S = span(); for (const q of list) { const t = Date.now(); q.path = []; for (let i = 0; i <= 96; i++) q.path.push(at(q, t - q.y * day * i / 96)); q.now = q.path[0]; }
  const fill = () => { S = span(); if (!S) return; for (const q of list) { q.birth = at(q, S.birth); q.laps = laps((S.now - S.birth) / day / q.y); } };
  const paint = stage(doc, cv, (g, w, h, c) => { dots(g, w, h, 110); const tall = h > w, inner = ['mercury', 'venus', 'earth', 'mars'], rtl = doc.dir === 'rtl';
    [list.filter((q) => inner.includes(q.w)), list.filter((q) => !inner.includes(q.w))].forEach((set, k) => { const pw = tall ? w : w / 2, ph = tall ? h / 2 : h, b = { x: tall ? 0 : pw * (rtl ? 1 - k : k), y: tall ? ph * k : 0, w: pw, h: ph }, F = orbitFrame(set.map((q) => q.path), b), X = (p) => F.x + p[0] * F.s, Y = (p) => F.y - p[1] * F.s, r = k ? 6 : 8.5;
      if (k) { g.lineWidth = 1; g.strokeStyle = c.line; g.beginPath(); if (tall) { g.moveTo(16, ph); g.lineTo(w - 16, ph); } else { g.moveTo(pw, 16); g.lineTo(pw, h - 16); } g.stroke(); }
      g.font = `600 14px ${c.sans}`; const text = set.map((q) => (S && q.birth ? `${q.n}  ×${q.laps}` : q.n)), balls = set.map((q, n) => ({ x: X(q.now), y: Y(q.now), r, w: g.measureText(text[n]).width })), names = layoutLabels(balls, b);
      const gl = k ? 8 : 24, sg = g.createRadialGradient(F.x, F.y, 0, F.x, F.y, gl); sg.addColorStop(0, hsl('sun', 20)); sg.addColorStop(0.25, hsl('sun')); sg.addColorStop(1, hsl('sun', 0, 0)); g.fillStyle = sg; g.beginPath(); g.arc(F.x, F.y, gl, 0, 7); g.fill();
      for (const q of set) { g.lineWidth = 1.2; g.strokeStyle = hsl(q.w, 0, 0.42); g.beginPath(); q.path.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](X(p), Y(p))); g.stroke(); if (S && q.birth) { const frac = ((S.now - S.birth) / day / q.y) % 1, n = Math.max(1, Math.round(frac * 96)); g.lineWidth = 3.4; g.lineCap = 'round'; g.strokeStyle = hsl(q.w, 10); g.beginPath(); for (let i = 0; i <= n; i++) g[i ? 'lineTo' : 'moveTo'](X(q.path[i]), Y(q.path[i])); g.stroke(); } }
      for (const l of names) { g.lineWidth = 1; g.lineCap = 'butt'; g.strokeStyle = hsl(set[l.i].w, 10, 0.75); g.beginPath(); g.moveTo(balls[l.i].x, balls[l.i].y); g.lineTo(...l.end); g.stroke(); }
      for (const q of set) { if (S && q.birth) { g.lineWidth = 2; g.strokeStyle = c.tx; g.fillStyle = c.bg; g.beginPath(); g.arc(X(q.birth), Y(q.birth), k ? 4 : 5.5, 0, 7); g.fill(); g.stroke(); } }
      set.forEach((q, n) => { const d = Math.hypot(q.now[0], q.now[1]); ball(g, q.w, balls[n].x, balls[n].y, r, -q.now[0] / d * 0.5, q.now[1] / d * 0.5); });
      for (const l of names) label(g, text[l.i], l.x, l.y + 5, `600 14px ${c.sans}`, c.tx, 'center', l.w); }); });
  return () => { fill(); paint(); };
}
function drawStrips(doc, cv, A, rows, name, lang, earthName) {
  const d = new Date(), all = [...rows.map((r) => ({ w: r.dataset.world, n: name(r) })), { w: 'earth', n: earthName }].map((q) => { const v = A.HelioVector(q.w[0].toUpperCase() + q.w.slice(1), d); return { ...q, au: Math.hypot(v.x, v.y, v.z) }; }).sort((a, b) => a.au - b.au), inner = ['mercury', 'venus', 'earth', 'mars'], min = unit(lang, 'minute', 0), min1 = unit(lang, 'minute', 1);
  const S = [{ set: all.filter((q) => inner.includes(q.w)), rate: 2 }, { set: all.filter((q) => !inner.includes(q.w)), rate: 40 }]; for (const s of S) { s.end = Math.max(...s.set.map((q) => q.au)) * 1.1; s.sec = s.end * AU_KM / C_KM_S / 60 / s.rate; } const total = S[0].sec + S[1].sec; let T = total;
  const paint = stage(doc, cv, (g, w, h, c) => { dots(g, w, h, 90); const rtl = doc.dir === 'rtl', pad = 22, W = w - pad - 12, px = (v) => (rtl ? w - pad - v : pad + v), narrow = w < 520;
    S.forEach((s, k) => { const y = h * (k ? 0.76 : 0.27), t = Math.max(0, Math.min(s.sec, T - (k ? S[0].sec : 0))), on = k ? T > S[0].sec : T > 0, mins = t * s.rate, lx = onStrip(Math.min(lightAu(mins), s.end), s.end, W), sr = k ? 5 : 15;
      g.strokeStyle = c.line; g.lineWidth = 1.5; g.beginPath(); g.moveTo(px(0), y); g.lineTo(px(W), y); g.stroke(); const sg = g.createRadialGradient(px(0), y, 0, px(0), y, sr * 3); sg.addColorStop(0, hsl('sun', 22)); sg.addColorStop(0.33, hsl('sun')); sg.addColorStop(1, hsl('sun', 0, 0)); g.fillStyle = sg; g.beginPath(); g.arc(px(0), y, sr * 3, 0, 7); g.fill();
      if (on) { const lg = g.createLinearGradient(px(0), 0, px(lx), 0); lg.addColorStop(0, hsl('sun', 0, 0.15)); lg.addColorStop(1, hsl('sun', 14)); g.strokeStyle = lg; g.lineWidth = 3; g.beginPath(); g.moveTo(px(0), y); g.lineTo(px(lx), y); g.stroke(); if (t < s.sec) { const pg = g.createRadialGradient(px(lx), y, 0, px(lx), y, 16); pg.addColorStop(0, 'white'); pg.addColorStop(0.3, hsl('sun', 20)); pg.addColorStop(1, hsl('sun', 0, 0)); g.fillStyle = pg; g.beginPath(); g.arc(px(lx), y, 16, 0, 7); g.fill(); label(g, min(mins), px(Math.max(20, lx)), y + 58, `400 17px ${c.mono}`, c.tx); } }
      s.set.forEach((q, i) => { const x = px(onStrip(q.au, s.end, W)), got = on && lightAu(mins) >= q.au, up = i % 2 === 0, r = { mercury: 8, venus: 13, earth: 14, mars: 10, jupiter: 20, saturn: 16, uranus: 13, neptune: 13, pluto: 6 }[q.w] * (narrow ? 0.7 : 1); ball(g, q.w, x, y, r, rtl ? 0.5 : -0.5, 0); if (q.w === 'saturn') { g.strokeStyle = hsl('saturn', -6); g.lineWidth = 2.4; g.beginPath(); g.ellipse(x, y, r * 1.9, r * 0.5, -0.25, -0.35, Math.PI + 0.35); g.stroke(); }
        const f = narrow ? 12 : 15, ny = up ? y - r - 24 : y + r + 18, tw = (g.font = `600 ${f}px ${c.sans}`, g.measureText(q.n).width / 2), tx = Math.max(tw + 4, Math.min(w - tw - 4, x)); label(g, q.n, tx, ny, `600 ${f}px ${c.sans}`, c.tx); label(g, got ? min1(q.au * AU_KM / C_KM_S / 60) : '', Math.max(30, Math.min(w - 34, x)), ny + 16, `400 ${narrow ? 11 : 13}px ${c.mono}`, hsl('sun', 8)); }); }); });
  return once(doc, cv, total, (t) => { T = t; paint(); });
}
export async function boot(doc = document, now = Date.now) {
  const root = doc.querySelector('[data-tool]'), $ = (i) => doc.getElementById(i), table = $('tool-table'); if (!root || !table) return;
  const rows = [...table.tBodies[0].rows], lang = doc.documentElement.lang || 'en', num = (v, d) => new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
  const fig = $('tool-fig'), cv = $('tool-cv'), name = (r) => (r.querySelector('.tool__n') || r.cells[0]).textContent, show = (make) => { fig.hidden = false; try { const again = make(); $('tool-again')?.addEventListener('click', again); return again; } catch (e) { fig.hidden = true; console.warn('tools drawing:', e.message); return () => {}; } };
  const kind = root.dataset.tool, row = (w) => rows.find((r) => r.dataset.world === w), bar = (r, share) => r.style.setProperty('--v', `${Math.max(0, Math.min(100, share * 100)).toFixed(2)}%`);
  if (kind === 'weight-on-other-worlds') {
    const g0 = Number(row('earth').dataset.g), top = Math.max(...rows.filter((r) => r.dataset.world !== 'sun').map((r) => Number(r.dataset.g))), run = () => { const w = readWeight($('tool-weight').value); $('tool-bad').hidden = w !== null; for (const r of rows) { const g = Number(r.dataset.g); r.cells[1].textContent = w === null ? '–' : num(weightOn(w, g, g0), 1); r.cells[2].textContent = num(g, 2); if (r.dataset.world !== 'sun') bar(r, g / top); } };
    $('tool-weight').addEventListener('input', run); run(); show(() => drawJumps(doc, cv, rows, name, lang));
  } else if (kind === 'age-on-other-planets') {
    const day = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' }), inp = $('tool-birth'), e0 = Number(row('earth').dataset.year); inp.max = new Date(now()).toISOString().slice(0, 10);
    const run = () => { const t = inp.value ? readDay(inp.value, now()) : 0, sample = !inp.value; $('tool-bad').hidden = t !== null; for (const r of rows) { const y = Number(r.dataset.year); r.cells[3].textContent = num(y, 1); const a = t === null ? null : sample ? { years: 30 * e0 / y, next: null } : ageOn(t, now(), y); r.cells[1].textContent = a ? num(a.years, 2) : '–'; r.cells[2].textContent = a && a.next ? day.format(a.next) : '–'; } };
    inp.addEventListener('input', run); run();
    import('../../vendor/astronomy.js').then((A) => { const span = () => { const n = now(), t = inp.value ? readDay(inp.value, n) : n - 30 * e0 * DAY; return t === null ? null : { birth: t, now: n }; }, go = show(() => drawOrbits(doc, cv, A, rows, name, span)); go(); inp.addEventListener('input', go); }).catch((e) => console.warn('tools drawing:', e.message));
  } else {
    try {
      const A = await import('../../vendor/astronomy.js'), when = new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' });
      const run = () => { const d = new Date(now()), list = rows.map((r) => ({ r, km: kmFromEarth(A, r.dataset.world[0].toUpperCase() + r.dataset.world.slice(1), d) })), far = Math.max(...list.map((q) => q.km)); for (const { r, km } of list) { r.cells[1].textContent = num(km / 1e6, 1); r.cells[2].textContent = num(lightMinutes(km), 1); bar(r, km / far); } const n = list.reduce((a, b) => (b.km < a.km ? b : a)); $('tool-near').textContent = name(n.r); $('tool-now').hidden = false; $('tool-when').hidden = false; $('tool-time').textContent = when.format(d); $('tool-time').dateTime = d.toISOString(); };
      for (const r of rows) for (const c of [3, 4]) r.cells[c].textContent = num(Number(r.cells[c].textContent), c === 3 ? 0 : 1);
      run(); show(() => drawStrips(doc, cv, A, rows, name, lang, $('tool-earth').textContent)); setInterval(() => { if (!doc.hidden) run(); }, 60000);
    } catch (e) { $('tool-failed').hidden = false; console.warn('tools:', e.message); }
  }
}
if (typeof document !== 'undefined') boot();
