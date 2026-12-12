// ui/sharesheet.js -- the one share sheet: the postcard, the link and the text (spec 0061 task 8).
//
// Never at boot. ui/share.js imports this on the first Share, from the rail (P), the card or the
// trip bar, and every caller reaches it through ctx.share.open({ record, trip, opener }) (that
// file's header is the contract).
//
// Contract: createShareSheet(ctx) -> { open(opts), close(), isOpen(), state() }
// Also exported, pure, for tests/test_sharesheet.mjs:
//   shareText(parts, network)        the post, within the network's length, the link last
//   xLength(text)                    a post's length as X counts it
//   excerptOf(extract, max)          the "About it": whole sentences, at most `max` characters
//   wikiTitleOf(record)              the record's English Wikipedia article, or null
//   objectPageUrl(record, pages, base)  the object's own page, else the app at `#at=<id>` (ui/objectpage.js)
//   networkUrl(network, parts), mailtoUrl(subject, body), NETWORKS, LIMITS
//   wholeRowHeight(feet, opts)       the phone sheet's half: a height that ends on a whole row
//
// WHY. The maintainer, 2026-10-01: "share the jpeg image postcard in social medias (with the link to object
// if selected) and text (wiki information of object) - so full post, postcard, link and full text
// nicely formatted, also option to send by email". So the sheet shows the three things a post is
// made of and lets each go wherever the visitor wants:
//
//   THE PICTURE is the print postcard (ui/printcompose.js makePostcard): the scene drawn again at
//   6 x 4 in and 300 dpi, captioned, with the selection's brackets and tag when there is one. It
//   is made once, when the sheet opens, and the same bytes are the preview, the JPEG, the PDF and
//   the file handed to the device's share; a second render could show a different instant.
//
//   THE LINK is the object's own page (`/o/<slug>.html`, scripts/build_seo.py) when it has one and
//   the view is live, because a link preview on X, WhatsApp or Telegram runs no JavaScript and
//   reads that page's own title and picture. A moment that is not now, a trip and everything
//   without a page get the app's link for the view (ui/share.js shareUrl), which reopens it.
//
//   THE TEXT is the card's words, never new ones: the name and the first sentence (ui/cards.js
//   cardWords), then a short "About it" from the record's Wikipedia summary with the licence's
//   attribution, then the link, last, where every network expects it. X counts a link as 23 and
//   allows 280, so a post for X drops the excerpt before it cuts the sentence.
//
// THE NETWORK IS TOUCHED ONLY ON OPEN. The Wikipedia summary (`credentials: 'omit'`, no header
// that would need a preflight) and the object-page index are fetched when the sheet opens, each
// once per record or once per visit, and each gives up after a few seconds without a word: the
// sheet is whole without them. The networks' own pages are plain links; nothing of theirs loads
// until one is clicked, and no SDK, pixel or tracking parameter is ever added.
//
// ON A PHONE it is the phone's one sheet (ui/sheet.js), with two heights and a dismiss: it opens at
// half, so the picture and the first actions are up and the selection is still on screen above
// them (scene/viewshift.js counts it), a drag or the handle takes it to full, and a drag down
// from half closes it, as × and Escape do (spec 0061 task 3).
//
// On a phone the sheet is the only thing up (internal #371): the card's sheet under it is hidden
// while it is open (`sr-sharing` on <html>, css/share.css), so its ember action is neither a second
// primary nor an orange smear through this sheet's glass; and "half" is not 48 % of the window
// whatever falls there but the nearest height that ends on a whole row (wholeRowHeight), so no
// row is cut by the sheet's lower edge.
//
// TWO MORE ACTIONS, last (public #288, #439): Photo mode hands over to ui/photomode.js, imported on
// that press, and Embed copies the <iframe> for this view (ui/embed.js embedSnippet). The post's
// words sit under a row that opens in place, closed at first: with them shut the sheet fits a
// 1440 x 900 window without scrolling (internal #202).
//
// EMAIL is a mailto: link with the subject and the text. A mailto: cannot carry a file, and the
// sheet says so in one line: the picture goes by Share (where the device can attach it) or by
// downloading it first.

import { COPY, t } from '../copy/en.js';
import '../copy/en.later.js';
import { cardWords } from './cards.js';
import { shareUrl, shareState, tripWords, appBase, toast } from './share.js';
import { camValue } from './urlstate.js';
import { sr } from './platform-bridge.js';
import { makePostcard, pdfFromJpeg, saveBlob } from './printcompose.js';
import { createSheet, sheetHeights } from './sheet.js';
import { embedSnippet, embedState, embedUrl, fullUrl } from './embed.js';
import '../copy/en.embedtab.js'; // the words of the Embed tab (COPY.embedTab)
import { objectPages, objectPageUrl, PAGES_INDEX } from './objectpage.js';
// 0077 W3-e: begin
import { PRESET_IDS, presetOf, applyPhotoPreset } from './photopresets.js';
import '../copy/en.w3e.js'; // the words of the two rows
// 0077 W3-e: end
import '../copy/en.make.js'; // b200-f5-make: the words of Flight path, Record, Dome and 360
import { toolSlot } from './toolslot.js';
import { safeOn, onSafe } from '../data/safe.js';

export { objectPageUrl, PAGES_INDEX };
// The record's article moved to data/wikititles.js (forge #151): the card's Wikipedia block reads it too, without this sheet.
import { wikiTitleOf } from '../data/wikititles.js';
export { wikiTitleOf };

const SVG_NS = 'http://www.w3.org/2000/svg';
const WIKI_REST = 'https://en.wikipedia.org/api/rest_v1/page/summary/';
const WIKI_TIMEOUT_MS = 8000;
export const EXCERPT_MAX = 280;

// ------------------------------------------------------------------------------- the words

/** The networks the sheet links to, in the order they are shown. */
export const NETWORKS = ['x', 'facebook', 'linkedin', 'whatsapp', 'telegram', 'reddit'];

/**
 * How long a post may be, per place it goes. X: 280, a link counted as 23 whatever its length
 * (its t.co wrapping), and characters outside Latin and general punctuation counted twice
 * (xLength). Reddit: a title of 300. The rest are long; email and the clipboard are held to a size
 * a mailto: URL survives in every mail client (about 2 000 characters once encoded).
 */
export const LIMITS = {
  x: { max: 280, link: 23, weigh: 'x' },
  reddit: { max: 300 },
  telegram: { max: 4096 },
  whatsapp: { max: 4096 },
  email: { max: 1500 },
  copy: { max: 4096 },
  share: { max: 4096 },
};

/**
 * A post's length as X counts it (twitter-text v3): code points in Latin, general punctuation and
 * a few spaces weigh 1, everything else 2. The card's numbers use U+202F between thousands, which
 * X counts as 2.
 */
