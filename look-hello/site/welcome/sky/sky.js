// welcome/sky/sky.js -- "The whole sky, live" (internal #663): five filmed legs the scroll turns, and an orbit to throw. Words, header and the live count are ../welcome.js.
import { clamp, readShare, filmAllowed, loadOrder, ease } from '../welcome.js';
/** Where a leg sits in the film: name, frames, and, for a tall screen, how many picture widths fill the screen's and which point of the picture is in its middle. */
export const LEGS = [{ id: 'earth', n: 36, tall: 1.75, cx: 0.714, cy: 0.625, soft: 0.2 }, { id: 'saturn', n: 36, tall: 1.28, cx: 0.5 }, { id: 'eskimo', n: 36, tall: 2, cx: 0.5 }, { id: 'm82', n: 48, tall: 2, cx: 0.5 }, { id: 'cartwheel', n: 36, tall: 2.1, cx: 0.5 }];
export const TOTAL = LEGS.reduce((s, l) => s + l.n, 0);
/** The share of a leg that is spent fading on black, at each end. */
export const FADE = 0.06;
/** How much of a leg's words is there when its picture is `light` lit: none before the picture is half there, so words never outlive it or come before it. */
export const wordsAt = (light) => clamp((light - 0.5) * 2, 0, 1);
/** The leg at share `p`, its own share `u`, and how lit it is: the first leg has no fade in, the last none out. */
export function legAt(p) { let x = clamp(p, 0, 1) * TOTAL, k = 0; while (k < LEGS.length - 1 && x >= LEGS[k].n) x -= LEGS[k++].n; const u = clamp(x / LEGS[k].n, 0, 1); const a = k === 0 ? 1 : clamp(u / FADE, 0, 1), b = k === LEGS.length - 1 ? 1 : clamp((1 - u) / FADE, 0, 1); return { k, u, light: Math.min(a, b) }; }
/** The film's share where leg `k` begins. */
export const startOf = (k) => LEGS.slice(0, k).reduce((s, l) => s + l.n, 0) / TOTAL;
/** The frame of a leg at its share, with its fraction: the fades hold its ends still. */
export const frameOf = (leg, u) => clamp((u - FADE / 2) / (1 - FADE), 0, 1) * (leg.n - 1);
/** Where a frame's fraction ends up: a film in motion blends two frames, and one at rest, `left` frames from where it is going, is on a whole one. */
export const settle = (f, left) => { const r = Math.round(f), k = clamp(left / 1.5, 0, 1); return r + (f - r) * k; };
/** The picture's place on a screen: a wide screen is covered, a tall one gets the whole object on black. */
export function place(leg, W, H, w, h) { const tall = W / H < 1.2, k = tall ? (W / w) * leg.tall : Math.max(W / w, H / h); return { x: tall ? W / 2 - leg.cx * w * k : (W - w * k) / 2, y: (tall ? H * (leg.cy || 0.485) : H / 2) - (h * k) / 2, w: w * k, h: h * k, tall }; }
/** A thrown planet, one step of a leapfrog: the star is at 0, 0 and its pull is 1. */
export function step(b, dt) { const pull = (x, y) => { const d = Math.hypot(x, y) ** 3; return [-x / d, -y / d]; }; let [ax, ay] = pull(b.x, b.y); const vx = b.vx + ax * dt / 2, vy = b.vy + ay * dt / 2, x = b.x + vx * dt, y = b.y + vy * dt; [ax, ay] = pull(x, y); return { x, y, vx: vx + ax * dt / 2, vy: vy + ay * dt / 2 }; }
export const energy = (b) => (b.vx ** 2 + b.vy ** 2) / 2 - 1 / Math.hypot(b.x, b.y);
function legs(sec, reduced) {
  if (reduced || !filmAllowed(navigator, reduced)) { sec.classList.add('stills'); return; }
  const slow = !!(navigator.connection && navigator.connection.downlink && navigator.connection.downlink < 5), cv = sec.querySelector('canvas'), x = cv.getContext('2d'), small = Math.min(innerWidth, screen.width || innerWidth) < 700 || slow, dir = sec.dataset.dir, says = [...sec.querySelectorAll('.say')], cue = sec.querySelector('.cue');
  const pics = LEGS.map((l) => new Array(l.n)); let at = 0, want = 0, raf = 0, last = '', opening = 0;
  let shown = -1; const tell = (k, o) => { says.forEach((el, i) => { const v = i === k ? o : 0; el.style.opacity = v; el.classList.toggle('in', v > 0.5); }); if (k >= 0 && o > 0.5 && k !== shown) { shown = k; document.dispatchEvent(new CustomEvent('sky:leg', { detail: k })); } };
  const near = (k, i) => { const a = pics[k]; for (let d = 0; d < a.length; d++) { if (a[i - d]) return i - d; if (a[i + d]) return i + d; } return -1; };
  const paint = () => { const { k, u, light } = legAt(at), f = settle(frameOf(LEGS[k], u), Math.abs(want - at) * TOTAL), i = Math.floor(f), got = near(k, i), dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr), next = got === i && pics[k][i + 1] ? f - i : 0, key = `${k} ${got} ${next.toFixed(2)} ${light.toFixed(2)} ${W} ${H}`; if (got < 0) { tell(-1, 0); if (k && cv.width) { x.globalAlpha = 1; x.fillStyle = 'black'; x.fillRect(0, 0, cv.width, cv.height); last = ''; cv.dataset.on = 'none'; } return; } if (key === last) return; last = key; tell(k, wordsAt(light)); cv.dataset.light = light.toFixed(3); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; } x.globalAlpha = 1; x.fillStyle = 'black'; x.fillRect(0, 0, W, H); const put = (im, al) => { const r = place(LEGS[k], W, H, im.width, im.height); x.globalAlpha = al; x.drawImage(im, r.x, r.y, r.w, r.h); }; put(pics[k][got], light); if (next > 0.01) put(pics[k][got + 1], light * next); const r0 = place(LEGS[k], W, H, pics[k][got].width, pics[k][got].height), soft = LEGS[k].soft; if (soft && r0.tall) { x.globalAlpha = 1; for (const [from, to] of [[r0.y - 1, r0.y + r0.h * soft], [r0.y + r0.h + 1, r0.y + r0.h * (1 - soft)]]) { const g = x.createLinearGradient(0, from, 0, to); g.addColorStop(0, 'black'); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.fillRect(0, Math.min(from, to), W, Math.abs(to - from)); } } cv.dataset.on = `${LEGS[k].id} ${got}`; };
  const share = () => { const r = sec.getBoundingClientRect(); return readShare(r.top, r.height, innerHeight); };
  const words = () => { const p = share(); if (cue) cue.classList.toggle('gone', p > 0.004); document.body.classList.toggle('infilm', sec.getBoundingClientRect().bottom > innerHeight * 0.98); };
  const tick = () => { raf = 0; at += (want - at) * 0.12; if (Math.abs(want - at) < 0.0002) at = want; paint(); if (at !== want) raf = requestAnimationFrame(tick); };
  const LEAD = 0.04, moved = () => { words(); const p = share(); if (p <= 0.0005 && opening) return; opening = 0; want = LEAD + p * (1 - LEAD); if (!raf) raf = requestAnimationFrame(tick); };
  const get = (k, i) => { const im = new Image(); im.decoding = 'async'; im.src = `${dir}/${LEGS[k].id}/${small ? 's' : 'l'}${String(i).padStart(3, '0')}.webp`; return im.decode().then(() => { pics[k][i] = im; }).catch(() => {}); };
  // first one picture of every leg (a few kB each), so no leg is ever black for want of a frame; then the legs in order
  const keys = LEGS.map((l, k) => [k, l.n >> 1]), queue = keys.slice(1).concat(LEGS.flatMap((l, k) => loadOrder(l.n).filter((i) => !small || i % 2 === 0 || i === l.n - 1).map((i) => [k, i]))); let busy = 0;
  let all = false; const isKey = (q) => keys.some((y) => y[0] === q[0] && y[1] === q[1]);
  const pull = () => { while (busy < 6 && queue.length) { const here = legAt(at).k, j = all ? Math.max(0, queue.findIndex((q) => q[0] >= here)) : queue.findIndex(isKey); if (j < 0) return; const [k, i] = queue.splice(j, 1)[0]; if (pics[k][i]) continue; busy++; get(k, i).then(() => { last = ''; paint(); }).finally(() => { busy--; pull(); }); } };
  // the five come before anything else on the line: on a slow one they are what keeps every leg from being black
  const pullKeys = () => pull();
  addEventListener('scroll', moved, { passive: true }); addEventListener('resize', () => { last = ''; paint(); moved(); }); words();
  // the film is asked for at the first scroll; a visitor who only looks at the top pays for the opening alone
  // the film is asked for at the first sign of a visitor going on (a wheel, a touch, a key, a scroll); one who only looks at the top pays for the opening and five small pictures
  const startAll = () => { if (all) return; all = true; pull(); }; if (scrollY > 2) { moved(); startAll(); return; }
  // a page fires scroll on its own as it loads: only a scroll that moved it counts
  for (const ev of ['wheel', 'touchstart', 'keydown']) addEventListener(ev, startAll, { once: true, passive: true }); const went = () => { if (scrollY > 2) { removeEventListener('scroll', went); startAll(); } }; addEventListener('scroll', went, { passive: true });
  const first = Math.floor(frameOf(LEGS[0], legAt(LEAD).u)) + 1;
  const open = () => Promise.all(Array.from({ length: first + 1 }, (_, i) => get(0, i))).then(() => { if (scrollY > 0 || !pics[0][0]) return; opening = 1; const t0 = performance.now(), go = (t) => { if (!opening) return; at = want = LEAD * ease(t - t0, 4200); want = LEAD; paint(); if (t - t0 < 4200) requestAnimationFrame(go); }; requestAnimationFrame(go); });
  const ready = () => { pullKeys(); open(); };
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready);
}
/** The orbit you throw: drag from the planet and let go. Still until it is thrown; it rests when it leaves, falls in or is off the screen. */
function lab(box, reduced) {
  const cv = box.querySelector('canvas'), x = cv.getContext('2d'); let b = { x: 1, y: 0, vx: 0, vy: 1 }, trail = [], run = false, drag = null, vis = false, raf = 0, dpr = 1, W = 0, H = 0, S = 1;
  const css = getComputedStyle(box), ember = css.getPropertyValue('--ember').trim() || 'orange', atm = css.getPropertyValue('--atm').trim() || 'white';
  const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.width = Math.round(cv.clientWidth * dpr); H = cv.height = Math.round(cv.clientHeight * dpr); S = Math.min(W, H) / 4.2; draw(); };
  const path = (o, n) => { const pts = []; let q = { ...o }; for (let i = 0; i < n; i++) { q = step(q, 0.012); pts.push(q); if (Math.hypot(q.x, q.y) < 0.09 || Math.hypot(q.x, q.y) > 9) break; } return pts; };
  const line = (pts, colour, w, al) => { x.globalAlpha = al; x.strokeStyle = colour; x.lineWidth = w * dpr; x.beginPath(); pts.forEach((q, i) => (i ? x.lineTo(W / 2 + q.x * S, H / 2 - q.y * S) : x.moveTo(W / 2 + q.x * S, H / 2 - q.y * S))); x.stroke(); x.globalAlpha = 1; };
  const draw = () => { x.clearRect(0, 0, W, H); line(path(b, 900), atm, 1.2, 0.5); if (trail.length > 1) line(trail, 'white', 2.4, 0.9); const g = x.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, S * 0.55); g.addColorStop(0, 'white'); g.addColorStop(0.14, ember); g.addColorStop(1, 'transparent'); x.fillStyle = g; x.beginPath(); x.arc(W / 2, H / 2, S * 0.55, 0, 7); x.fill(); const px = W / 2 + b.x * S, py = H / 2 - b.y * S; if (!run) { x.strokeStyle = 'white'; x.globalAlpha = 0.8; x.lineWidth = 2 * dpr; x.beginPath(); x.moveTo(px, py); x.lineTo(px + b.vx * S * 0.5, py - b.vy * S * 0.5); x.stroke(); x.globalAlpha = 1; } x.fillStyle = atm; x.beginPath(); x.arc(px, py, 11 * dpr, 0, 7); x.fill(); };
  const tick = () => { raf = 0; if (!run || !vis) return; for (let i = 0; i < 3; i++) b = step(b, 0.006); trail.push({ x: b.x, y: b.y }); if (trail.length > 260) trail.shift(); const d = Math.hypot(b.x, b.y); if (d < 0.09 || d > 9) stop(); draw(); if (run) raf = requestAnimationFrame(tick); };
  const stop = () => { run = false; b = { x: 1, y: 0, vx: 0, vy: 1 }; trail = []; };
  const go = () => { if (reduced) { trail = path(b, 900); draw(); return; } run = true; if (!raf) raf = requestAnimationFrame(tick); };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) * dpr - W / 2) / S, y: (H / 2 - (e.clientY - r.top) * dpr) / S }; };
  cv.addEventListener('pointerdown', (e) => { const p = pos(e); if (Math.hypot(p.x - b.x, p.y - b.y) > 0.5 && Math.hypot(p.x - 1, p.y) > 0.5) return; run = false; trail = []; b = { x: 1, y: 0, vx: 0, vy: 0 }; drag = p; cv.dataset.throws = Number(cv.dataset.throws || 0); cv.setPointerCapture(e.pointerId); cv.classList.add('held'); draw(); });
  cv.addEventListener('pointermove', (e) => { if (!drag) return; const p = pos(e); b.vx = clamp((p.x - b.x) * 2, -2, 2); b.vy = clamp((p.y - b.y) * 2, -2, 2); draw(); });
  // a finger on the planet throws it, whichever way it moves; anywhere else it scrolls the page
  cv.addEventListener('touchstart', (e) => { const p = pos(e.touches[0]); if (e.touches.length === 1 && (Math.hypot(p.x - b.x, p.y - b.y) <= 0.5 || Math.hypot(p.x - 1, p.y) <= 0.5)) e.preventDefault(); }, { passive: false });
  const up = () => { if (!drag) return; drag = null; cv.classList.remove('held'); if (Math.hypot(b.vx, b.vy) < 0.05) b = { x: 1, y: 0, vx: 0, vy: 1 }; cv.dataset.throws = Number(cv.dataset.throws || 0) + 1; go(); };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  box.querySelectorAll('[data-throw]').forEach((el) => el.addEventListener('click', () => { run = false; trail = []; b = { x: 1, y: 0, vx: 0, vy: Number(el.dataset.throw) }; go(); }));
  new IntersectionObserver((es) => { vis = es[0].isIntersecting; if (vis && run && !raf) raf = requestAnimationFrame(tick); }, { threshold: 0.2 }).observe(cv); addEventListener('resize', size); size();
}
/** The Sound button (#675): sound.js and its AudioContext are made on the first press, never before. */
export function soundButton(btn, reduced, load = () => import('./sound.js')) { if (!btn || !(window.AudioContext || window.webkitAudioContext)) return; btn.hidden = false; const first = () => { btn.removeEventListener('click', first); load().then((m) => m.wire(btn, window.AudioContext || window.webkitAudioContext, reduced)); }; btn.addEventListener('click', first); }
export function start() { const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches; soundButton(document.querySelector('[data-sound]'), reduced); document.querySelectorAll('[data-legs]').forEach((s) => legs(s, reduced)); document.querySelectorAll('[data-orbit]').forEach((s) => lab(s, reduced)); }
// the platform (accounts, the guide's character, the cookie notice) comes after the first paint, by the kit sites' door (hello has no
// map bridge; platform.js defines window.sr itself): only on our own hosts and never with ?sr-noplatform, as CONTRACT.md "Hosts" says
export const PLATFORM = 'https://account.spaceradar.ai/v1/platform.js';
export function platformAllowed(loc) { const h = String(loc.hostname || ''); return (h === 'spaceradar.ai' || h.endsWith('.spaceradar.ai')) && !/[?&]sr-noplatform(?:[=&]|$)/.test(String(loc.search || '')); }
const platform = () => { if (!platformAllowed(location) || document.querySelector(`script[src="${PLATFORM}"]`)) return; const s = document.createElement('script'); s.src = PLATFORM; s.async = true; s.onerror = () => console.warn('the platform did not load'); document.head.append(s); };
if (typeof document !== 'undefined') { start(); const later = () => ('requestIdleCallback' in window ? requestIdleCallback(platform, { timeout: 3000 }) : setTimeout(platform, 600)); if (document.readyState === 'complete') later(); else addEventListener('load', later); }
