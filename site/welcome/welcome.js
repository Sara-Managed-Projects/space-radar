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
export function film(sec, { reduced }) {
  const cv = sec.querySelector('canvas'), n = Number(sec.dataset.frames), dir = sec.dataset.dir, beats = [...sec.querySelectorAll('[data-from]')].map((el) => ({ el, from: Number(el.dataset.from), to: Number(el.dataset.to) }));
  const pics = new Array(n); let want = 0, at = 0, raf = 0, last = -1; const x = cv.getContext('2d');
  const share = () => { const r = sec.getBoundingClientRect(); return readShare(r.top, r.height, innerHeight); };
  const near = (i) => { for (let d = 0; d < n; d++) { if (pics[i - d]) return i - d; if (pics[i + d]) return i + d; } return -1; };
  const paint = (i) => { const k = near(i); if (k < 0) return; const im = pics[k], dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth * dpr, H = cv.clientHeight * dpr; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; last = -1; } if (k === last) return; last = k; const s = Math.max(W / im.width, H / im.height); x.drawImage(im, (W - im.width * s) / 2, (H - im.height * s) / 2, im.width * s, im.height * s); cv.dataset.on = k; };
  const ck = sec.querySelector('[data-clock]');
  const words = () => { if (ck && n) ck.textContent = clockAt(ck.dataset.clock, Number(ck.dataset.minutes), frameAt(share(), n), n); const b = beatAt(beats, share()); beats.forEach((o, i) => o.el.classList.toggle('in', i === b)); };
  const tick = () => { raf = 0; at += (want - at) * 0.12; if (Math.abs(want - at) < 0.02) at = want; paint(Math.round(at)); if (at !== want) raf = requestAnimationFrame(tick); };
  if (reduced || !n || !filmAllowed(navigator, reduced)) { sec.classList.add('stills'); return; }
  const moved = () => { words(); want = share() * (n - 1); if (!raf) raf = requestAnimationFrame(tick); };
  addEventListener('scroll', moved, { passive: true }); addEventListener('resize', () => { last = -1; moved(); }); moved();
  const small = innerWidth < 700, queue = loadOrder(n).filter((i) => !small || i % 2 === 0 || i === n - 1); let busy = 0;
  const pull = () => { while (busy < 6 && queue.length) { const i = queue.shift(); busy++; const im = new Image(); im.decoding = 'async'; im.src = `${dir}/${small ? 's' : 'l'}${String(i).padStart(3, '0')}.webp`; im.decode().then(() => { pics[i] = im; if (Math.abs(i - at) < n / 4) paint(Math.round(at)); }).catch(() => {}).finally(() => { busy--; pull(); }); } };
  // the film is asked for at the first scroll: a visitor who only looks at the top never pays for it
  if (scrollY > 0) pull(); else addEventListener('scroll', pull, { once: true, passive: true });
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