export function xLength(text) {
  let n = 0;
  for (const ch of String(text || '')) {
    const c = ch.codePointAt(0);
    const light = c <= 4351 || (c >= 8192 && c <= 8205) || (c >= 8208 && c <= 8223) || (c >= 8242 && c <= 8247);
    n += light ? 1 : 2;
  }
  return n;
}

const ELL = '…';

/** `text` cut at a word to fit `room` by `len`, with an ellipsis; '' when not even a word fits. */
function clip(text, room, len) {
  const s = String(text || '');
  if (len(s) <= room) return s;
  const words = s.split(' ');
  while (words.length > 1) {
    words.pop();
    const out = words.join(' ').replace(/[\s,;:.–—-]+$/, '') + ELL;
    if (len(out) <= room) return out;
  }
  return '';
}

/** Does `line` open with `name` (or "The <name>")? */
function namedIn(name, line) {
  const n = String(name || '').toLowerCase().replace(/^the /, '');
  const l = String(line || '').toLowerCase().replace(/^the /, '');
  return !!n && l.startsWith(n);
}

/**
 * The post for `network`, as plain text with blank lines between blocks:
 *
 *   <name>                       (left out when the sentence opens with it)
 *   <the card's sentence>
 *
 *   <the excerpt>
 *   <attribution>
 *
 *   <link>
 *
 * The link is always last and never cut. When the post is too long the excerpt goes first (whole,
 * with its attribution: a quote without its licence line is not allowed to stand), then the
 * sentence is cut at a word, then the name. `parts` = {name, line, excerpt, attribution, link}.
 */
export function shareText(parts, network = 'copy') {
  const lim = LIMITS[network] || LIMITS.copy;
  const len = lim.weigh === 'x' ? xLength : (s) => String(s).length;
  const p = parts || {};
  const link = String(p.link || '');
  const tail = link ? `\n\n${link}` : '';
  const tailLen = link ? 2 + (lim.link || len(link)) : 0;
  const room = lim.max - tailLen;
  const quote = p.excerpt && p.attribution ? `${p.excerpt}\n${p.attribution}` : '';
  const head = (name, line) => [name, line].filter(Boolean).join('\n');
  let line = String(p.line || '');
  // The card's sentence usually opens with the name ("Mars is the fourth planet…"): then it is the
  // heading too, and the name is not said twice.
  let name = namedIn(p.name, line) ? '' : String(p.name || '');
  let body = [head(name, line), quote].filter(Boolean).join('\n\n');
  if (len(body) > room) body = head(name, line);
  if (len(body) > room) {
    line = clip(line, room - len(name) - 1, len);
    body = head(name, line);
  }
  if (len(body) > room) {
    name = clip(name, room, len);
    body = name;
  }
  return body + tail;
}

/** A sentence end: a stop, then a space and a capital, not after an initial or "St", "c", "e.g". */
const ABBREV = /(?:^|\s)(?:[A-Z]|[A-Z]\.[A-Z]|St|Mt|Dr|No|Jr|Sr|ca|c|vs|approx|e\.g|i\.e|etc)$/;

/**
 * The "About it": the summary's opening, whole sentences, at most `max` characters. Only when the
 * first sentence alone is longer is it cut at a word with an ellipsis. Pure.
 */
