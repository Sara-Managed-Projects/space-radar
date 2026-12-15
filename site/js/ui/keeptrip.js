// ui/keeptrip.js -- "Keep for offline" on a trip's intro (internal #551, from #390).
//
// Contract: tripAssets(tour, env) -> { urls, voice, models, maps, beds, other }   pure
//           keptTier(quality) -> 0|1|2                                              pure: the highest texture tier the visit may reach
//           deepFilesOf(profile) -> [path]                                       pure: a deep-sky hero's files
//           keepTrip(urls, opts) -> Promise<{ done, failed, bytes }>               the fetching
//           keptRow(ctx, tour) -> HTMLElement | null                                the row's button and its line
//           readKept(storage), writeKept(storage, id, row), KEPT_KEY
//
// WHAT IT DOES. The service worker (site/sw.js) keeps what a visitor has used, so a trip is offline
// only after it was played once on that browser. A teacher before a lesson needs one action: this
// one fetches everything the trip would ask for -- the voice of each stop, the models and maps of
// what it flies to, the music of the places it visits, the stings and its picture -- and the worker
// answers each fetch from its own cache next time (its `asset` routes keep every 200 they see; this
// file touches nothing of the worker). It does NOT keep live data (weather, storms, the satellites'
// elements): data/sources.js keeps its own copies with their ages, and the line under the button
// says so.
//
// THE LIST IS COMPUTED, NOT TYPED. Every address comes from the same registries the trip itself
// reads: registry/narration.yaml (data/narration.js), the models (scene/realmodels.js), the maps
// (data/textures.js), the beds (data/audio.js). tests/test_keeptrip.mjs holds that every address
// of every trip is a file that exists in site/ and in a folder the worker keeps.
//
// LAZY: imported by ui/tripframe.js when the intro is drawn; never at boot (tests/test_boot_diet.mjs).
import { COPY, t, fmt } from '../copy/en.js';
import '../copy/en.later.js';
import { iconFrom } from './icons.js';
import { clipKey, clipRow } from '../audio/narration.js';
import { pickFormat, rungOf } from '../audio/pick.js';
import { parseFrame } from '../propagate/frames.js';
import { held } from '../data/safe.js';

export const KEPT_KEY = 'sr.kept';
/** How many files are fetched at once: a classroom's connection is shared. */
export const AT_ONCE = 3;

