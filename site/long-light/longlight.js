// site/long-light: the illustration and the clock. Text first: the page works without this file. 2D canvas only.
// It draws while the reader moves and rests when they rest: nothing loops.
// Pure and tested (tests/test_long_light.mjs): clockText(seconds), lerpStops(x, stops).
export function clockText(s) {
  if (s < 1e-3) return 'in the first instants';
  if (s < 60) return `${Math.round(s)} second${Math.round(s) === 1 ? '' : 's'}`;
  if (s < 3600) return `${Math.round(s / 60)} minutes`;
  if (s < 3.156e7) return `${Math.round(s / 86400)} days`;
  const y = s / 3.156e7;
  return y < 1e6 ? `${Math.round(y / 1000) * 1000} years` : y < 1e9 ? `${Math.round(y / 1e6)} million years` : `${(y / 1e9).toFixed(1)} billion years`;
}
/** The stop before, the stop after, and how far between, for a position measured in stops. */
/** How much of the dots may show: none while the opening text is on the screen, all once it has left. */
export function dotsShown(openingBottom, height) { return Math.max(0, Math.min(1, 1 - openingBottom / (height * 0.35))); }
export function lerpStops(x, n) { const i = Math.max(0, Math.min(n - 1, Math.floor(x))); return { a: i, b: Math.min(n - 1, i + 1), f: Math.max(0, Math.min(1, x - i)) }; }

if (typeof document !== 'undefined') {
  const cv = document.getElementById('sky'), stops = [...document.querySelectorAll('#stops li')], clock = document.getElementById('clock'), opening = document.querySelector('.ll-open');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, N = innerWidth < 700 ? 160 : 320;
  const st = stops.map((e) => ({ t: Number(e.dataset.t), hue: Number(e.dataset.hue), e }));
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const P = Array.from({ length: N }, () => ({ a: rnd() * 6.283, r: Math.sqrt(rnd()), s: rnd() })); let pos = 0, raf = 0, W = 0, H = 0, x;
  function size() { const k = Math.min(1.5, devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * k; cv.height = H * k; x = cv.getContext('2d'); x.scale(k, k); }
  function measure() { const mid = innerHeight * 0.55; let i = 0; for (let j = 0; j < st.length; j++) if (st[j].e.getBoundingClientRect().top < mid) i = j; const r = st[i].e.getBoundingClientRect(), n = st[i + 1] && st[i + 1].e.getBoundingClientRect(); return i + (n ? Math.max(0, Math.min(1, (mid - r.top) / (n.top - r.top))) : 0); }
  function frame() {
    raf = 0; const want = measure(), d = still ? want : pos + (want - pos) * 0.12; pos = Math.abs(d - want) < 0.004 ? want : d;
    const { a, b, f } = lerpStops(pos, st.length), hue = st[a].hue + (st[b].hue - st[a].hue) * f;
    const lt = Math.exp(Math.log(st[a].t) * (1 - f) + Math.log(st[b].t) * f); clock.textContent = clockText(lt);
    const age = pos / (st.length - 1), R = Math.hypot(W, H) * (0.08 + 0.62 * age); x.globalCompositeOperation = 'source-over'; x.fillStyle = '#05070A'; x.fillRect(0, 0, W, H);
    const g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, Math.hypot(W, H) * (0.75 - 0.2 * age)); const lum = Math.max(6, 34 - 32 * Math.min(1, age * 1.7));
    g.addColorStop(0, `hsl(${hue} 80% ${lum}%)`); g.addColorStop(0.55, `hsl(${hue} 60% ${lum * 0.25}%)`); g.addColorStop(1, '#05070A'); x.fillStyle = g; x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'lighter';
    const show = dotsShown(opening.getBoundingClientRect().bottom, H);
    if (show > 0) for (const p of P) { const r = R * p.r, w = still ? 0 : pos * 0.22 * (0.3 + p.s); const px = W / 2 + Math.cos(p.a + w) * r, py = H / 2 + Math.sin(p.a + w) * r * 0.82; x.fillStyle = `hsla(${hue + p.s * 40} 90% 75% / ${(0.2 + 0.6 * p.s) * show})`; x.beginPath(); x.arc(px, py, 0.6 + p.s * (1.2 + 1.8 * age), 0, 7); x.fill(); }
    if (pos !== want && document.visibilityState === 'visible') raf = requestAnimationFrame(frame);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('resize', () => { size(); kick(); }); addEventListener('scroll', kick, { passive: true });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') kick(); }); size(); kick();
}
