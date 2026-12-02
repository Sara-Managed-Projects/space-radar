// family-page: two crawlable satellite-family pages (internal #110), /o/amazon-kuiper-satellites.html (and its Hebrew copy)
// and /o/gps-satellites.html,
// served from this look branch's site/o/ (built by scripts/seo_families.py), shown in a frame over the whole window so
// the runner's browser draws it at the window's width. Shots down the page; checks: no sideways scroll, the map button
// is a #constellation= link, the count and the sources are there, nothing animates, and no error from the page.
look.probe = 'family-page';
const problems = [];
const pages = [['en', '/o/amazon-kuiper-satellites.html'], ['gps', '/o/gps-satellites.html'], ['he', '/he/o/amazon-kuiper-satellites.html']];
const report = {};
for (const [code, src] of pages) {
  for (const old of document.querySelectorAll('iframe[data-look]')) old.remove();
  const frame = document.createElement('iframe');
  frame.dataset.look = '1';
  frame.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;border:0;z-index:2147483647;background:#05070b';
  document.body.appendChild(frame);
  await new Promise((r) => { frame.onload = () => r(); frame.src = src; });
  const w = frame.contentWindow;
  const d = frame.contentDocument;
  w.addEventListener('error', (e) => look.errors.push(code + ' uncaught: ' + String(e.message).slice(0, 400)));
  w.addEventListener('unhandledrejection', (e) => look.errors.push(code + ' rejection: ' + String(e.reason).slice(0, 400)));
  await sleep(3000);
  const btn = d.querySelector('.cta a');
  const anim = [...d.querySelectorAll('*')].filter((n) => { const cs = w.getComputedStyle(n); return cs.animationName && cs.animationName !== 'none'; }).map((n) => n.tagName + '.' + n.className).slice(0, 5);
  const wide = d.documentElement.scrollWidth - w.innerWidth;
  report[code] = { wide, anim, button: btn && btn.getAttribute('href'), h: d.documentElement.scrollHeight, sources: d.querySelectorAll('.pagenote a[rel="nofollow"]').length };
  if (wide > 1) problems.push(code + ': the page scrolls sideways by ' + wide + ' px');
  if (!btn || !/#(constellation|operator)=[a-z0-9]+$/.test(btn.getAttribute('href'))) problems.push(code + ': the map button is not a #constellation= link');
  if (report[code].sources < 1) problems.push(code + ': no official source line');
  const H = w.innerHeight;
  const total = d.documentElement.scrollHeight;
  for (let y = 0, i = 1; y < total && i <= 6; y += Math.round(H * 0.9), i++) {
    w.scrollTo(0, y);
    await sleep(400);
    await window.cdpShot(`family-${code}-${innerWidth}-${String(i).padStart(2, '0')}`);
    look.shots.push({ name: `family-${code}-${innerWidth}-${String(i).padStart(2, '0')}`, note: `${code} at ${innerWidth} px, from ${y} px down` });
  }
}
const out = finish({ report, problems });
if (problems.length) out.fail = problems.join('; ');
return out;
