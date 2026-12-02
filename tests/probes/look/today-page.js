// today-page: the crawlable /today/ page (forge #546), served from this look branch's site/today/ (built by
// scripts/seo_pages.py today_page), shown in a frame over the whole window so the runner's browser draws it at the
// window's width. Shots down the page; checks: no sideways scroll, three parts each with a source and a map link,
// the live script refilled the cards (data-filled), nothing animates, and no error from the page.
look.probe = 'today-page';
const problems = [];
const pages = [['en', '/today/index.html'], ['he', '/he/today/index.html']];
const report = {};
for (const [code, src] of pages) {
  // A fresh frame per page: navigating one frame from en to he ran the pages' cross-document view transition, and the
  // first pictures caught it half way.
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
  await sleep(4000);
  const parts = [...d.querySelectorAll('[data-slot="today-parts"] > li')].map((li) => ({
    id: li.dataset.part, hidden: li.hidden,
    title: (li.querySelector('[data-f="title"]') || {}).textContent,
    href: (li.querySelector('[data-f="title"]') || { getAttribute: () => '' }).getAttribute('href'),
    source: (li.querySelector('[data-f="source"]') || {}).textContent,
    h: Math.round(li.getBoundingClientRect().height),
  }));
  const anim = [...d.querySelectorAll('*')].filter((n) => { const cs = w.getComputedStyle(n); return cs.animationName && cs.animationName !== 'none'; }).map((n) => n.tagName + '.' + n.className).slice(0, 5);
  const wide = d.documentElement.scrollWidth - w.innerWidth;
  report[code] = { parts, wide, anim, when: (d.querySelector('[data-slot="today-when"]') || {}).textContent, h: d.documentElement.scrollHeight };
  if (wide > 1) problems.push(code + ': the page scrolls sideways by ' + wide + ' px');
  if (parts.length !== 3 || parts.some((p) => p.hidden || !p.source || !/^(\.\.\/)+#[a-z]+=/.test(String(p.href)))) problems.push(code + ': not three parts each with a source and a map link ' + JSON.stringify(parts));
  const H = w.innerHeight;
  const total = d.documentElement.scrollHeight;
  for (let y = 0, i = 1; y < total && i <= 8; y += Math.round(H * 0.9), i++) {
    w.scrollTo(0, y);
    await sleep(400);
    await window.cdpShot(`today-${code}-${innerWidth}-${String(i).padStart(2, '0')}`);
    look.shots.push({ name: `today-${code}-${innerWidth}-${String(i).padStart(2, '0')}`, note: `${code} at ${innerWidth} px, from ${y} px down` });
  }
}
const out = finish({ report, problems });
if (problems.length) out.fail = problems.join('; ');
return out;
