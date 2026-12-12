// Runs before the page: timestamps for the first-pass card's chain, and every long task from the start.
(() => {
  const M = (window.__cm = { ev: {}, long: [] });
  const at = () => Math.round(performance.now());
  for (const e of ['sr:layers-ready', 'sr:opening-end', 'sr:later-layers', 'sr:trips-loaded']) addEventListener(e, () => { if (!(e in M.ev)) M.ev[e] = at(); });
  try { new PerformanceObserver((l) => { for (const x of l.getEntries()) M.long.push([Math.round(x.startTime), Math.round(x.duration)]); }).observe({ type: 'longtask', buffered: true }); } catch (e) {}
  const poll = setInterval(() => {
    if (window.__srFirstVisitOver && !M.ev.firstVisitOver) M.ev.firstVisitOver = at();
    if (!M.ev.welcome && document.querySelector('.sr-welcome')) M.ev.welcome = at();
    if (!M.ev.card && document.querySelector('.sr-welcome__pass')) { M.ev.card = at(); clearInterval(poll); }
  }, 50);
})();
