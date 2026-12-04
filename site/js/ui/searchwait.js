// ui/searchwait.js -- what the search says when it found nothing and the answer may be in a layer not loaded yet.
//
// Contract: mountWait(ctx, host, before, again, reported) -> { decide(query), paint(decision, quoted), busy() }
// Pure, for tests/test_search_wait.mjs: missKind(query, layers, counts, reported), NETWORK_LAYER
//
// THE FAULT (live 2026-12-02). On a fresh visit "STARLINK-31529" answered 'Nothing called "STARLINK-31529" here.' while
// the line under the field said 8 layers were not loaded yet, Starlink's among them (the active catalogue, 7 MB, waits
// until a network is asked for: data/layers.js `load: 'on-demand'`). The answer could be in what was not searched, so
// "nothing" was untrue. Now a miss is one of five kinds:
//
//   network   the query is named the way a constellation's satellites are (data/clouds.js CONSTELLATIONS, the same rules
//             Find and the network chips light by) and the layer that holds them has not loaded: "Not loaded yet: light
//             Starlink to search its satellites", and one button that lights that network (Find's own highlight, as the
//             chip does) and asks again once its satellites have landed.
//   deferred  some layers wait to be switched on: the search covers only what is loaded, and one button loads the rest.
//   loading   some layers are still on their way: said, and the search asks again by itself when they land (search.js).
//   unread    some layers could not be read: said, so "nothing" is not claimed of them.
//   none      everything that can be searched was: "Nothing called ..." as before.
//
// NO COUNT IS INVENTED. How many satellites a network has is known only once its catalogue is here (ui/networks.js, which
// counts the same way), and then this message is not shown. So the line has no number; it never guesses one.
//
// NOT AT BOOT. ui/search.js imports this with the search rows, when the field is first used.

import { COPY, t } from '../copy/en.js';
import '../copy/en.networks.js'; // COPY.networks.names: the networks' names, as the chips say them
import '../copy/en.searchwait.js';
import { CONSTELLATIONS, constellationById, recordInConstellation } from '../data/clouds.js';

/** The layer the constellations' satellites are drawn from (ui/find.js showFleet lights them from it). */
export const NETWORK_LAYER = 'active';

// Layers that never hold records: main.js loadAllLayers skips them (scene/aurora.js and scene/weather/lightning.js fetch
// their own pictures), so "not loaded" would be said of them forever.
const NO_RECORDS = new Set(['aurora', 'lightning']);

/**
 * Why a query found nothing. `layers` the app's layer rows, `counts` a Map of layer id -> records loaded, `reported` the
 * ids that have answered (sr:layer). Returns { kind: 'network'|'deferred'|'loading'|'unread'|'none', network?, layers }.
 * Pure.
 */
export function missKind(query, layers, counts, reported) {
  const Q = String(query || '').trim().toUpperCase();
  const has = (id) => ((counts && counts.get(id)) || 0) > 0;
  const live = (Array.isArray(layers) ? layers : []).filter((l) => l && l.id && !l.forcedOff && l.enabled !== false && !NO_RECORDS.has(l.draw));
  if (Q && live.some((l) => l.id === NETWORK_LAYER) && !has(NETWORK_LAYER)) {
    const c = CONSTELLATIONS.find((k) => k.names.test(Q));
    if (c) return { kind: 'network', network: c.id, layers: [NETWORK_LAYER] };
  }
  const waiting = live.filter((l) => !has(l.id));
  const ids = (list) => list.map((l) => l.id);
  const deferred = waiting.filter((l) => l.deferred);
  if (deferred.length) return { kind: 'deferred', layers: ids(deferred) };
  const loading = waiting.filter((l) => !(reported && reported.has(l.id)));
  if (loading.length) return { kind: 'loading', layers: ids(loading) };
  if (waiting.length) return { kind: 'unread', layers: ids(waiting) };
  return { kind: 'none', layers: [] };
}

function layerRows(ctx) {
  const l = ctx && ctx.layers;
  if (Array.isArray(l)) return l;
  if (l && Array.isArray(l.LAYERS)) return l.LAYERS;
  if (l && Array.isArray(l.list)) return l.list;
  return [];
}

