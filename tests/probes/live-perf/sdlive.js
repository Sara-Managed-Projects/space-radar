// The live tree builder with and without Save-Data (cdp.mjs --save-data): bytes and models by 25 s, the chip, a picture.
const t0 = performance.now();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let chipAt = null, canvasAt = null;
while (performance.now() - t0 < 25000) {
  if (canvasAt === null && document.querySelector('canvas')) canvasAt = Math.round(performance.now());
  const chip = [...document.querySelectorAll('.ui-chip')].find((c) => /spacecraft|Raumfahrzeug|engins|naves/i.test(c.textContent || ''));
  if (chipAt === null && chip && chip.getBoundingClientRect().height) chipAt = Math.round(performance.now());
  await sleep(100);
}
const res = performance.getEntriesByType('resource');
const glb = res.filter((r) => /\.glb(\?|$)/.test(r.name));
const chip = [...document.querySelectorAll('.ui-chip')].find((c) => /spacecraft/i.test(c.textContent || ''));
await cdpShot('tree');
const lt = performance.getEntriesByType('longtask') || [];
return {
  saveData: !!(navigator.connection && navigator.connection.saveData),
  kb25s: Math.round(res.reduce((t, r) => t + (r.transferSize || 0), 0) / 1024),
  glb: glb.length, glbKb: Math.round(glb.reduce((t, r) => t + (r.transferSize || 0), 0) / 1024),
  lastGlbEnd: glb.length ? Math.round(Math.max(...glb.map((r) => r.responseEnd))) : null,
  canvasAt, chipAt,
  chip: chip ? { text: chip.textContent.trim(), h: Math.round(chip.getBoundingClientRect().height) } : null,
  loadEnd: Math.round(performance.getEntriesByType('navigation')[0].loadEventEnd),
};
