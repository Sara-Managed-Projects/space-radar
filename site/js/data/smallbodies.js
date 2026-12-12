// data/smallbodies.js -- the shape an asteroid or a minor moon is drawn with when it has none of its own (collection A1;
// tools/blender/small_bodies.py, registry/models.yaml `smallbody-*`).
//
// Contract (pure, no three.js):
//   SMALL_BODIES                 -> { id: { file, name } } the six illustrative shapes under site/models/
//   ROUND_ABOVE_KM               -> a body this wide or wider is round (self-gravity), and keeps the round procedural shape
//   albedoOf(record)             -> the geometric albedo used for its grey: from H and the diameter when both are known, else a default
//   greyOf(albedo)               -> '#rrggbb', the lightness rule of the real small bodies (realmodels.js, 0079 B1)
//   smallBodyFor(record)         -> a scene/realmodels.js route ({ file, build, colour, tint, world, name, generic, ... }) or null
//
// WHAT IS MEASURED AND WHAT IS OURS. Seventeen asteroids and Saturn's small moons have their real shapes (realmodels.js, routed
// first). For the hundred thousand others nobody has a shape: what IS known is what kinds of shape the imaged ones come in
// (Bennu and Ryugu spinning tops, Itokawa a contact binary, Eros elongated, Ida and Mathilde cratered, Steins a faceted diamond,
// Lutetia a wedge), that small ones are mostly rubble piles and big ones mostly battered monoliths, and, for many, the size and
// the brightness. So a body is drawn as ONE KIND of shape picked by its id (the same on every machine), weighted by its size, in
// a grey from its albedo where H and the diameter give one. The card says "the kind of thing, not this exact one" (`generic`).

export const SMALL_BODIES = {
  'spinning-top': { file: 'smallbody-spinning-top.glb', name: 'a spinning-top rubble pile, like Bennu and Ryugu' },
  'contact-binary': { file: 'smallbody-contact-binary.glb', name: 'a contact binary, two lobes resting together, like Itokawa' },
  elongated: { file: 'smallbody-elongated.glb', name: 'an elongated, grooved body, like Eros' },
  cratered: { file: 'smallbody-cratered.glb', name: 'a heavily cratered body, like Ida and Mathilde' },
  diamond: { file: 'smallbody-diamond.glb', name: 'a faceted, diamond-shaped body, like Steins' },
  wedge: { file: 'smallbody-wedge.glb', name: 'a wedge-shaped body with one great flat face, like Lutetia' },
};

/** Above about 400 km a body pulls itself round (Ceres, Vesta's near-roundness, the big moons): no irregular shape. */
export const ROUND_ABOVE_KM = 400;

/** Layers that draw no model for an asteroid (data/layers.js `noModel` and not a moon layer). */
export const NO_MODEL_LAYERS = new Set(['pha']);

// The pools (OURS): under 1 km mostly rubble piles and binaries (fast rotators are spun into tops, a sixth of NEOs are binary);
// above, battered monoliths. Unknown size: all six.
const SMALL = ['spinning-top', 'spinning-top', 'spinning-top', 'contact-binary', 'contact-binary', 'elongated', 'cratered', 'diamond'];
const LARGE = ['cratered', 'cratered', 'cratered', 'elongated', 'elongated', 'wedge', 'wedge', 'contact-binary', 'diamond'];
const ANY = Object.keys(SMALL_BODIES);

/** Albedo defaults (OURS, typical): a near-Earth asteroid (S-types dominate the bright ones found) and a planet's minor moon
 * (the irregular moons of the giants are dark, 0.04 to 0.06). */
export const DEFAULT_ALBEDO = { asteroid: 0.14, moon: 0.05 };

/** p = (1329 km / D x 10^(-H/5))^2, the standard relation of size, absolute magnitude and geometric albedo. */
export function albedoOf(record) {
  const meta = (record && record.meta) || {};
  const H = Number(meta.absoluteMagnitude), D = Number(meta.diameterKm);
  if (Number.isFinite(H) && Number.isFinite(D) && D > 0) {
    const p = (1329 / D * Math.pow(10, -H / 5)) ** 2;
    if (p > 0.01 && p < 1) return p;
  }
  return record && record.klass === 'moon' ? DEFAULT_ALBEDO.moon : DEFAULT_ALBEDO.asteroid;
}

/** The real small bodies' rule: lightness 0.5 x (albedo / 0.21)^0.55, held to 0.12..0.98, then rounded to steps of 0.08 (so 0.16..0.96, within ±0.04 of the rule); a faintly warm grey. The mottle map darkens it by 5 to 23 % more. */
export function greyOf(albedo) {
  // in steps of 0.08: each grey is one parse of the file (with its two maps) in realmodels.js's cache, so a hundred thousand albedos make at most 12
  const L = Math.round(Math.max(0.12, Math.min(0.98, 0.5 * Math.pow(Math.max(0.005, albedo) / 0.21, 0.55))) / 0.08) * 0.08;
  const c = (k) => Math.round(Math.max(0, Math.min(1, L * k)) * 255).toString(16).padStart(2, '0');
  return `#${c(1.02)}${c(1.0)}${c(0.96)}`;
}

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

/** The route for an asteroid or a minor moon that no other route drew, or null (wrong class, or round). */
export function smallBodyFor(record) {
  if (!record || (record.klass !== 'asteroid' && record.klass !== 'moon')) return null;
  const meta = record.meta || {};
  // NOT: a companion drawn at its parent's place (it would sit on the parent and read as it); the far bodies and the interstellar
  // visitors (their own rows, and 'Oumuamua is far longer and flatter than any of these); the candidate dwarf planets; and the layers
  // that draw no model at all (the hazardous asteroids: a card must not name a shape the map never shows).
  if (meta.atParent || meta.farKind || record.layer === 'far-bodies' || /^interstellar-/.test(String(record.id)) || NO_MODEL_LAYERS.has(record.layer)) return null;
  const D = Number(meta.diameterKm);
  if (Number.isFinite(D) && D >= ROUND_ABOVE_KM) return null;
  // a planet's minor moon is kilometres to hundreds of kilometres across even when its record gives no size: never a 300 m rubble pile
  const pool = !Number.isFinite(D) ? (record.klass === 'moon' ? LARGE : ANY) : D < 1 ? SMALL : LARGE;
  const id = pool[Math.floor(hash01(seedOf(`body:${record.id}`)) * pool.length) % pool.length];
  const p = SMALL_BODIES[id];
  // relief: the boulders and craters of the full model, baked into the file's object-space normal map; albedoMap: its gentle mottling,
  // multiplied by this body's grey (scripts/gen_smallbody_shapes.py)
  return { file: p.file, build: 'smallbody', colour: 'asteroid', tint: greyOf(albedoOf(record)), world: true, relief: true, albedoMap: true, name: p.name, generic: true, shape: id };
}
