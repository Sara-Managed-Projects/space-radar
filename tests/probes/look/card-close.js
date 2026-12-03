// card-close: the docked card's close (.ui-close.sr-card__close) never lies over another control, at any scroll of the card.
// Seen at 390 x 844 (html.sr-phone): with the card's content scrolled (after "Compare dates" on an Earth event, which
// scrolls its panel into view), the x floated over the content and sat on the corner of the card's heart button.
// For two cards -- an Earth event from the live operations view, and the ISS -- it first writes down what places the
// close (its containing block, the element that scrolls, whether the x stays put while the content moves), then, at the
// card's top, its middle, its end, with the action row at the top of the scrolling box, and every 8 px in between,
// holds (a `fail` otherwise): the close's box meets no other button, link, field or tab that a visitor can see; the
// close is the topmost thing at its own centre; it is at least 44 x 44 on a phone; it is wholly on the screen.
// The sheet's handle band is not counted: it is the band the "< back" crumb and the close are both seated on.
// Run after the prelude: `gh workflow run look.yml -f probe=card-close -f ref=<branch> [-f mobile=true]`.
look.probe = 'card-close';
const out = { took: [], cards: {}, checks: [] };
const fails = [];
const phone = document.documentElement.classList.contains('sr-phone');
const settle = (ms = 1200) => sleep(ms);
const visible = (sel, root = document) => { const e = root.querySelector(sel); return !!e && !e.hidden && e.getClientRects().length > 0; };
const snap = async (name, note) => { await shot(name, note); out.took.push(name); };
const R = (r) => r && { x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) };
const who = (n) => n ? `${n.tagName.toLowerCase()}.${String(n.className || '').trim().split(/\s+/).slice(0, 2).join('.')}${n.getAttribute('aria-label') ? `[${n.getAttribute('aria-label').slice(0, 24)}]` : n.dataset && n.dataset.action ? `[${n.dataset.action}]` : ''}` : 'none';
const sheet = () => (sr.shell && sr.shell.sheet && sr.shell.sheet()) || null;
// Set the sheet's height and wait until the handle is where that height puts it (the card's flight can hold the sheet
// back for some seconds: a fixed wait measured the event card one height behind its picture), then until it is still.
const toDetent = async (d) => {
  const s = sheet(); if (!(phone && s && s.set)) return;
  const handle = document.querySelector('.sr-sheet__handle');
  const there = () => { const y = handle.getBoundingClientRect().top; return d === 'full' ? y < 140 : d === 'half' ? y > 200 && y < innerHeight - 160 : y >= innerHeight - 160; };
  for (let k = 0; k < 4 && !(handle && there()); k++) { s.set(d); await until(() => !handle || there(), 6000, 250); }
  let last = NaN;
  await until(() => { const c = document.querySelector('.sr-card__close'); const y = Math.round((handle ? handle.getBoundingClientRect().top : 0) + (c ? c.getBoundingClientRect().top * 1000 : 0)); const still = y === last; last = y; return still; }, 6000, 300);
  out.detents = (out.detents || []).concat(`${d}: handle at ${handle ? Math.round(handle.getBoundingClientRect().top) : '-'}`);
  await sleep(300);
};

const CONTROLS = 'button, a[href], input, select, textarea, summary, [role="button"], [role="tab"], [role="slider"], [role="switch"], [tabindex]:not([tabindex="-1"])';
/** The part of `n` a visitor can see: its box cut by every ancestor that clips. */
function seen(n) {
  if (!n || n.closest('[hidden], [inert]') || !n.getClientRects().length) return null;
  const cs = getComputedStyle(n);
  if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) return null;
  let { left, top, right, bottom } = n.getBoundingClientRect();
  // A box clips only what it contains: an absolutely placed thing is clipped by its containing block and the boxes round
  // that, not by a scrolling box it sits in the markup of (the docked card's close is placed against the view, outside
  // the card's scrolling slot). One level of that is enough here.
  const cb = cs.position === 'absolute' ? n.offsetParent : cs.position === 'fixed' ? document.documentElement : null;
  for (let p = n.parentElement; p && p !== document.documentElement; p = p.parentElement) {
    const ps = getComputedStyle(p);
    if (Number(ps.opacity) === 0 || ps.visibility === 'hidden') return null;
    if (cb && p !== cb && cb.contains(p)) continue;
    if (ps.overflowX !== 'visible' || ps.overflowY !== 'visible') {
      const q = p.getBoundingClientRect();
      left = Math.max(left, q.left); top = Math.max(top, q.top); right = Math.min(right, q.right); bottom = Math.min(bottom, q.bottom);
    }
  }
  left = Math.max(left, 0); top = Math.max(top, 0); right = Math.min(right, innerWidth); bottom = Math.min(bottom, innerHeight);
  return right - left > 1 && bottom - top > 1 ? { left, top, right, bottom } : null;
}
const meet = (a, b) => { const w = Math.min(a.right, b.right) - Math.max(a.left, b.left); const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return w > 1 && h > 1 ? { w, h, cx: (Math.max(a.left, b.left) + Math.min(a.right, b.right)) / 2, cy: (Math.max(a.top, b.top) + Math.min(a.bottom, b.bottom)) / 2 } : null; };

