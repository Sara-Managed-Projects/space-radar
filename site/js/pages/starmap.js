// pages/starmap.js -- draws /star-map/ from the page's own table (scripts/seo_starmap.py). No words, no fetch, no library.
// Pure (tests/test_starmap.mjs): project(p, turn, tilt) -> [x, y, depth], in light-years. turn and tilt in radians; tilt 0 is from the side.
export function project([x, y, z], turn, tilt) {
  const a = x * Math.cos(turn) - y * Math.sin(turn), b = x * Math.sin(turn) + y * Math.cos(turn);
  return [a, z * Math.cos(tilt) + b * Math.sin(tilt), b * Math.cos(tilt) - z * Math.sin(tilt)];
}
/** Labels that do not collide: the first asked for (the nearest star) wins its place. boxes: [x, y, w, h]. */
export function place(boxes) {
  const kept = [];
  return boxes.map((b) => { const ok = kept.every((k) => b[0] + b[2] < k[0] || k[0] + k[2] < b[0] || b[1] + b[3] < k[1] || k[1] + k[3] < b[1]); if (ok) kept.push(b); return ok; });
}
export function boot(doc = document) {
  const cv = doc.getElementById('starmap'), table = doc.getElementById('starmap-table'), turn = doc.getElementById('starmap-turn'), tilt = doc.getElementById('starmap-tilt');
  if (!cv || !table || !turn || !tilt) return;
  const css = getComputedStyle(doc.documentElement), tok = (n) => css.getPropertyValue(n).trim();
  const C = { tx: tok('--tx'), dim: tok('--dim'), line: tok('--line'), ember: tok('--ember'), atm: tok('--atm') };
  const stars = [...table.tBodies[0].rows].map((r) => ({ p: ['x', 'y', 'z'].map((k) => Number(r.dataset[k])), name: r.cells[0].textContent }));
  const draw = () => {
    const k = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return;
    cv.width = W * k; cv.height = H * k; const x = cv.getContext('2d'); x.scale(k, k); x.clearRect(0, 0, W, H);
    const t = Number(turn.value) * Math.PI / 180, e = Number(tilt.value) * Math.PI / 180, S = Math.min(W, H) / 25;
    const at = (p) => { const [a, b, d] = project(p, t, e); return [W / 2 + a * S, H / 2 - b * S, d]; };
    x.strokeStyle = C.line; x.lineWidth = 1;
    for (const r of [5, 10]) { x.beginPath(); for (let i = 0; i <= 96; i++) { const q = at([r * Math.cos(i * Math.PI / 48), r * Math.sin(i * Math.PI / 48), 0]); if (i) x.lineTo(q[0], q[1]); else x.moveTo(q[0], q[1]); } x.stroke(); }
    const dots = stars.map((s) => ({ ...s, q: at(s.p), f: at([s.p[0], s.p[1], 0]) }));
    for (const s of [...dots].sort((a, b) => b.q[2] - a.q[2])) {
      x.strokeStyle = s.p[2] < 0 ? C.dim : C.atm; x.globalAlpha = 0.7; x.beginPath(); x.moveTo(s.f[0], s.f[1]); x.lineTo(s.q[0], s.q[1]); x.stroke(); x.globalAlpha = 1;
      const sun = s === dots[0] || !s.p.some(Boolean); x.fillStyle = sun ? C.ember : C.tx; x.beginPath(); x.arc(s.q[0], s.q[1], sun ? 6 : 4, 0, 7); x.fill();
    }
    x.font = `13px ${tok('--sans') || 'sans-serif'}`; x.direction = 'ltr'; x.textAlign = 'left'; x.fillStyle = C.tx;
    const boxes = dots.map((s) => [Math.min(W - x.measureText(s.name).width - 4, Math.max(4, s.q[0] + 8)), s.q[1] - 8, x.measureText(s.name).width, 16]);
    place(boxes).forEach((ok, i) => { if (ok) x.fillText(dots[i].name, boxes[i][0], boxes[i][1] + 12); });
  };
  turn.addEventListener('input', draw); tilt.addEventListener('input', draw); new ResizeObserver(draw).observe(cv);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(draw); draw();
}
if (typeof document !== 'undefined') boot();
