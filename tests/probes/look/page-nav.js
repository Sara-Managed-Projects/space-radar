// page-nav: the kit header's cross-site nav and the footer's sites row on a kit page: each label once, one marked current.
look.probe = 'page-nav';
const out = { url: location.href };
const nav = document.querySelector('nav.xnav');
out.nav = nav ? [...nav.querySelectorAll('a')].map((a) => a.textContent.trim()) : null;
out.current = nav ? nav.querySelectorAll('[aria-current]').length : 0;
const row = document.querySelector('nav.foot__sites');
out.row = row ? [...row.querySelectorAll('a')].map((a) => a.textContent.trim()) : null;
const dup = (l) => (l || []).filter((x, i) => l.indexOf(x) !== i);
out.dupNav = dup(out.nav); out.dupRow = dup(out.row);
const menu = document.querySelector('.top button[aria-expanded], .top__menu, .top .burger');
await shot('nav-1-header', 'the header at the top of the page');
if (menu && getComputedStyle(menu).display !== 'none') { menu.click(); await sleep(600); out.menuOpened = true; await shot('nav-2-menu', 'the header menu opened'); }
if (row) { row.scrollIntoView({ block: 'center' }); await sleep(400); await shot('nav-3-footer', 'the footer sites row'); }
if (out.dupNav.length || out.dupRow.length) out.fail = 'duplicate site links: ' + JSON.stringify({ nav: out.dupNav, row: out.dupRow });
else if (out.current !== 1) out.fail = `${out.current} links marked current`;
return finish(out);