export function excerptOf(extract, max = EXCERPT_MAX) {
  const s = String(extract || '').replace(/\s+/g, ' ').trim();
  if (!s) return '';
  if (s.length <= max && /[.!?]["”)]?$/.test(s)) return s;
  let best = -1;
  const re = /[.!?]["”)]?(?=\s+["“(]?[A-Z0-9])/g;
  let m;
  while ((m = re.exec(s)) && m.index < max) {
    if (s[m.index] === '.' && ABBREV.test(s.slice(0, m.index))) continue;
    best = m.index + m[0].length;
  }
  if (best > 0) return s.slice(0, best);
  return clip(s, max, (x) => x.length);
}

/** A network's public share page for this post. No SDK, no tracking parameter. */
export function networkUrl(network, parts) {
  const e = encodeURIComponent;
  const link = String((parts && parts.link) || '');
  switch (network) {
    case 'x': return `https://x.com/intent/post?text=${e(shareText(parts, 'x'))}`;
    case 'facebook': return `https://www.facebook.com/sharer/sharer.php?u=${e(link)}`;
    case 'linkedin': return `https://www.linkedin.com/sharing/share-offsite/?url=${e(link)}`;
    case 'whatsapp': return `https://wa.me/?text=${e(shareText(parts, 'whatsapp'))}`;
    // Telegram sets the link above the text itself.
    case 'telegram': return `https://t.me/share/url?url=${e(link)}&text=${e(shareText({ ...parts, link: '' }, 'telegram'))}`;
    case 'reddit': {
      // A title is one line: the card's sentence when it names the thing, else "name: sentence".
      const p = parts || {};
      const line = String(p.line || '');
      const one = line && p.name && !line.includes(p.name) ? `${p.name}${COPY.punctuation.colon}${line}` : line || p.name || '';
      return `https://www.reddit.com/submit?url=${e(link)}&title=${e(shareText({ name: one }, 'reddit'))}`;
    }
    default: return link;
  }
}

/** `mailto:` with a subject and a body; line breaks as CRLF, as RFC 6068 asks. */
export function mailtoUrl(subject, body) {
  const e = (s) => encodeURIComponent(String(s || '').replace(/\r?\n/g, '\r\n'));
  return `mailto:?subject=${e(subject)}&body=${e(body)}`;
}

// --------------------------------------------------------------------------------- the phone

/**
 * The phone sheet's half height: the tallest of `feet` (each row's lower edge, measured from the
 * sheet's top) that, with `pad` under it, is at most `cap`; `fallback` when none reaches `floor`,
 * so a sheet whose first row is very tall is not opened as a sliver. Pure.
 */
export function wholeRowHeight(feet, { cap, floor = 0, pad = 0, fallback = 0 } = {}) {
  let best = 0;
  for (const f of feet || []) {
    const h = Math.round(Number(f) + pad);
    if (Number.isFinite(h) && h <= cap && h > best) best = h;
  }
  return best >= floor && best > 0 ? best : fallback;
}
/** The share of the window the half sheet may take: the selection stays in view above it. */
export const HALF_CAP = 0.6;
export const HALF_FLOOR = 0.36;
/** How far under the last whole row the half sheet's body is clipped: inside the gap to the next. */
const CUT_SLACK_PX = 4;

// ------------------------------------------------------------------------------ the network

const wikiCache = new Map(); // title -> Promise<{extract, url} | null>

function fetchJson(url, ms, opts = {}) {
  if (typeof fetch !== 'function') return Promise.resolve(null);
  const ctl = typeof AbortController === 'function' ? new AbortController() : null;
  const timer = setTimeout(() => ctl && ctl.abort(), ms);
  return fetch(url, { ...opts, signal: ctl ? ctl.signal : undefined })
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null)
    .finally(() => clearTimeout(timer));
}

/** The summary's opening and its page, or null (no article, not a plain article, slow, offline). */
export function wikiSummary(title) {
  if (!title) return Promise.resolve(null);
  if (!wikiCache.has(title)) {
    const url = WIKI_REST + encodeURIComponent(title);
    const got = fetchJson(url, WIKI_TIMEOUT_MS, { credentials: 'omit', referrerPolicy: 'no-referrer' }).then((d) => {
      if (!d || d.type !== 'standard' || !d.extract) return null;
      const given = d.content_urls && d.content_urls.desktop && d.content_urls.desktop.page;
      // The link is an href: only a Wikipedia https page (security review 2026-12-11).
      const page = typeof given === 'string' && /^https:\/\/[a-z-]+\.wikipedia\.org\//.test(given) ? given : `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`;
      return { extract: excerptOf(d.extract), url: page };
    });
    // A failure is not cached: the next open may be online.
    got.then((v) => { if (!v) wikiCache.delete(title); });
    wikiCache.set(title, got);
  }
  return wikiCache.get(title);
}

// ------------------------------------------------------------------------------- the DOM

// Lucide (ISC; Feather-derived icons MIT), docs/ui-guide.md §3.16: 24 box, stroke 1.75, round.
const ICONS = {
  x: ['M18 6 6 18', 'm6 6 12 12'],
  share: ['M12 2v13', 'm16 6-4-4-4 4', 'M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8'],
  copy: ['M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2', 'M10 8h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V10a2 2 0 0 1 2-2z'],
  download: ['M12 15V3', 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4', 'm7 10 5 5 5-5'],
  file: ['M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z', 'M14 2v4a2 2 0 0 0 2 2h4', 'M16 13H8', 'M16 17H8', 'M10 9H8'],
  mail: ['m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7', 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z'],
  crop: ['M6 2v14a2 2 0 0 0 2 2h14', 'M18 22V8a2 2 0 0 0-2-2H2'],
  code: ['m16 18 6-6-6-6', 'm8 6-6 6 6 6'],
  'chevron-down': ['m6 9 6 6 6-6'],
  'external-link': ['M15 3h6v6', 'M10 14 21 3', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'], // the Embed tab's Preview (forge internal #554)
};
// b200-f5-make: begin -- the three makers' icons (Lucide's route, video and aperture, as paths)
ICONS.route = ['M3 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0', 'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15', 'M15 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0'];
ICONS.video = ['m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5', 'M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z'];
ICONS.dome = ['M12 2a10 10 0 1 0 0 20a10 10 0 1 0 0-20', 'M2 12h20', 'M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z'];
// b200-f5-make: end

function icon(name) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  for (const [k, v] of [['viewBox', '0 0 24 24'], ['width', '20'], ['height', '20'], ['fill', 'none'], ['stroke', 'currentColor'],
    ['stroke-width', '1.75'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round'], ['aria-hidden', 'true'], ['focusable', 'false']]) svg.setAttribute(k, v);
  for (const d of ICONS[name] || []) {
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', d);
    svg.appendChild(path);
  }
  return svg;
}

function el(tag, className, text) {
  const n = document.createElement(tag);
  if (className) n.className = className;
  if (text !== undefined && text !== null && text !== '') n.textContent = String(text);
  return n;
}

function button(className, label, title, iconName) {
  const b = el('button', className);
  b.type = 'button';
  if (iconName) b.appendChild(icon(iconName));
  if (label) b.appendChild(el('span', 'sr-share__label', label));
  if (title) b.title = title;
  return b;
}

let cssReady = null;
/** css/share.css, linked on the first open and waited for, so the sheet never shows unstyled. */
function loadCss() {
  if (cssReady) return cssReady;
  cssReady = new Promise((resolve) => {
    const href = new URL('../../css/share.css', import.meta.url).href;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    const done = () => resolve();
    link.addEventListener('load', done);
    link.addEventListener('error', done);
    setTimeout(done, 2000);
    document.head.appendChild(link);
  });
  return cssReady;
}

const FOCUSABLE = 'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])';

// --------------------------------------------------------------------------------- the sheet

/**
 * A view's link with where the camera stands now (internal #397; ui/urlstate.js `cam`, which
 * main.js applies once the link's own flight has landed), so the link reopens this framing and
 * not the default one. Only a link into the app's own hash can carry it: a trip's short page and
 * a trip's stop frame themselves. The commas stay commas (legal in a fragment), so
 * `cam=40,62,26540` can be read by a person. Here and not in ui/share.js, which loads with
 * every card and is held under 6 kB. Pure but for ctx.camPose().
 */
export function withCam(link, ctx) {
  const url = String(link || '');
  if (!url || /\/t\/[^/#]+\.html/.test(url) || /[#&]trip=/.test(url) || /[#&]cam=/.test(url)) return url;
  let cam = '';
  try { cam = ctx && typeof ctx.camPose === 'function' ? camValue(ctx.camPose()) : ''; } catch { cam = ''; }
  if (!cam) return url;
  return `${url}${url.includes('#') ? '&' : '#'}cam=${cam}`;
}

// ------------------------------------------------------------------ the Embed tab (forge internal #554)

/**
 * Three sizes for the frame: a column of a class site or a blog is about 600 wide, and the frame still gives way
 * on a phone (`max-width:100%` in embedSnippet).
 */
export const EMBED_SIZES = { small: { width: 400, height: 300 }, medium: { width: 600, height: 400 }, large: { width: 800, height: 500 } };
const attrOf = (v) => String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * The credit line under the frame, as the /embed/ page writes it (templates/embed/generate.js `snippet`): one
 * paragraph, the visitor's language's `words` with `{link}` where the plain link back goes (ui/embed.js fullUrl with
 * `from: 'embed'`, the one module that writes the tag; no tracker). Pure.
 */
export function embedCredit(words, base = 'https://www.spaceradar.ai/') {
  const link = `<a href="${attrOf(fullUrl({}, base, { from: 'embed' }))}">Space Radar</a>`;
  const parts = String(words || '').split('{link}');
  return `<p>${parts.length > 1 ? parts.map(attrOf).join(link) : `${attrOf(parts[0])} ${link}`.trim()}</p>`;
}

/**
 * What the Embed tab writes: the frame for this view at a size, and the credit line under it unless it is
 * unticked. `kind` names the view for the `embed_copy` event (object, trip or map), never its id. Pure.
 */
export function embedCode(st, { size = 'medium', credit = true, title = '', creditWords = '', base } = {}) {
  const dims = EMBED_SIZES[size] || EMBED_SIZES.medium;
  const frame = embedSnippet(st, { base, title, width: dims.width, height: dims.height });
  const kind = st && st.trip ? 'trip' : st && st.at ? 'object' : 'map';
  return { html: credit ? `${frame}\n${embedCredit(creditWords, base)}` : frame, kind, src: embedUrl(st, base) };
}

/** What a share is of, for the `share` event's content_type: never the object's id or name. */
export const contentTypeOf = (c) => (c && c.trip ? 'trip' : c && c.record ? 'object' : 'view');

export function createShareSheet(ctx) {
  const S = COPY.share;
  const root = el('div', 'sr-share sr-float sr-over-clean');
  root.id = 'sr-share';
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-labelledby', 'sr-share-title');
  root.hidden = true;

  const head = el('div', 'ui-pop__head');
  const title = el('h2', 'ui-pop__title', S.title);
  title.id = 'sr-share-title';
  title.tabIndex = -1;
  const closeBtn = button('ui-close', '', S.close, 'x');
  closeBtn.setAttribute('aria-label', S.close);
  head.append(title, closeBtn);

  const body = el('div', 'sr-share__body');
  // TWO TABS (forge internal #554): Share, the sheet as it was, and Embed, the code that puts this view in a page.
  const ET = COPY.embedTab;
  const tabs = el('div', 'ui-seg ui-seg--block sr-share__tabs');
  tabs.setAttribute('role', 'tablist');
  tabs.setAttribute('aria-label', ET.tabsLabel);
  const tabBtn = (id, label) => {
    const b = el('button', 'ui-seg__btn', label);
    b.type = 'button';
    b.id = `sr-share-tab-${id}`;
    b.dataset.tab = id;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', `sr-share-${id}`);
    tabs.appendChild(b);
    return b;
  };
  const shareTab = tabBtn('share', ET.share);
  const embedTab = tabBtn('embed', ET.embed);
  body.id = 'sr-share-share';
  body.setAttribute('role', 'tabpanel');
  body.setAttribute('aria-labelledby', shareTab.id);
  const embedBody = el('div', 'sr-share__body sr-share__embed');
  embedBody.id = 'sr-share-embed';
  embedBody.setAttribute('role', 'tabpanel');
  embedBody.setAttribute('aria-labelledby', embedTab.id);
  embedBody.hidden = true;
  const embedLede = el('p', 'sr-share__note', ET.lede);
  const sizeLabel = el('p', 'sr-micro sr-share__micro', ET.size);
  sizeLabel.id = 'sr-share-embed-size';
  const sizes = el('div', 'ui-seg ui-seg--block');
  sizes.setAttribute('role', 'radiogroup');
  sizes.setAttribute('aria-labelledby', sizeLabel.id);
  const sizeBtns = new Map();
  for (const id of Object.keys(EMBED_SIZES)) {
    const b = el('button', 'ui-seg__btn', ET.sizes[id]);
    b.type = 'button';
    b.dataset.size = id;
    b.setAttribute('role', 'radio');
    b.title = t(ET.sizeTitle, { w: EMBED_SIZES[id].width, h: EMBED_SIZES[id].height });
    sizes.appendChild(b);
    sizeBtns.set(id, b);
  }
  const creditRow = el('label', 'ui-opt');
  const creditBox = el('input', 'ui-check');
  creditBox.type = 'checkbox';
  creditBox.checked = true;
  creditRow.append(creditBox, el('span', null, ET.credit));
  const codeLabel = el('p', 'sr-micro sr-share__micro', ET.code);
  codeLabel.id = 'sr-share-embed-code';
  const codeBox = el('textarea', 'sr-share__code');
  codeBox.readOnly = true;
  codeBox.rows = 5;
  codeBox.spellcheck = false;
  codeBox.setAttribute('aria-labelledby', codeLabel.id);
  codeBox.setAttribute('dir', 'ltr');
  const embedActs = el('div', 'sr-share__acts');
  const copyEmbedBtn = button('ui-btn ui-btn--primary', ET.copy, ET.copyTitle, 'code');
  const previewA = el('a', 'ui-btn');
  previewA.appendChild(icon('external-link'));
  previewA.appendChild(el('span', 'sr-share__label', ET.preview));
  previewA.title = ET.previewTitle;
  previewA.target = '_blank';
  previewA.rel = 'noopener';
  embedActs.append(copyEmbedBtn, previewA);
  const embedNote = el('p', 'sr-share__note', ET.note);
  const embedDocs = el('a', 'sr-share__docs', ET.docs);
  embedDocs.href = `${appBase()}embed/index.html`; // the page scripts/seo_embed.py builds at deploy (not a file of site/)
  embedDocs.target = '_blank';
  embedDocs.rel = 'noopener';
  embedBody.append(embedLede, sizeLabel, sizes, creditRow, codeLabel, codeBox, embedActs, embedNote, embedDocs);

  // The picture: a skeleton tint of the postcard's own shape until it is drawn (docs/ui-guide.md
  // §2.5: a loading state is a still tint, not a spinner).
  const pic = el('figure', 'sr-share__pic');
  const img = el('img', 'sr-share__img');
  img.alt = S.pictureAlt;
  img.hidden = true;
  const picNote = el('figcaption', 'sr-share__picnote', S.drawing);
  pic.append(img, picNote);

  const tagRow = el('label', 'ui-opt');
  const tagBox = el('input', 'ui-check');
  tagBox.type = 'checkbox';
  tagBox.checked = true;
  tagRow.append(tagBox, el('span', null, S.withTag));
  // The commercial-safe view (data/safe.js): one switch for the whole map, here beside what it is for.
  const safeRow = el('label', 'ui-opt');
  const safeBox = el('input', 'ui-check');
  safeBox.type = 'checkbox';
  safeBox.checked = safeOn();
  safeRow.append(safeBox, el('span', null, S.safe));
  const safeNote = el('p', 'sr-share__note', S.safeNote);

  const linkLabel = el('p', 'sr-micro sr-share__micro', S.linkLabel);
  const linkRow = el('div', 'sr-share__linkrow');
  const linkA = el('a', 'sr-share__link');
  linkA.target = '_blank';
  linkA.rel = 'noopener';
  const copyLinkBtn = button('ui-btn ui-btn--icon ui-btn--quiet', '', S.copyLink, 'copy');
  copyLinkBtn.setAttribute('aria-label', S.copyLink);
  linkRow.append(linkA, copyLinkBtn);

  // The post's words under a row that opens in place (docs/ui-guide.md §3.10's disclosure row).
  const textRow = button('sr-share__row', S.textRow, '', '');
  textRow.appendChild(icon('chevron-down'));
  textRow.setAttribute('aria-expanded', 'false');
  textRow.setAttribute('aria-controls', 'sr-share-text');
  const textPanel = el('div', 'sr-share__panel');
  textPanel.id = 'sr-share-text';
  textPanel.hidden = true;
  const textBox = el('div', 'sr-share__text');
  textBox.tabIndex = 0;
  textBox.setAttribute('role', 'textbox');
  textBox.setAttribute('aria-readonly', 'true');
  textBox.setAttribute('aria-multiline', 'true');
  textBox.setAttribute('aria-label', S.textLabel);
  const wikiLine = el('p', 'sr-share__wiki');
  wikiLine.hidden = true;

  const acts = el('div', 'sr-share__acts');
  const nativeBtn = button('ui-btn ui-btn--primary', S.native, S.nativeTitle, 'share');
  const copyBtn = button('ui-btn', S.copy, S.copyTitle, 'copy');
  const jpegBtn = button('ui-btn', S.jpeg, S.jpegTitle, 'download');
  const pdfBtn = button('ui-btn', S.pdf, S.pdfTitle, 'file');
  const mailA = el('a', 'ui-btn');
  mailA.appendChild(icon('mail'));
  mailA.appendChild(el('span', 'sr-share__label', S.email));
  mailA.title = S.emailTitle;
  const photoBtn = button('ui-btn', S.photo, S.photoTitle, 'crop');
  const embedBtn = button('ui-btn', S.embed, S.embedTitle, 'code');
  acts.append(nativeBtn, copyBtn, mailA, jpegBtn, pdfBtn, photoBtn, embedBtn);
  // b200-f5-make: begin (forge #155, #156, #157) -- three more actions, last: a flight path, a video, a dome or 360 picture.
  // Each closes the sheet and opens its own panel, fetched on that press (ui/makers.js, through main.js ctx.wantMakers).
  const MK = COPY.make;
  const makeBtns = [['flight', MK.flight, MK.flightTitle, 'route', 'wantFlight'], ['record', MK.record, MK.recordTitle, 'video', 'wantRecorder'],
    ['dome', MK.dome, MK.domeTitle, 'dome', 'wantProjection']].map(([id, label, tip, glyph, want]) => {
    const b = button('ui-btn', label, tip, glyph);
    b.dataset.make = id;
    b.addEventListener('click', async () => {
      const opener = cur && cur.opener;
      close();
      const makers = ctx && typeof ctx.wantMakers === 'function' ? await ctx.wantMakers().catch(() => null) : null;
      const panel = makers ? await makers[want]() : null;
      if (panel) panel.open({ opener }); else fail(MK.failed);
    });
    return b;
  });
  acts.append(...makeBtns);
  // A maker a script adds (window.srMap.ui.tool, ui/toolslot.js) goes after these three, in their row: none without one.
  acts.append(toolSlot('make', { contents: true, btn: 'ui-btn' }));
  // b200-f5-make: end
  const mailNote = el('p', 'sr-share__note', S.emailNote);

  // 0077 W3-e: begin. TWO ROWS THAT OPEN IN PLACE, shut at first, so the sheet still fits a 1440 x 900 window with no scroll: Photo presets
  // (internal i#905) and Arrival views (internal i#882). Each is the post's words' row again, class for class (docs/ui-guide.md 3.10).
  const PR = COPY.presets;
  const presetsRow = button('sr-share__row', PR.row, '', '');
  presetsRow.appendChild(icon('chevron-down'));
  presetsRow.setAttribute('aria-expanded', 'false');
  presetsRow.setAttribute('aria-controls', 'sr-share-presets');
  const presetsPanel = el('div', 'sr-share__panel sr-share__presets');
  presetsPanel.id = 'sr-share-presets';
  presetsPanel.hidden = true;
  presetsPanel.setAttribute('role', 'group');
  presetsPanel.setAttribute('aria-label', PR.label);
  const presetBtns = new Map();
  for (const id of PRESET_IDS) {
    const b = el('button', 'sr-share__preset');
    b.type = 'button';
    b.dataset.preset = id;
    b.title = t(PR.title, { name: PR[id], note: PR[`${id}Note`] });
    b.append(el('span', 'sr-share__presetname', PR[id]), el('span', 'sr-share__presetnote', PR[`${id}Note`]));
    presetsPanel.appendChild(b);
    presetBtns.set(id, b);
  }
  const VW = COPY.views;
  const viewsRow = button('sr-share__row', VW.row, '', '');
  viewsRow.appendChild(icon('chevron-down'));
  viewsRow.setAttribute('aria-expanded', 'false');
  viewsRow.setAttribute('aria-controls', 'sr-share-views');
  const viewsPanelBox = el('div', 'sr-share__panel');
  viewsPanelBox.id = 'sr-share-views';
  viewsPanelBox.hidden = true;
  // 0077 W3-e: end

  const netLabel = el('p', 'sr-micro sr-share__micro', S.networksLabel);
  const nets = el('div', 'sr-share__nets');
  const netLinks = {};
  for (const n of NETWORKS) {
    const a = el('a', 'ui-btn sr-share__net', S.networks[n]);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.referrerPolicy = 'no-referrer';
    a.title = t(S.networkTitle, { network: S.networks[n] });
    a.setAttribute('aria-label', t(S.networkLabel, { network: S.networks[n] }));
    a.dataset.network = n;
    netLinks[n] = a;
    nets.appendChild(a);
  }

  // The picture and what to do with it first, so the actions are above the fold on a laptop; then
  // the link and the post itself, which is what Copy, Email and the networks carry.
  textPanel.append(textBox, wikiLine);
  body.append(pic, tagRow, safeRow, safeNote, acts, mailNote, presetsRow, presetsPanel, viewsRow, viewsPanelBox, netLabel, nets, linkLabel, linkRow, textRow, textPanel); // 0077 W3-e: the two rows after mailNote
  root.append(head, tabs, body, embedBody);
  document.body.appendChild(root);

  // ------------------------------------------------------------------------------- state
  let cur = null; // {record, parts, subject, made, wiki, opener}
  let token = 0;

  const fail = (line) => toast(line, 4000);
  const emb = { size: 'medium', tab: 'share' };
  /** The Embed tab's code for the view the sheet was opened on. */
  function embedNow() {
    if (!cur) return null;
    const st = embedState(shareState(ctx, cur.record ? cur.record.id : null), cur.trip);
    return embedCode(st, { size: emb.size, credit: creditBox.checked, title: t(S.embedFrameTitle, { name: cur.parts.name }), creditWords: ET.creditLine, base: appBase() });
  }
  function paintEmbed() {
    for (const [id, b] of sizeBtns) b.setAttribute('aria-checked', id === emb.size ? 'true' : 'false');
    const code = embedNow();
    if (!code) return;
    codeBox.value = code.html;
    previewA.href = code.src;
    if (ctx) ctx.lastEmbed = code.html; // for a browser check: the clipboard cannot be read back there
  }
  function setTab(id, focus = false) {
    emb.tab = id === 'embed' ? 'embed' : 'share';
    for (const b of [shareTab, embedTab]) {
      const on = b.dataset.tab === emb.tab;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    }
    body.hidden = emb.tab !== 'share';
    embedBody.hidden = emb.tab !== 'embed';
    if (emb.tab === 'embed') paintEmbed();
    if (focus) (emb.tab === 'embed' ? embedTab : shareTab).focus({ preventScroll: true });
  }
  const told = (method) => { if (cur) sr('track', 'share', { method, content_type: contentTypeOf(cur) }); };

  function render() {
    if (!cur) return;
    const p = cur.parts;
    linkA.href = p.link;
    linkA.textContent = p.link.replace(/^https?:\/\//, '');
    textBox.textContent = shareText(p, 'copy');
    mailA.href = mailtoUrl(cur.subject, shareText(p, 'email'));
    for (const n of NETWORKS) netLinks[n].href = networkUrl(n, p);
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    nativeBtn.hidden = typeof nav.share !== 'function';
    acts.classList.toggle('has-native', !nativeBtn.hidden);
    if (ctx) ctx.lastShare = { link: p.link, text: textBox.textContent, excerpt: !!p.excerpt, picture: cur.made ? cur.made.out : null, wiki: cur.wiki || null };
  }

  /** What to say: the trip's, the record's, or the view's. */
  function wordsFor(opts) {
    const st = shareState(ctx, null);
    const live = !st.t || st.t === 'now';
    // Words a caller made for something that is not one record (the home's day card, ui/daycard.js; forge #546).
    if (opts.words && opts.words.name) return { name: String(opts.words.name), line: String(opts.words.line || ''), link: opts.words.link || shareUrl({}), record: null };
    if (opts.trip) {
      const id = typeof opts.trip === 'string' ? opts.trip : opts.trip && (opts.trip.id || opts.trip.tourId);
      const running = ctx && ctx.trip && ctx.trip.state && ctx.trip.state.phase !== 'idle' ? ctx.trip.state.tourId : null;
      // The trip that is running is shared where it is (its stop); another one by its own page.
      if (id && id !== running) {
        const tours = ctx && ctx.trip && typeof ctx.trip.tours === 'function' ? ctx.trip.tours() : [];
        const tour = tours.find((x) => x.id === id);
        return { name: tour ? tour.title : COPY.app.name, line: tour ? tour.blurb : '', link: shareUrl({ trip: id }), record: null, trip: id };
      }
      const w = tripWords(ctx);
      if (w) return { name: w.title, line: w.text, link: shareUrl(st), record: null, trip: st.trip || null };
    }
    const record = opts.record !== undefined ? opts.record : ctx && typeof ctx.selected === 'function' ? ctx.selected() : null;
    if (!record) return { name: COPY.app.name, line: COPY.app.tagline, link: withCam(shareUrl(st), ctx), record: null };
    let w = null;
    try { w = cardWords(record, ctx); } catch { w = null; }
    const link = withCam(shareUrl(shareState(ctx, record.id)), ctx);
    return { name: (w && w.name) || String(record.name || record.id), line: (w && w.sentence) || '', link, record, live };
  }

  async function drawPicture(my) {
    img.hidden = true;
    picNote.hidden = false;
    picNote.textContent = S.drawing;
    try {
      // A frame for the sheet to land in before the 1800 x 1200 render takes the main thread.
      await new Promise((r) => setTimeout(r, 30));
      if (my !== token) return;
      const made = await makePostcard(ctx, 'jpeg', { record: cur.record, withTag: !!cur.record && tagBox.checked, save: false });
      if (my !== token) return;
      if (cur.made && cur.made.url) URL.revokeObjectURL(cur.made.url);
      made.url = URL.createObjectURL(made.jpeg);
      cur.made = made;
      img.src = made.url;
      img.hidden = false;
      picNote.hidden = true;
      render();
    } catch (e) {
      if (my !== token) return;
      cur.made = null;
      picNote.textContent = S.noPicture;
      if (ctx) ctx.lastPrint = { error: String((e && e.message) || e) };
    }
    jpegBtn.disabled = pdfBtn.disabled = !cur.made;
  }

  async function lookUp(my, record, base, live) {
    const titleW = wikiTitleOf(record);
    // The list of pages is the app's own file (the root's, also under /es/); `base` is where this visit's links start.
    const pages = live ? objectPages() : Promise.resolve(null);
    if (titleW) {
      wikiLine.hidden = false;
      wikiLine.textContent = S.lookingUp;
    }
    const [summary, index] = await Promise.all([titleW ? wikiSummary(titleW) : null, pages]);
    if (my !== token || !cur) return;
    // No Wikipedia text (no article named for this record, or the lookup failed): the line stays
    // and says so, so the shorter post is explained and not a thing that looks half loaded.
    // With nothing selected there was never an "About it" to miss, and the line is absent.
    wikiLine.hidden = !record;
    wikiLine.textContent = record ? S.noWiki : '';
    wikiLine.classList.toggle('is-empty', !(summary && summary.extract));
    if (summary && summary.extract) {
      cur.parts.excerpt = summary.extract;
      cur.parts.attribution = S.attribution;
      cur.wiki = summary.url;
      wikiLine.hidden = false;
      wikiLine.textContent = '';
      const a = el('a', null, S.wikiSource);
      a.href = summary.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      wikiLine.append(a);
    }
    const page = index ? objectPageUrl(record, index, base) : '';
    if (page.startsWith(`${base}o/`)) cur.parts.link = page;
    render();
  }

  async function open(opts = {}) {
    // The control that opened it, pressed again, closes it (the rail's Share, the card's).
    if (!root.hidden && cur && opts.opener && cur.opener === opts.opener) { close(); return; }
    await loadCss();
    token += 1;
    const my = token;
    const w = wordsFor(opts);
    if (cur && cur.made && cur.made.url) URL.revokeObjectURL(cur.made.url);
    if (cur && cur.opener && cur.opener !== opts.opener && cur.opener.hasAttribute('aria-haspopup')) cur.opener.setAttribute('aria-expanded', 'false');
    // Last time's picture is not this one's: the skeleton until the new one is drawn.
    img.hidden = true;
    picNote.hidden = false;
    picNote.textContent = S.drawing;
    cur = {
      record: w.record,
      parts: { name: w.name, line: w.line, excerpt: '', attribution: '', link: w.link },
      subject: w.record ? t(S.subject, { name: w.name }) : w.name,
      made: null,
      wiki: null,
      opener: opts.opener && opts.opener.focus ? opts.opener : null,
    };
    if (cur.opener && cur.opener.hasAttribute('aria-haspopup')) cur.opener.setAttribute('aria-expanded', 'true');
    cur.trip = w.trip || null;
    setTab(opts.tab === 'embed' ? 'embed' : 'share');
    tagRow.hidden = !w.record;
    setTextOpen(false);
    // 0077 W3-e: begin (the rows shut for every opening; the object card needs an object; the views are made again for this record)
    setPresetsOpen(false);
    setViewsOpen(false);
    viewsFor = null;
    presetBtns.get('card').hidden = !w.record;
    // 0077 W3-e: end
    // The skeleton in the postcard's own orientation (printcompose.js printSize: the screen's).
    const view = ctx && ctx.renderer && ctx.renderer.domElement;
    const aspect = view && view.clientHeight > 0 ? view.clientWidth / view.clientHeight : window.innerWidth / window.innerHeight;
    pic.classList.toggle('is-portrait', aspect < 1);
    wikiLine.hidden = true;
    jpegBtn.disabled = pdfBtn.disabled = true;
    render();
    // 2.0.1: the sheet is modal (aria-modal), so the time pill under it takes no tap or Tab while it is up: a mark on the
    // tape peeking out beside it was a 17 px target (tests/probes/ui_probe.js, on the day the new Moon fell there). What
    // it was before is kept, because a trip makes the pill inert too.
    const pill = document.getElementById('sr-time');
    if (root.hidden && pill) { pillWasInert = pill.inert; pill.inert = true; }
    root.hidden = false;
    document.documentElement.classList.add('sr-sharing');
    seatSheet();
    // The rail's What to show is the other popover in that corner: one at a time.
    if (ctx && ctx.rail && typeof ctx.rail.closeShow === 'function') ctx.rail.closeShow();
    title.focus({ preventScroll: true });
    // The look-ups first: the picture takes the main thread for a moment (a second and more on a
    // slow phone), and a reply that lands then would be read after its own timeout had fired.
    const looked = w.record ? lookUp(my, w.record, appBase(), w.live) : null;
    if (looked) await Promise.race([looked, new Promise((r) => setTimeout(r, 1500))]);
    if (my === token) drawPicture(my);
  }

  /** Half ends on a whole row: under the picture's tag, or under a row of the actions. */
  function phoneHeights() {
    const safe = parseFloat(getComputedStyle(root).paddingBottom) || 0;
    const base = sheetHeights({ viewH: window.innerHeight, fullH: root.offsetHeight, safeBottom: safe });
    const pad = parseFloat(getComputedStyle(body).paddingBottom) || 0;
    const rows = [pic, tagRow, ...acts.children].filter((n) => !n.hidden && n.offsetParent !== null);
    const foot = (n) => { let y = n.offsetHeight; for (let m = n; m && m !== root; m = m.offsetParent) y += m.offsetTop; return y; };
    const half = wholeRowHeight(rows.map(foot), {
      cap: Math.min(base.full, Math.round(window.innerHeight * HALF_CAP)),
      floor: Math.round(window.innerHeight * HALF_FLOOR),
      pad: pad + safe,
      fallback: base.half,
    });
    // The padding under the last whole row is taller than the gap to the next one, and a safe
    // area is taller still: at half the body is clipped just under that row (css/share.css), so
    // what shows below it is glass and not the top of a row that is not there yet.
    root.style.setProperty('--sr-share-cut', `${Math.max(0, half - pad - safe - body.offsetTop + CUT_SLACK_PX)}px`);
    return { half, full: base.full };
  }

  function setTextOpen(on) {
    textPanel.hidden = !on;
    textRow.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  textRow.addEventListener('click', () => setTextOpen(textPanel.hidden));

  // 0077 W3-e: begin
  function setPresetsOpen(on) {
    presetsPanel.hidden = !on;
    presetsRow.setAttribute('aria-expanded', on ? 'true' : 'false');
  }
  presetsRow.addEventListener('click', () => setPresetsOpen(presetsPanel.hidden));
  /** The views for this record, built the first time the row opens: bookmarks.js and the radii come with it, never before. */
  let viewsFor = null;
  async function fillViews() {
    if (!cur) return;
    const key = cur.record ? String(cur.record.id) : '';
    if (viewsFor === key && viewsPanelBox.firstChild) return;
    try {
      const [m, compare] = await Promise.all([import('./bookmarks.js'), import('../data/compare.js')]);
      if (!cur || (cur.record ? String(cur.record.id) : '') !== key) return;
      viewsFor = key;
      while (viewsPanelBox.firstChild) viewsPanelBox.removeChild(viewsPanelBox.firstChild);
      viewsPanelBox.appendChild(m.viewsPanel(ctx, { record: cur.record, base: appBase(), radiusOf: (id) => m.radiusFrom(compare.COMPARE_BODIES, id) }));
    } catch (e) {
      fail(VW.copyRefused);
      if (ctx) ctx.lastView = { error: String((e && e.message) || e) };
    }
  }
  function setViewsOpen(on) {
    viewsPanelBox.hidden = !on;
    viewsRow.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on) fillViews();
  }
  viewsRow.addEventListener('click', () => setViewsOpen(viewsPanelBox.hidden));
  // A preset is photo mode with its shape, its lens, its shutter and its look, and the tag where it has one. The shutter and the look are
  // worn while photo mode is open and put back when it is left, by any way (photomode.js onClose); the caption stays on, with its honesty line.
  for (const [id, b] of presetBtns) {
    b.addEventListener('click', async () => {
      if (!cur) return;
      const { record, opener } = cur;
      const preset = presetOf(id);
      let restore = null;
      try {
        const m = await import('./photomode.js');
        close();
        restore = applyPhotoPreset(ctx, preset);
        const api = m.openPhotoMode(ctx, { record, opener, shape: preset.shape, caption: true, withTag: preset.tag, preset: id, onClose: restore });
        if (preset.lens) api.setLens(preset.lens);
        if (ctx) ctx.lastPreset = { id, shape: preset.shape, lens: preset.lens, exposure: preset.exposure, look: preset.look, tag: preset.tag && !!record };
      } catch (e) {
        if (restore) restore();
        fail(COPY.photo.failed);
        if (ctx) ctx.lastPhoto = { error: String((e && e.message) || e) };
      }
    });
  }
  // 0077 W3-e: end

  // The phone's sheet behaviour, made the first time the sheet opens on a phone and dropped on a
  // desktop, where the sheet is the rail's popover.
  let sheet = null;
  const isPhone = () => document.documentElement.classList.contains('sr-phone');
  function seatSheet() {
    if (isPhone() && !sheet) {
      sheet = createSheet(root, {
        detents: ['half', 'full'],
        initial: 'half',
        heights: phoneHeights,
        grab: '.ui-pop__head',
        scrollers: '.sr-share__body',
        dismiss: () => close(),
      });
    } else if (!isPhone() && sheet) {
      sheet.destroy();
      sheet = null;
    }
    if (sheet) {
      // It opens AT half, not on its way there: with no transition for the opening frames, a slide
      // from wherever the transform last was never runs (measured in headless Chrome: the sheet sat
      // at full for seconds while the postcard drawing held the frames that would have moved it).
      root.classList.add('is-dragging');
      sheet.set('half');
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('is-dragging')));
    }
  }

  let pillWasInert = false;
  function close() {
    if (root.hidden) return;
    root.hidden = true;
    const pill = document.getElementById('sr-time');
    if (pill) pill.inert = pillWasInert;
    document.documentElement.classList.remove('sr-sharing');
    token += 1;
    const back = cur && cur.opener;
    if (back && back.hasAttribute('aria-haspopup')) back.setAttribute('aria-expanded', 'false');
    if (back && back.isConnected) back.focus({ preventScroll: true });
  }

  // ------------------------------------------------------------------------------ actions
  closeBtn.addEventListener('click', close);
  tagBox.addEventListener('change', () => { if (cur) drawPicture(token); });
  safeBox.addEventListener('change', () => {
    import('./safeview.js').then((m) => { m.applySafe(ctx, safeBox.checked); if (cur) requestAnimationFrame(() => drawPicture(token)); });
  });
  onSafe((on) => { safeBox.checked = on; });

  async function copy(text, done) {
    try {
      await navigator.clipboard.writeText(text);
      toast(done);
      return true;
    } catch {
      // Refused (an unfocused page, no permission): select it, so a copy by hand is one key away.
      try {
        setTextOpen(true);
        const range = document.createRange();
        range.selectNodeContents(textBox);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      } catch { /* nothing to select with */ }
      fail(S.copyRefused);
      return false;
    }
  }
  // The platform hears which way a view left (ui/platform-bridge.js), never what it said.
  copyBtn.addEventListener('click', () => { if (cur) { told('copy'); copy(shareText(cur.parts, 'copy'), S.copied); } });
  copyLinkBtn.addEventListener('click', () => { if (cur) { told('link'); copy(cur.parts.link, S.linkCopied); } });
  mailA.addEventListener('click', () => told('email'));
  for (const n of NETWORKS) netLinks[n].addEventListener('click', () => told(n));

  nativeBtn.addEventListener('click', async () => {
    if (!cur) return;
    told('native');
    const nav = navigator;
    const p = cur.parts;
    let file = null;
    try {
      if (cur.made) file = new File([cur.made.jpeg], cur.made.name, { type: 'image/jpeg' });
    } catch { file = null; }
    // Level 2 where the device takes the picture; then the text carries the link, because most
    // targets drop `url` beside a file. Without a file: the text, and the link as the link.
    const withFile = file && typeof nav.canShare === 'function' && nav.canShare({ files: [file] });
    const data = withFile
      ? { files: [file], title: p.name, text: shareText(p, 'share') }
      : { title: p.name, text: shareText({ ...p, link: '' }, 'share'), url: p.link };
    try {
      await nav.share(data);
      if (ctx) ctx.lastShare = { ...ctx.lastShare, via: withFile ? 'share-file' : 'share' };
    } catch (e) {
      if (e && e.name === 'AbortError') return; // dismissed is an answer
      fail(S.nativeFailed);
    }
  });

  jpegBtn.addEventListener('click', () => {
    if (!cur || !cur.made) return;
    told('jpeg');
    saveBlob(cur.made.jpeg, cur.made.name);
    toast(COPY.print.saved);
  });
  pdfBtn.addEventListener('click', async () => {
    if (!cur || !cur.made) return;
    const m = cur.made;
    const bytes = new Uint8Array(await m.jpeg.arrayBuffer());
    const pdf = new Blob([pdfFromJpeg(bytes, m.size.w, m.size.h, m.size.ptW, m.size.ptH)], { type: 'application/pdf' });
    saveBlob(pdf, m.name.replace(/\.jpg$/, '.pdf'));
    told('pdf');
    toast(COPY.print.saved);
  });

  // PHOTO MODE (public #288): the sheet steps aside and ui/photomode.js takes the screen; leaving
  // it puts focus back on whatever opened this sheet.
  photoBtn.addEventListener('click', async () => {
    if (!cur) return;
    const { record, opener } = cur;
    try {
      const m = await import('./photomode.js');
      close();
      m.openPhotoMode(ctx, { record, opener });
    } catch (e) {
      fail(COPY.photo.failed);
      if (ctx) ctx.lastPhoto = { error: String((e && e.message) || e) };
    }
  });
  // EMBED (public #439, forge internal #554): the action row's Embed opens the Embed tab, where the code is shown,
  // sized and copied. The tabs are a tablist: a click or the arrow keys move between them.
  embedBtn.addEventListener('click', () => setTab('embed', true));
  for (const b of [shareTab, embedTab]) b.addEventListener('click', () => setTab(b.dataset.tab));
  tabs.addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') return;
    e.preventDefault();
    setTab(emb.tab === 'share' ? 'embed' : 'share', true);
  });
  for (const [id, b] of sizeBtns) b.addEventListener('click', () => { emb.size = id; paintEmbed(); });
  creditBox.addEventListener('change', paintEmbed);
  codeBox.addEventListener('focus', () => { try { codeBox.select(); } catch { /* nothing to select */ } });
  copyEmbedBtn.addEventListener('click', async () => {
    const code = embedNow();
    if (!code) return;
    sr('track', 'embed_copy', { view: code.kind });
    try {
      await navigator.clipboard.writeText(code.html);
      toast(S.embedCopied);
    } catch {
      try { codeBox.focus(); codeBox.select(); } catch { /* nothing to select */ }
      fail(S.embedRefused);
    }
  });

  // ------------------------------------------------------------------- keyboard and focus
  // Capture phase, as the rail's popover does: Escape closes the sheet before the card under it
  // hears the key and closes too. Tab stays inside while it is open (a modal's focus trap).
  document.addEventListener('keydown', (e) => {
    if (root.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = [...root.querySelectorAll(FOCUSABLE)].filter((n) => !n.hidden && n.offsetParent !== null);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const inside = root.contains(document.activeElement);
    if (e.shiftKey && (document.activeElement === first || !inside || document.activeElement === title)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (document.activeElement === last || !inside)) {
      e.preventDefault();
      first.focus();
    }
  }, true);
  // A press outside closes it, except on the control that opened it (which toggles it itself).
  document.addEventListener('pointerdown', (e) => {
    if (root.hidden || root.contains(e.target)) return;
    if (cur && cur.opener && cur.opener.contains && cur.opener.contains(e.target)) return;
    close();
  });

  return {
    open,
    close,
    isOpen: () => !root.hidden,
    state: () => (cur ? { link: cur.parts.link, text: shareText(cur.parts, 'copy'), hasPicture: !!cur.made, excerpt: !!cur.parts.excerpt } : null),
    root,
  };
}