function countsOf(ctx) {
  const counts = new Map();
  let all = [];
  try { all = typeof ctx.records === 'function' ? ctx.records() || [] : []; } catch { all = []; }
  for (const r of all) if (r && r.layer) counts.set(r.layer, (counts.get(r.layer) || 0) + 1);
  return counts;
}

const networkName = (id) => (COPY.networks && COPY.networks.names && COPY.networks.names[id]) || id;

/**
 * The line and its one button, in `host` before `before` (ui/search.js: under the miss line, above the list). `again()`
 * asks the search again once what the button fetched has landed. `reported` is search.js's set of layers that have answered.
 */
export function mountWait(ctx, host, before, again, reported) {
  const W = COPY.searchWait;
  const root = document.createElement('div');
  root.className = 'sr-search__wait';
  root.hidden = true;
  const line = document.createElement('p');
  line.className = 'sr-search__waitline';
  line.setAttribute('role', 'status');
  line.setAttribute('aria-live', 'polite');
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'ui-btn ui-btn--secondary ui-btn--sm sr-search__waitbtn';
  btn.hidden = true;
  root.append(line, btn);
  host.insertBefore(root, before || null);
  let shown = null; // the decision the button acts on
  let working = false;

  // pointerdown would blur the field and close the list under the finger (search.js does the same for its rows).
  btn.addEventListener('pointerdown', (e) => e.preventDefault());
  btn.addEventListener('click', async () => {
    const d = shown;
    if (!d || working) return;
    working = true;
    btn.disabled = true;
    const name = d.network ? networkName(d.network) : '';
    btn.textContent = d.kind === 'network' ? t(W.lighting, { name }) : W.loadingRest;
    try {
      if (d.kind === 'network') await lightNetwork(d.network);
      else await loadRest(d.layers);
    } catch { /* what did land is searched below */ }
    working = false;
    btn.disabled = false;
    again();
  });

  async function lightNetwork(id) {
    const c = constellationById(id);
    const f = typeof ctx.wantFind === 'function' ? await ctx.wantFind() : null;
    if (c && f && f.highlight && typeof f.highlight.set === 'function') {
      // Find's own name for the fleet on the pill when its words are here, as the chip and Find say it.
      const fleets = COPY.breakups && COPY.breakups.fleets;
      await f.highlight.set({ name: (fleets && fleets[id]) || networkName(id), test: (r) => recordInConstellation(r, c), layers: [NETWORK_LAYER] });
      return;
    }
    await loadRest([NETWORK_LAYER]);
  }

  async function loadRest(ids) {
    if (typeof ctx.loadLayerNow !== 'function') return;
    const rows = layerRows(ctx).filter((l) => ids.includes(l.id));
    await Promise.all(rows.map((l) => Promise.resolve(ctx.loadLayerNow(l)).catch(() => null)));
  }

  return {
    /** Why `query` found nothing, from what is loaded now. */
    decide(query) {
      return missKind(query, layerRows(ctx), countsOf(ctx), reported);
    },
    /** Show what `d` says about `quoted` (the query as search.js quotes it); hidden for `none`. Returns whether shown. */
    paint(d, quoted) {
      shown = d && d.kind !== 'none' ? d : null;
      root.hidden = !shown;
      if (!shown) return false;
      const name = shown.network ? networkName(shown.network) : '';
      line.textContent = shown.kind === 'network' ? t(W.network, { name })
        : shown.kind === 'deferred' ? t(W.deferred, { q: quoted })
          : shown.kind === 'loading' ? t(W.loading, { q: quoted })
            : t(W.unread, { q: quoted });
      const act = shown.kind === 'network' || shown.kind === 'deferred';
      btn.hidden = !act;
      if (act && !working) {
        btn.textContent = shown.kind === 'network' ? t(W.light, { name }) : W.loadRest;
        btn.title = shown.kind === 'network' ? t(W.lightTitle, { name }) : W.loadRestTitle;
      }
      return true;
    },
    busy: () => working,
  };
}
