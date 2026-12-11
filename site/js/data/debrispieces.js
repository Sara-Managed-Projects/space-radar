// data/debrispieces.js -- which kind of piece a tracked fragment is drawn as (collection D1, debris; registry/models.yaml `debris-*`).
//
// Contract (pure, no three.js):
//   DEBRIS_PIECES                 -> { id: { file, name, sizeM } } the eleven piece files under site/models/
//   PAYLOAD_POOL, STAGE_POOL      -> piece ids, repeated by how common that kind of piece is
//   fromStage(name)               -> true when a catalogue name says the fragment came off a rocket stage
//   debrisPieceFor(record)        -> a scene/realmodels.js route ({ file, build, colour, name, generic, axes }) or null
//
// WHAT IS MEASURED AND WHAT IS OURS. Nobody photographs a tracked fragment: radar sees a few centimetres to a metre of
// something, and a catalogue name says only what it came off. What IS measured is what breakups leave. NASA and the
// University of Florida broke a purpose-built satellite in the lab (DebriSat, 2014; "close to 300,000 fragments of size 2 mm and larger", ODQN 29-1)
// and sorted every piece into six shapes: flat plate, bent plate, straight rod, bent rod, lump ("nugget") and flexible
// (multi-layer insulation). Below 2 cm flat plates lead, mostly carbon-fibre composite; above 2 cm lumps lead, mostly
// metal (NASA ODPO, Orbital Debris Quarterly News 28-4, 2024; Cowardin et al., AMOS 2023). No share per shape was
// published, so the pools below are OURS: every shape class is in them, plates and lumps most often. A rocket stage breaks into its own skin, domes and engine parts.
// So a fragment is drawn as ONE KIND OF PIECE its parent would leave, picked by its catalogue number: the same fragment
// is the same piece on every machine, a cloud of them is many different pieces, and the card says "the kind of thing,
// not this exact one" (`generic`). The shapes are tools/blender/debris_fragments.py.

export const DEBRIS_PIECES = {
  'mli-gold': { file: 'debris-mli-gold.glb', name: 'a torn piece of gold insulation blanket', sizeM: 0.5 },
  'mli-silver': { file: 'debris-mli-silver.glb', name: 'a torn piece of silver insulation blanket', sizeM: 0.45 },
  'solar-shard': { file: 'debris-solar-shard.glb', name: 'a broken piece of solar array', sizeM: 0.4 },
  honeycomb: { file: 'debris-honeycomb.glb', name: 'a torn piece of honeycomb panel', sizeM: 0.6 },
  'cfrp-plate': { file: 'debris-cfrp-plate.glb', name: 'a bent carbon-fibre plate', sizeM: 0.3 },
  strut: { file: 'debris-strut.glb', name: 'a bent aluminium strut', sizeM: 0.7 },
  'box-chunk': { file: 'debris-box-chunk.glb', name: 'a torn-open electronics box', sizeM: 0.25 },
  boom: { file: 'debris-boom.glb', name: 'a bent antenna boom', sizeM: 0.9 },
  'tank-skin': { file: 'debris-tank-skin.glb', name: 'a piece of rocket tank wall', sizeM: 1.2 },
  'dome-piece': { file: 'debris-dome-piece.glb', name: 'a piece of a rocket tank dome', sizeM: 0.9 },
  'nozzle-shard': { file: 'debris-nozzle-shard.glb', name: 'a piece of a rocket nozzle', sizeM: 0.7 },
};

/** A satellite's breakup. Tracked pieces are 10 cm and up, and above 2 cm DebriSat's lumps were the most numerous (mostly
 * metal), so the lump is the commonest entry; one each of the plates (composite, honeycomb, array), two of blanket, a strut and
 * a boom. The shares are OURS. */
export const PAYLOAD_POOL = ['cfrp-plate', 'honeycomb', 'solar-shard', 'mli-gold', 'mli-silver', 'strut', 'boom', 'box-chunk', 'box-chunk', 'box-chunk'];
/** A stage's breakup: its tank wall most, then domes, struts, blanket and engine parts. */
export const STAGE_POOL = ['tank-skin', 'tank-skin', 'tank-skin', 'dome-piece', 'dome-piece', 'strut', 'mli-silver', 'nozzle-shard', 'cfrp-plate', 'tank-skin'];

// The launcher words a stage's fragments carry in CelesTrak's names (SL-14 DEB, CZ-4 DEB, DELTA 1 DEB, THOR ABLESTAR DEB,
// TITAN 3C TRANSTAGE DEB, ATLAS 5 CENTAUR DEB, BREEZE-M DEB, PEGASUS DEB...). A whole word at the start of the name.
const STAGE_WORDS = /^(sl-\d+|cz-\d+[a-z]?|delta|atlas|ariane|pegasus|titan|thor|thorad|agena|centaur|scout|minotaur|taurus|falcon|electron|h-1|h-2a?|h-2b|h3|pslv|gslv|lvm3|breeze|briz|fregat|blok|kosmos-3m|tsyklon|zenit|proton-m|vega|epsilon|long march|kuaizhou|ceres|zhuque|hyperbola|antares)\b/i;

export function fromStage(name) {
  return STAGE_WORDS.test(String(name || '').trim());
}

// 32-bit integer hash -> [0, 1): no Math.random in this project, the same piece on every machine.
function hash01(n) {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
function seedOf(s) {
  let h = 2166136261;
  const str = String(s);
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h | 0;
}

// WHAT IS A FRAGMENT (the lead's review of #1612). The class `debris` is not enough: a layer may give it to whole objects (the
// re-entries: Skylab, Tiangong-1), and the famous derelicts (Envisat, Seasat) are dead satellites, not pieces. A record gets a
// piece only when CelesTrak's own object type says DEB -- every record of the `debris-field` layer is read from the catalogue by
// that type (data/satcat.js kindOf, data/tracked.js) -- or when its catalogue name says it is a piece. Never a derelict.
export const FRAGMENT_WORDS = /\bDEB\b|\bDEBRIS\b|\bFRAG(MENT)?S?\b|\bSHRAPNEL\b|\bCOOLANT\b|\bSHROUD\b|\bFAIRING\b|\bADAPTER\b|\bPLAT\b|\bSPACER\b/i;
/** True when the record is a fragment: klass debris, and its object type or its name says so, and not a dead craft. */
export function isFragment(record) {
  if (!record || record.klass !== 'debris') return false;
  const meta = record.meta || {};
  if (meta.derelict || meta.objectType === 'PAY' || meta.objectType === 'PAYLOAD' || meta.objectType === 'R/B') return false;
  if (meta.objectType === 'DEB' || record.layer === 'debris-field') return true;
  return FRAGMENT_WORDS.test(String(record.name || ''));
}

const routes = new Map();
/** The route for a fragment (isFragment), or null for anything else. */
export function debrisPieceFor(record) {
  if (!isFragment(record)) return null;
  const meta = record.meta || {};
  const norad = meta.noradId ?? meta.catalogueNumber;
  const pool = fromStage(record.name) ? STAGE_POOL : PAYLOAD_POOL;
  const id = pool[Math.floor(hash01(seedOf(norad != null ? `n${norad}` : `r${record.id}`)) * pool.length) % pool.length];
  let route = routes.get(id);
  if (!route) {
    const p = DEBRIS_PIECES[id];
    route = { file: p.file, build: 'piece', colour: 'debris', name: p.name, generic: true, axes: 'app', piece: id };
    routes.set(id, route);
  }
  return route;
}