/** One check of the close where the card is now. Returns the problems (not pushed: the sweep collects them). */
function hold(where) {
  const close = document.querySelector('.sr-side__card .sr-card.is-docked .sr-card__close') || document.querySelector('.sr-card .sr-card__close');
  if (!close) return [`${where}: no close`];
  const box = close.getBoundingClientRect();
  const probs = [];
  if (phone && (box.width < 44 - 0.5 || box.height < 44 - 0.5)) probs.push(`${where}: the close is ${Math.round(box.width)} x ${Math.round(box.height)}, under 44`);
  if (box.left < 0 || box.top < 0 || box.right > innerWidth || box.bottom > innerHeight) probs.push(`${where}: the close is off the screen ${JSON.stringify(R(box))}`);
  const mine = seen(close);
  if (!mine) { probs.push(`${where}: the close is not seen`); return probs; }
  const top = document.elementFromPoint((box.left + box.right) / 2, (box.top + box.bottom) / 2);
  if (!top || !(close === top || close.contains(top))) probs.push(`${where}: at the close's centre is ${who(top)}`);
  const sheetEl = close.closest('#sr-side, .sr-side');
  for (const n of document.querySelectorAll(CONTROLS)) {
    if (n === close || n.contains(close) || close.contains(n) || n.classList.contains('sr-sheet__handle')) continue;
    const r = seen(n);
    if (!r) continue;
    const m = meet(mine, r);
    if (!m) continue;
    // Out of the sheet, a control only counts when it shows there (the sheet at full covers the map's own buttons).
    if (!(sheetEl && sheetEl.contains(n))) { const h = document.elementFromPoint(m.cx, m.cy); if (!(h && (h === n || n.contains(h)))) continue; }
    probs.push(`${where}: the close ${JSON.stringify(R(box))} lies over ${who(n)} ${JSON.stringify(R(n.getBoundingClientRect()))} by ${Math.round(m.w)} x ${Math.round(m.h)}`);
  }
  return probs;
}

/** What places the close: its containing block, the scrolling box, and whether the x moves with the content. */
function anatomy() {
  const close = document.querySelector('.sr-side__card .sr-card.is-docked .sr-card__close') || document.querySelector('.sr-card .sr-card__close');
  if (!close) return null;
  let scroller = close.parentElement;
  while (scroller && !(/(auto|scroll|hidden)/.test(getComputedStyle(scroller).overflowY) && scroller.scrollHeight > scroller.clientHeight + 1)) scroller = scroller.parentElement;
  const cs = getComputedStyle(close);
  const a = { position: cs.position, top: cs.top, right: cs.right, left: cs.left, containingBlock: who(close.offsetParent), scroller: who(scroller), scrollRange: scroller ? scroller.scrollHeight - scroller.clientHeight : 0, closeAtRest: R(close.getBoundingClientRect()) };
  if (scroller) {
    const head = close.closest('.sr-card').querySelector('.sr-card__header');
    const was = scroller.scrollTop;
    const h0 = head.getBoundingClientRect().top; const c0 = close.getBoundingClientRect().top;
    scroller.scrollTop = was + 120;
    const moved = scroller.scrollTop - was;
    const h1 = head.getBoundingClientRect().top; const c1 = close.getBoundingClientRect().top;
    scroller.scrollTop = was;
    a.scrolledBy = moved; a.headerMoved = Math.round(h1 - h0); a.closeMoved = Math.round(c1 - c0);
    a.behaviour = moved < 1 ? 'nothing to scroll' : Math.abs(c1 - c0) < 1 ? 'stays put (floats over the scrolling content)' : 'scrolls with the header';
  }
  const bar = document.querySelector('.sr-side__card > .sr-side__bar');
  if (bar) a.backBar = R(bar.getBoundingClientRect());
  const handle = document.querySelector('.sr-sheet__handle');
  if (handle && handle.getClientRects().length) a.handleBand = R(handle.getBoundingClientRect());
  return { a, scroller };
}

