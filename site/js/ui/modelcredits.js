// ui/modelcredits.js -- the credits of a drawn model's open sources, under "Sources for this record" on the card
// (the owner's licence rule of 22 Dec 2026, scripts/model_licence.py rule 1: every open-licensed source a model draws on is
// credited wherever the model appears).
//
// The table is site/data/model-credits.json, written from registry/models.yaml by scripts/gen_model_credits.py (CI holds it
// equal): {"<file>.glb": {m: the file's own credit, l: its licence, r: [[credit, licence, url], ...]}}. It is fetched the
// first time a card with a model asks, once, and a fetch that fails leaves the card as it was.
//
// Contract: creditsFor(file) -> Promise<{m, l, r} | null>   fillCredits(box, file, copy, el) -> Promise<boolean>
// Pure, for tests/test_model_credits.mjs: creditNodes(entry, copy, make)

import { loadCss } from './latercss.js';

let table = null;

/** The row of `file` ('comet-67p.glb' or 'models/comet-67p.glb'), or null. */
export function creditsFor(file, base = new URL('../../data/', import.meta.url)) {
  const key = String(file || '').split('/').pop();
  if (!key) return Promise.resolve(null);
  if (!table) {
    table = fetch(new URL('model-credits.json', base)).then((r) => (r.ok ? r.json() : {})).catch(() => { table = null; return {}; });
  }
  return Promise.resolve(table).then((t) => (t && Object.prototype.hasOwnProperty.call(t, key) ? t[key] : null));
}

const fill = (s, o) => String(s).replace(/\{(\w+)\}/g, (_, k) => (o[k] == null ? '' : String(o[k])));
const https = (u) => (typeof u === 'string' && /^https:\/\/[^\s"<>]+$/.test(u) ? u : '');

/**
 * The nodes for one entry: the model's own line, then (when it has any) the lead-in and one item a source, each a link to
 * the page it can be opened on. `make(tag, cls, text)` builds an element (ui/cards.js el). Pure but for `make`.
 */
export function creditNodes(entry, copy, make) {
  if (!entry || !copy) return [];
  const out = [];
  if (entry.m) out.push(make('p', 'sr-card__source sr-card__modelcredit', fill(copy.line, { credit: entry.m, licence: entry.l || '' })));
  const refs = Array.isArray(entry.r) ? entry.r.filter((x) => Array.isArray(x) && x[0]) : [];
  if (refs.length) {
    out.push(make('p', 'sr-card__source', copy.sources));
    const list = make('ul', 'sr-card__modelsources', null);
    for (const [credit, licence, url] of refs) {
      const li = make('li', null, null);
      const href = https(url);
      if (href) {
        const a = make('a', null, String(credit));
        a.href = href;
        a.rel = 'noopener';
        a.target = '_blank';
        li.appendChild(a);
      } else li.appendChild(make('span', null, String(credit)));
      if (licence) li.appendChild(make('span', null, ` · ${licence}`));
      list.appendChild(li);
    }
    out.push(list);
  }
  return out;
}

/** Fetch the entry of `file` and append its nodes to `box`; resolves whether anything was added. */
export async function fillCredits(box, file, copy, make) {
  loadCss('modelcredits');
  const entry = await creditsFor(file);
  const nodes = creditNodes(entry, copy, make);
  for (const n of nodes) box.appendChild(n);
  return nodes.length > 0;
}