const DOWNLOAD = [['path', { d: 'M12 15V3' }], ['path', { d: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4' }], ['path', { d: 'm7 10 5 5 5-5' }]];

/** The folders the worker keeps as `asset` (site/sw.js ASSET_DIRS); anything else would be fetched and not kept. */
export const KEPT_DIRS = ['textures/', 'models/', 'audio/', 'images/', 'og/', 'data/'];

/** What the deep layers fetch when their stage is entered (scene/deep/localvolume.js, and scene/deep/galclusters.js: 0076 W4-b): tests/test_keeptrip.mjs holds the names. */
export const STAGE_FILES = { 'local-group': ['data/deep/localvolume.json', 'data/deep/localvolume.bin', 'data/deep/galclusters.json', 'data/deep/galclusters.bin'] };
/** The microwave background's map (scene/deep/cmb.js MAP_URL), and the share of its radius from which it is fetched (scene/shells.js CMB_LOAD_RATIO). */
export const CMB_MAP = 'images/deep/cmb/wmap-ilc-9yr.webp';
export const CMB_LOAD_RATIO = 0.2;

const plain = (file) => typeof file === 'string' && file.length > 0 && !file.includes('{') && !file.startsWith('/') && !file.includes('..');

/** The world a stop's target stands on, or null: a world itself, or a record fixed to one. Pure. */
/** 0078 r14-neb-b: the heroes whose light is their photograph's file (scene/deep/lmc.js the LMC's and the Tarantula's, smc.js the SMC's). */
export const HERO_PICTURES = { 'dso-lmc': ['dso-lmc', 'dso-tarantula-nebula'], 'dso-tarantula-nebula': ['dso-lmc', 'dso-tarantula-nebula'], 'dso-smc': ['dso-smc'] };

export function worldOfTarget(target, recordById) {
  if (!target) return null;
  if (target.world) return String(target.world);
  const id = target.record || target.site;
  if (!id || typeof recordById !== 'function') return null;
  const record = recordById(id);
  const frame = record && record.frame ? parseFrame(record.frame) : null;
  return frame && frame.kind === 'fixed' && frame.world ? frame.world : null;
}

/**
 * Every file a trip would ask for, relative to the page, and how many of each kind.
 *
 * @param {object} tour  a trip from data/tours.js (stops with their targets)
 * @param {object} env
 *   narration   data/narration.js NARRATION (clips and base)
 *   textures    data/textures.js TEXTURES
 *   audioRows   data/audio.js rows ({id, file, twin?}) for the beds and the stings
 *   recordById  id -> record | null
 *   realModelFor  record -> { file?, map? } | null
 *   canPlay     audio element canPlayType, to pick Opus or AAC as the engine would
 *   tier        the highest texture tier the device may wear during the visit (0, 1, 2): its ceiling
 *               while the tier is still promoted (a later promotion asks for the sharper maps, which
 *               must already be kept; internal #564), else the tier it is at
 *   month       the clock's month (1-12), for the Earth's monthly day map; unset: that map is left out
 *   isLadder    stage id -> bool, for the music
 *   voice       false when the voice is not wanted (the clips are then left out)
 *   pictures    data/nebulae.js NEBULAE: the photographs' files, read by the heroes HERO_PICTURES names
 *   deepFiles   record id -> the files its deep-sky hero fetches (images/deep/, data/deep/), or [] (spec 0075 stage f)
 *   cmbFromKm   how far from the Sun a stop must stand for scene/shells.js to fetch the microwave
 *               background's map (CMB_LOAD_RATIO x cosmology.js cmbLy, in km); unset: never (spec 0076 W2-d)
 */
export function tripAssets(tour, env) {
  const e = env || {};
  const out = { urls: [], voice: 0, models: 0, maps: 0, beds: 0, other: 0 };
  if (!tour) return out;
  const seen = new Set();
  const add = (kind, url) => {
    if (!plain(url) || seen.has(url)) return;
    seen.add(url);
    out.urls.push(url);
    out[kind] += 1;
  };
  const stops = Array.isArray(tour.stops) ? tour.stops : [];

  // The voice: a clip and its captions for each stop that has one, in the format the engine would pick.
  const N = e.narration;
  if (N && N.clips && e.voice !== false) {
    for (const stop of stops) {
      const key = clipKey(tour.id, stop.id);
      if (!Object.prototype.hasOwnProperty.call(N.clips, key)) continue;
      const row = clipRow(N.base || 'audio/narration', key);
      for (const f of pickFormat(row, e.canPlay).slice(0, 1)) add('voice', f);
      add('voice', row.vtt);
    }
  }

  // The models of what it flies to, and the maps of the worlds it visits.
  const worlds = new Set();
  const stageIds = new Set();
  if (tour.stage) stageIds.add(tour.stage);
  for (const stop of stops) {
    if (stop.stage) stageIds.add(stop.stage);
    const target = stop.target || null;
    const w = worldOfTarget(target, e.recordById);
    if (w) { worlds.add(w); stageIds.add(w); }
    const id = target && (target.record || target.site);
    if (id && typeof e.recordById === 'function' && typeof e.realModelFor === 'function') {
      const record = e.recordById(id);
      const real = record ? e.realModelFor(record) : null;
      if (real && real.file) {
        add('models', `models/${real.file}`);
        if (real.map) add('maps', `textures/${real.map}`);
      }
    }
  }
  // A deep-sky stop draws its hero (scene/deep/) near enough, or its glow: the hero's files under images/ and
  // data/ the worker keeps only once fetched (spec 0075 stage f). No photograph is laid on the sky since 0078
  // r14-neb-b; the Magellanic Clouds' heroes take their light from their photographs' files (HERO_PICTURES).
  const pictures = new Map((Array.isArray(e.pictures) ? e.pictures : []).map((row) => [`dso-${row.id}`, row.file]));
  for (const stop of stops) {
    const id = stop.target && stop.target.record;
    if (!id) continue;
    for (const rid of HERO_PICTURES[id] || []) { const pic = pictures.get(rid); if (pic) add('other', String(pic).replace(/^site\//, '')); }
    const deep = typeof e.deepFiles === 'function' ? e.deepFiles(id) : null;
    for (const f of Array.isArray(deep) ? deep : []) add('other', String(f).replace(/^site\//, ''));
  }

  // A deep layer drawn on a stage the trip visits (heroes.js DEEP_LAYERS: the local volume on the Local
  // Group's rung), and the microwave background's map for a stop that stands far enough out that
  // scene/shells.js fetches it (spec 0076 W2-d). Both files are fetched once and kept like a hero's.
  for (const id of stageIds) for (const f of STAGE_FILES[id] || []) add('other', f);
  const far = Number(e.cmbFromKm);
  if (far > 0 && stops.some((s) => s.target && s.target.world === 'sun' && Number(s.distance_km) >= far)) add('other', CMB_MAP);

  const tier = Number.isFinite(e.tier) ? e.tier : 0;
  const month = Math.min(12, Math.max(1, Math.round(Number(e.month) || 0)));
  for (const row of Array.isArray(e.textures) ? e.textures : []) {
    // A world the trip visits, and what scene/texturetiers.js fetches whatever the stop (`when: idle`: the Earth and the Milky Way).
    if (!row || !(worlds.has(row.world) || row.when === 'idle')) continue;
    // The cheapest file first (what a world shows at once), and the best the device earns. A monthly file is the clock's month.
    const files = (row.files || []).filter((f) => f && f.tier >= 0 && f.tier <= tier)
      .map((f) => ({ tier: f.tier, file: f.monthly && Number(e.month) > 0 ? String(f.file).replace('{mm}', String(month).padStart(2, '0')) : f.file }))
      .filter((f) => plain(f.file)).sort((a, b) => a.tier - b.tier);
    if (files.length) add('maps', files[0].file);
    if (files.length > 1) add('maps', files[files.length - 1].file);
  }

  // The music of the places it goes through, and the stings.
  const rungs = new Set();
  for (const id of stageIds) rungs.add(rungOf(id, typeof e.isLadder === 'function' ? e.isLadder(id) : false));
  for (const row of Array.isArray(e.audioRows) ? e.audioRows : []) {
    if (!row || !row.id) continue;
    const bed = /^bed-(.+)$/.exec(row.id);
    const sting = /^sting-/.test(row.id);
    if (!(sting || (bed && rungs.has(bed[1])))) continue;
    for (const f of pickFormat({ file: row.file, twin: row.twin }, e.canPlay).slice(0, 1)) add('beds', f);
  }

  // The trip's picture.
  add('other', `images/trips/${encodeURIComponent(String(tour.id))}.webp`);
  return out;
}

/**
 * The files a deep-sky hero's profile names (registry/deepsky-heroes/<id>.yaml, mirrored to
 * data/hero-<id>.js): every `images/deep/...` or `data/deep/...` path anywhere in it, a field or a
 * source line, once each. Pure. The profile is the hero's own word for what it draws from, so the
 * list follows it rather than a table here. A hero held by data/safe.js GAIA_HOLD has none.
 */
export function deepFilesOf(profile) {
  if (profile && held('heroes', profile.id)) return []; // data/safe.js GAIA_HOLD: a held hero is never fetched, and its files are not served
  let text = '';
  try { text = JSON.stringify(profile || {}); } catch { return []; }
  const out = [];
  for (const m of text.matchAll(/(?:site\/)?((?:images|data)\/deep\/[A-Za-z0-9_./-]+\.(?:webp|png|jpg|bin|json|ktx2))/g)) {
    if (!out.includes(m[1]) && !m[1].includes('..')) out.push(m[1]);
  }
  return out;
}

/**
 * Fetch every address, AT_ONCE at a time, counting. Never rejects: a file that did not come is
 * counted in `failed` and the rest go on. `onProgress({ done, failed, total })` after each.
 */
export async function keepTrip(urls, opts = {}) {
  const doFetch = opts.fetch || ((u) => fetch(u, { credentials: 'same-origin' }));
  const list = Array.isArray(urls) ? urls.slice() : [];
  const total = list.length;
  const state = { done: 0, failed: 0, bytes: 0 };
  let next = 0;
  const worker = async () => {
    while (next < list.length) {
      const url = list[next++];
      try {
        const res = await doFetch(url);
        if (!res || res.ok === false) throw new Error(`HTTP ${res ? res.status : 'none'}`);
        // Read to the end: the worker keeps the answer it is given only when it is whole.
        const bytes = await res.arrayBuffer();
        state.bytes += bytes.byteLength;
        state.done += 1;
      } catch {
        state.failed += 1;
      }
      if (typeof opts.onProgress === 'function') opts.onProgress({ ...state, total });
    }
  };
  await Promise.all(Array.from({ length: Math.min(AT_ONCE, Math.max(1, total)) }, worker));
  return { ...state };
}

/** What this browser has kept: trip id -> { n, bytes, at }. */
export function readKept(storage) {
  try {
    const s = storage === undefined ? globalThis.localStorage : storage;
    const raw = s ? JSON.parse(s.getItem(KEPT_KEY) || '{}') : {};
    return raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
  } catch { return {}; }
}

export function writeKept(storage, id, row) {
  try {
    const s = storage === undefined ? globalThis.localStorage : storage;
    if (!s) return;
    const all = readKept(s);
    all[id] = row;
    s.setItem(KEPT_KEY, JSON.stringify(all));
  } catch { /* a browser that refuses storage just forgets */ }
}

/** "6.1 MB" / "480 kB", from bytes. Pure. */
export function sizeWords(bytes) {
  const b = Number(bytes) || 0;
  if (b >= 1e6) return `${fmt.num(b / 1e6, 1)} MB`;
  return `${fmt.int(Math.max(1, Math.round(b / 1e3)))} kB`;
}

/** Whether a worker is in charge of this page, so that a fetch is also a keep. */
export function workerKeeps(ctx, nav = typeof navigator !== 'undefined' ? navigator : null) {
  return !!(ctx && ctx.net && ctx.net.worker === 'register' && nav && nav.serviceWorker && nav.serviceWorker.controller);
}

/**
 * The button and the line under it, for the quiet row of the intro: `{ button, note }`, or null
 * where no worker keeps anything (a private window, `?sw=0`, an automated browser, http).
 * `env` is tripAssets()'s, supplied by the caller (ui/tripframe.js reads the registries it already has).
 */
export function keptRow(ctx, tour, env, { storage } = {}) {
  if (!tour || !workerKeeps(ctx)) return null;
  const K = COPY.keepTrip;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'sr-tripsheet__quiet sr-tripsheet__keep';
  const label = document.createElement('span');
  const note = document.createElement('p');
  note.className = 'sr-tripsheet__note sr-tripsheet__keepnote';
  note.setAttribute('role', 'status');
  note.hidden = true;
  const paint = (text, title, busy) => {
    label.textContent = text;
    button.title = title;
    button.disabled = !!busy;
    button.setAttribute('aria-busy', busy ? 'true' : 'false');
  };
  button.appendChild(iconFrom('download', DOWNLOAD, 16));
  button.appendChild(label);
  const kept = readKept(storage)[tour.id];
  if (kept && kept.n) {
    paint(K.kept, K.keptTitle, false);
    note.textContent = t(K.keptNote, { n: fmt.int(kept.n), size: sizeWords(kept.bytes) });
    note.hidden = false;
  } else {
    paint(K.keep, K.keepTitle, false);
  }
  button.addEventListener('click', async () => {
    const plan = tripAssets(tour, env);
    if (!plan.urls.length) return;
    paint(t(K.keeping, { done: fmt.int(0), total: fmt.int(plan.urls.length) }), K.keepTitle, true);
    note.hidden = true;
    const result = await keepTrip(plan.urls, {
      onProgress: (p) => paint(t(K.keeping, { done: fmt.int(p.done + p.failed), total: fmt.int(p.total) }), K.keepTitle, true),
    });
    if (result.failed === 0) {
      writeKept(storage, tour.id, { n: result.done, bytes: result.bytes, at: Date.now() });
      paint(K.kept, K.keptTitle, false);
      note.textContent = t(K.keptNote, { n: fmt.int(result.done), size: sizeWords(result.bytes) });
    } else {
      paint(K.again, K.keepTitle, false);
      note.textContent = t(K.failedNote, { done: fmt.int(result.done), total: fmt.int(plan.urls.length) });
    }
    note.hidden = false;
  });
  return { button, note };
}

/** The texture tier a visit may reach: the device's ceiling while Auto still promotes, else the tier it is at. Pure. */
export function keptTier(q) {
  if (!q || !Number.isFinite(q.tier)) return 0;
  const auto = typeof q.plan === 'function' ? q.plan().promote : false;
  return auto && Number.isFinite(q.ceiling) ? Math.max(q.tier, q.ceiling) : q.tier;
}

/**
 * keptRow() with its registries read from the app: what ui/tripframe.js calls, once the intro is
 * on screen. Resolves to `{ button, note }` or null (no worker keeps anything here).
 */
export async function keptRowFor(ctx, tour) {
  if (!tour || !workerKeeps(ctx)) return null;
  const [N, X, A, R, S, P, H, C] = await Promise.all([
    import('../data/narration.js'), import('../data/textures.js'), import('../data/audio.js'),
    import('../scene/realmodels.js'), import('../scene/stage.js'), import('../data/nebulae.js'),
    import('../scene/deep/heroes.js'), import('../data/cosmology.js'),
  ]);
  // Only the heroes this trip visits have their profiles read (each is a few kB, never at boot).
  const visits = new Set((tour.stops || []).map((s) => s.target && s.target.record).filter(Boolean));
  const deep = new Map();
  await Promise.all(H.HEROES.filter((h) => visits.has(h.record)).map((h) => h.profile().then((m) => {
    deep.set(h.record, deepFilesOf(m.HERO || m.default || m));
  }).catch(() => { /* no profile, no files: the stop keeps its glow */ })));
  let probe = null;
  const canPlay = (type) => {
    try {
      if (!probe && typeof Audio === 'function') probe = new Audio();
      return probe ? probe.canPlayType(type) : '';
    } catch { return ''; }
  };
  const env = {
    narration: N.NARRATION,
    textures: X.TEXTURES,
    audioRows: A.AUDIO,
    recordById: typeof ctx.recordById === 'function' ? ctx.recordById : null,
    realModelFor: R.realModelFor,
    canPlay,
    // The ceiling while the tier is promoted by itself (a promotion mid-trip asks for the sharper maps); a chosen quality stays where it is.
    tier: keptTier(ctx.quality),
    month: new Date().getUTCMonth() + 1,
    isLadder: S.isLadderStage,
    pictures: P.NEBULAE,
    deepFiles: (id) => deep.get(id) || [],
    cmbFromKm: CMB_LOAD_RATIO * C.cmbLy() * 9460730472580.8,
  };
  return keptRow(ctx, tour, env);
}