/** The card's walk: anatomy, pictures at the top, the middle, the action row at the slot's top and the end, and a sweep. */
async function walk(name) {
  const card = { };
  out.cards[name] = card;
  await toDetent('full');
  const an = anatomy();
  if (!an) { fails.push(`${name}: no docked card`); return; }
  card.anatomy = an.a;
  const sc = an.scroller;
  const at = async (label, y, picture = true) => {
    if (sc) { sc.scrollTop = y; await sleep(picture ? 600 : 60); }
    const p = hold(`${name} ${label}`);
    out.checks.push({ where: `${name} ${label}`, scrollTop: sc ? Math.round(sc.scrollTop) : 0, ok: !p.length });
    fails.push(...p);
    if (picture) await snap(`${name}-${label}`, `${name}: ${label}${p.length ? ' -- ' + p[0] : ''}`);
  };
  await at('top', 0);
  if (sc) {
    const max = sc.scrollHeight - sc.clientHeight;
    const actions = sc.querySelector('.sr-card__actions');
    if (actions) {
      // The moment of the bug: the action row has just slid up to where the x is.
      const y = actions.getBoundingClientRect().top - sc.getBoundingClientRect().top + sc.scrollTop - 8;
      await at('actions-up', Math.max(0, Math.min(max, y)));
    }
    await at('middle', Math.round(max / 2));
    await at('end', max);
    const seenBefore = fails.length;
    for (let y = 0; y <= max; y += 8) await at(`sweep-${y}`, y, false);
    card.sweepFails = fails.length - seenBefore;
    sc.scrollTop = 0;
  }
  // The sheet at half: what a visitor sees first.
  if (phone) { await toDetent('half'); const p = hold(`${name} half`); fails.push(...p); await snap(`${name}-half`, `${name}: the sheet at half`); await toDetent('full'); }
}

const away = document.querySelector('[data-entrance="explore"]') || document.querySelector('.sr-welcome .ui-btn, .sr-welcome button');
if (away) away.click();
await settle(1500);

// 1. AN EARTH EVENT, from the live operations view's Earth tab (a fire if NASA's list has one).
out.seenDoor = await until(() => visible('button[data-ops="events"]') || visible('button[data-ops="state"]'), 90000);
const door = document.querySelector('button[data-ops="events"]') || document.querySelector('button[data-ops="state"]');
if (door) door.click();
await settle(1500);
const tabBtn = document.getElementById('sr-ops-tab-events');
if (tabBtn) tabBtn.click();
out.seenEvents = await until(() => visible('.sr-ops__eventlist .sr-list__row'), 60000);
await settle(1000);
const rows = [...document.querySelectorAll('.sr-ops__eventlist .ui-row')];
const fire = rows.find((r) => /fire/i.test(r.textContent)) || rows[0];
if (fire) { out.event = fire.textContent.replace(/\s+/g, ' ').slice(0, 100); fire.click(); await settle(9000); }
if (fire && await until(() => visible('.sr-card.is-docked .sr-card__close'), 20000)) {
  await walk('event');
  // "Compare dates" where the card has it (forge #563): the press scrolls its panel into view.
  const tile = document.querySelector('[data-focus="event-compare"]');
  if (tile) {
    tile.click();
    await until(() => visible('.sr-card__evcmp .sr-evcmp'), 20000);
    await settle(4000);
    const p = hold('event compare'); fails.push(...p);
    out.checks.push({ where: 'event compare', ok: !p.length });
    await snap('event-compare', 'event: after Compare dates');
  } else out.compare = 'no Compare dates on this ref';
} else fails.push('the Earth event card did not open');

// 2. AN ORDINARY OBJECT: the ISS.
if (await go('sat-25544', '', 7000)) {
  if (await until(() => visible('.sr-card.is-docked .sr-card__close') || visible('.sr-card .sr-card__close'), 20000)) await walk('iss');
  else fails.push('the ISS card did not open');
}

out.failCount = fails.length;
if (fails.length) out.fail = [...new Set(fails)].slice(0, 12).join('; ') + (fails.length > 12 ? `; and ${fails.length - 12} more` : '');
return finish(out);
