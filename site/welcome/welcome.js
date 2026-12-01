// welcome/welcome.js -- the two landing pages (internal #663): words that arrive once, one live number, and a film the scroll turns.
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
/** The frame of `n` at scroll share `p`. */
export const frameAt = (p, n) => clamp(Math.round(p * (n - 1)), 0, n - 1);
/** How far a tall section has been read, 0 to 1. */
export const readShare = (top, height, view) => (height <= view ? 0 : clamp(-top / (height - view), 0, 1));
/** Whether the film may load: never on reduced motion, save-data or a slow line. */
export const filmAllowed = (nav, reduced) => !reduced && !(nav.connection && (nav.connection.saveData || /(^|-)(2g|3g)$/.test(nav.connection.effectiveType || '')));
/** Which beat is up at p: the last whose `from` has passed and whose `to` has not. */
export const beatAt = (beats, p) => beats.reduce((f, b, i) => (p >= b.from && p < b.to ? i : f), -1);
/** The time of day on frame `i` of `n`, as HH:MM: the film runs from `start` for `minutes`. */
export const clockAt = (start, minutes, i, n) => { const [h, m] = start.split(':').map(Number), t = Math.round(h * 60 + m + minutes * i / Math.max(1, n - 1)) % 1440; return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
/** The order frames are asked for: the ends, then halves, so a fast scroll always has a near one. */
export const loadOrder = (n) => { const seen = new Set(), out = []; const add = (i) => { if (i >= 0 && i < n && !seen.has(i)) { seen.add(i); out.push(i); } }; add(0); add(n - 1); for (let s = n; s >= 1; s = s >> 1) for (let i = 0; i < n; i += s) add(i); return out; };
export async function liveCount(get = fetch) { const r = await get('/data/v1/index.json'); if (!r.ok) return null; const s = (await r.json()).snapshots['celestrak-active']; return s && s.items > 0 && s.fetched_at ? { items: s.items, at: s.fetched_at } : null; }
/** The frame, with its fraction, at scroll share `p`: the first `lead` frames belong to the opening. */
export const frameFor = (p, n, lead) => clamp(lead + p * (n - 1 - lead), 0, n - 1);
/** How far the opening has come `t` ms in, eased at both ends. */
export const ease = (t, ms) => { const u = clamp(t / ms, 0, 1); return u * u * (3 - 2 * u); };
export function film(sec, { reduced }) {
  const cv = sec.querySelector('canvas'), n = Number(sec.dataset.frames), lead = Number(sec.dataset.lead) || 0, dir = sec.dataset.dir, beats = [...sec.querySelectorAll('[data-from]')].map((el) => ({ el, from: Number(el.dataset.from), to: Number(el.dataset.to) }));
  const pics = new Array(n); let want = lead, at = 0, raf = 0, last = '', opening = 0; const x = cv.getContext('2d');
  const share = () => { const r = sec.getBoundingClientRect(); return readShare(r.top, r.height, innerHeight); };
  const near = (i) => { for (let d = 0; d < n; d++) { if (pics[i - d]) return i - d; if (pics[i + d]) return i + d; } return -1; };
  const ck = sec.querySelector('[data-clock]'), cue = sec.querySelector('.cue');
  const put = (im, al) => { const W = cv.width, H = cv.height, k = Math.max(W / im.width, H / im.height); x.globalAlpha = al; x.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); x.globalAlpha = 1; };
  const paint = () => { const i = Math.floor(at), k = near(i); if (k < 0) return; if (ck) ck.textContent = clockAt(ck.dataset.clock, Number(ck.dataset.minutes), k === i ? at : k, n); const f = at - i, next = k === i && pics[i + 1] && f > 0.01, dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr), key = `${k} ${next ? f.toFixed(2) : 0} ${W} ${H}`; if (key === last) return; last = key; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } put(pics[k], 1); if (next) put(pics[i + 1], f); cv.dataset.on = k; };
  if (reduced || !n || !filmAllowed(navigator, reduced)) { sec.classList.add('stills'); return; }
  const words = () => { const p = share(), b = beatAt(beats, p); beats.forEach((o, i) => o.el.classList.toggle('in', i === b)); if (cue) cue.classList.toggle('gone', p > 0.004); };
  const tick = () => { raf = 0; at += (want - at) * 0.12; if (Math.abs(want - at) < 0.01) at = want; paint(); if (at !== want) raf = requestAnimationFrame(tick); };
  const moved = () => { words(); const p = share(); if (p <= 0.0005 && opening) return; opening = 0; want = frameFor(p, n, lead); if (!raf) raf = requestAnimationFrame(tick); };
  const small = innerWidth < 700, queue = loadOrder(n).filter((i) => !small || i % 2 === 0 || i === n - 1); let busy = 0;
  const get = (i) => { const im = new Image(); im.decoding = 'async'; im.src = `${dir}/${small ? 's' : 'l'}${String(i).padStart(3, '0')}.webp`; return im.decode().then(() => { pics[i] = im; }).catch(() => {}); };
  const pull = () => { while (busy < 6 && queue.length) { const i = queue.shift(); if (pics[i]) continue; busy++; get(i).then(() => { if (Math.abs(i - at) < n / 4) paint(); }).finally(() => { busy--; pull(); }); } };
  addEventListener('scroll', moved, { passive: true }); addEventListener('resize', () => { last = ''; paint(); moved(); }); words();
  // the film is asked for at the first scroll: a visitor who only looks at the top pays for the opening alone
  if (scrollY > 0) { moved(); pull(); return; } addEventListener('scroll', pull, { once: true, passive: true });
  // the opening: a few frames, once, and then it rests
  const open = () => Promise.all(Array.from({ length: lead + 1 }, (_, i) => get(i))).then(() => { if (scrollY > 0 || !pics[0] || !pics[lead]) return; opening = 1; const t0 = performance.now(), step = (t) => { if (!opening) return; at = lead * ease(t - t0, 5200); paint(); if (t - t0 < 5200) requestAnimationFrame(step); }; requestAnimationFrame(step); });
  if (lead) { if (document.readyState === 'complete') open(); else addEventListener('load', open); }
}
/** A picture that did not come is taken away, so the words stand on the drawn sky. */
export const drop = (img) => { const p = img.closest('picture'); (p || img).hidden = true; };
export function boot() {
  document.querySelectorAll('img').forEach((im) => { im.addEventListener('error', () => drop(im)); if (im.complete && !im.naturalWidth && im.src) drop(im); });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; document.documentElement.classList.remove('nojs');
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.2 }); document.querySelectorAll('.rise:not([data-from])').forEach((el) => io.observe(el));
  const top = document.querySelector('.top'); if (top) { const back = () => top.classList.toggle('on', scrollY > 40); addEventListener('scroll', back, { passive: true }); back(); }
  document.querySelectorAll('[data-film]').forEach((s) => film(s, { reduced }));
  const el = document.querySelector('[data-live]'); if (el) liveCount().then((c) => { if (!c) return; el.querySelector('.num').textContent = new Intl.NumberFormat(document.documentElement.lang || 'en').format(c.items); el.querySelector('time').dateTime = c.at; el.querySelector('time').textContent = new Intl.DateTimeFormat(document.documentElement.lang || 'en', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(c.at)); el.hidden = false; }).catch((e) => console.warn('welcome:', e.message));
}
if (typeof document !== 'undefined') boot();
