// ui/systemcard.js -- what a card says about a planet or a star of a GENERATED system (internal #466).
//
// Contract, all pure, all exported for tests/test_systems_table.mjs:
//   knownLine(planet)            "Nobody has seen its surface. Its size and year are measured."
//   planetFacts(system, planet)  { radius, mass, rows: [[label, value], ...] } -- `radius` and `mass`
//                                replace the plain "1.7x Earth" when the number is an estimate
//   starRows(system)             [[label, value], ...]
//   generatedLine(system)        the drawing line on the system's stage
//
// THE RULE. The NASA Exoplanet Archive's composite table fills a missing radius from the mass and a
// missing mass from the radius; a radial-velocity mass is a least mass; the orbit's size is computed
// here when the table's own does not agree with the year (scripts/build-systems.py). Every one of
// those says so beside the number. The temperature and the habitable zone are computed, and their
// row's LABEL says "computed". "In the habitable zone" is printed from the row's `zone` and from
// nowhere else. Nothing here is typed per planet: every line is a template and a row.
import { COPY, t, fmt } from '../copy/en.js';
import '../copy/en.later.js';
import { phaseIsMeasured } from '../scene/systems.js';

const join = (words, C) => (words.length > 1 ? words.slice(0, -1).join(COPY.punctuation.listJoin) + C.and + words[words.length - 1] : words[0]);

export function knownLine(planet) {
  const C = COPY.starSystem;
  const measured = [];
  const estimated = [];
  if (planet.radiusFrom === 'measured') measured.push(C.what.size);
  else if (planet.radiusFrom === 'estimated') estimated.push(C.what.size);
  measured.push(C.what.year);
  if (planet.massFrom === 'measured') measured.push(C.what.mass);
  else if (planet.massFrom === 'least') measured.push(C.what.least);
  else if (planet.massFrom === 'estimated') estimated.push(C.what.mass);
  const out = [C.unseen, t(measured.length > 1 ? C.measuredMany : C.measuredOne, { what: join(measured, C) })];
  if (estimated.length) out.push(t(estimated.length > 1 ? C.estimatedMany : C.estimatedOne, { what: join(estimated, C) }));
  if (!planet.radiusFrom) out.push(t(C.unmeasuredOne, { what: C.what.size }));
  // An upper limit is neither measured nor estimated: the table says only what the planet cannot exceed.
  if (planet.massFrom === 'limit' && C.massLimitKnown) out.push(C.massLimitKnown);
  return out.join(' ');
}

export function planetFacts(system, planet, albedo = 0.3) {
  const C = COPY.starSystem;
  const R = C.rows;
  const rows = [[R.known, knownLine(planet)]];
  const n = (v) => fmt.smart(v);
  const radius = planet.radiusFrom === 'estimated' ? t(C.earthsEstimated, { n: n(planet.radiusEarths) })
    : !planet.radiusFrom ? C.sizeDefault : null;
  const mass = planet.massFrom === 'estimated' ? t(C.massEstimated, { n: n(planet.massEarths) })
    : planet.massFrom === 'least' ? t(C.massLeast, { n: n(planet.massEarths) })
      : planet.massFrom === 'limit' ? t(C.massLimit, { n: n(planet.massEarths) }) : null;
  rows.push([R.orbit, planet.periodFrom === 'kepler' && C.auYearComputed
    ? t(C.auYearComputed, { n: n(planet.aAu), y: fmt.int(Math.round(planet.periodDays / 365.25)) }) // 0079 a13: its year is worked out, not measured
    : t(planet.aFrom === 'kepler' ? C.auComputed : C.au, { n: n(planet.aAu) })]);
  if (Number.isFinite(planet.equilibriumK)) {
    rows.push([R.temperature, t(C.temperature, { k: fmt.int(planet.equilibriumK), c: fmt.int(Math.round(planet.equilibriumK - 273.15)), pct: fmt.int(Math.round(albedo * 100)) })]);
  }
  rows.push([R.zone, planet.circumbinary ? C.zoneNone.twoStars : planet.zone ? C.zone[planet.zone] : C.zoneNone[system.zoneMissing] || C.notMeasured]);
  rows.push(...markRows());
  return { radius, mass, rows };
}

/**
 * The one row every drawn system's star has, a hand-listed one (TRAPPIST-1) as much as a generated one: the
 * glow is drawn wider than the star at whole-system scale in both (scene/systems.js glowScale), and the card
 * says so. Seen missing on TRAPPIST-1's card, 2026-10-10 (internal #565).
 */
/**
 * How a system's planet is drawn (scene/systems.js MARK_PX, public #1713): the disc true to size, a dot to find it by from
 * far out. Every system planet's card, generated or hand-listed (TRAPPIST-1), has it.
 */
export function markRows() {
  const C = COPY.starSystem;
  return C.rows.planetMark && C.planetMarkValue ? [[C.rows.planetMark, C.planetMarkValue]] : [];
}

export function glowRows() {
  const C = COPY.starSystem;
  return [[C.rows.starGlow, C.starGlowValue]];
}

export function starRows(system) {
  const C = COPY.starSystem;
  const R = C.rows;
  const s = system.star;
  const rows = [];
  rows.push([R.starTemperature, Number.isFinite(s.teffK) ? t(C.kelvin, { n: fmt.int(s.teffK) }) : C.starWhite]);
  rows.push([R.starWidth, Number.isFinite(s.radiusSuns) ? t(COPY.card.values.suns, { n: fmt.smart(s.radiusSuns) }) : C.starPoint]);
  rows.push([R.starGlow, C.starGlowValue]);
  rows.push([R.starMass, Number.isFinite(s.massSuns) ? t(COPY.card.values.suns, { n: fmt.smart(s.massSuns) }) : C.notMeasured]);
  rows.push([R.planets, fmt.int(system.planets.length)]);
  const pair = system.binary || null;
  if (pair) {
    const c = pair.companion;
    rows.push([R.stars, C.starsBoth]);
    rows.push([R.companion, t(C.companionValue, {
      width: t(COPY.card.values.suns, { n: fmt.smart(c.radiusSuns) }),
      mass: t(COPY.card.values.suns, { n: fmt.smart(c.massSuns) }),
      k: fmt.int(c.teffK),
      derived: c.teffFrom === 'derived' ? C.companionDerived : '',
    })]);
  } else if (system.starsInSystem > 1) rows.push([R.stars, t(C.starsOne, { n: fmt.int(system.starsInSystem) })]);
  if (pair && system.zone) rows.push([R.zone, t(C.zoneBoth, { a: fmt.smart(system.zone.innerAu), b: fmt.smart(system.zone.outerAu) })]);
  else rows.push([R.zone, system.zone ? t(C.zoneRange, { a: fmt.smart(system.zone.innerAu), b: fmt.smart(system.zone.outerAu) }) : C.zoneNone[system.zoneMissing] || C.notMeasured]);
  return rows;
}

/**
 * The second star's own card (scene/systems.js companionRecord, public #1713): its temperature (a model value where the
 * paper derived it), width, mass and glow as the host's rows say them, its orbit round A, and the papers it was read from.
 */
export function companionRows(record) {
  const C = COPY.starSystem;
  const R = C.rows;
  const m = (record && record.meta) || {};
  const o = m.binaryOrbit || {};
  const suns = (n) => t(COPY.card.values.suns, { n: fmt.smart(n) });
  const rows = [];
  rows.push([R.starTemperature, Number.isFinite(m.teffK) ? t(C.kelvin, { n: fmt.int(m.teffK) }) + (m.teffFrom === 'derived' ? C.companionDerived : '') : C.starWhite]);
  rows.push([R.starWidth, Number.isFinite(m.radiusSuns) ? suns(m.radiusSuns) : C.starPoint]);
  rows.push([R.starMass, Number.isFinite(m.massSuns) ? suns(m.massSuns) : C.notMeasured]);
  rows.push([R.starGlow, C.starGlowValue]);
  if (Number.isFinite(o.periodDays) && R.orbitAroundA && C.orbitAroundAValue) {
    rows.push([R.orbitAroundA, t(C.orbitAroundAValue, { days: fmt.smart(o.periodDays), a: fmt.smart(o.aAu), e: fmt.smart(o.eccentricity) })]);
  }
  const urls = [...new Set((m.sources || []).map((x) => String(x.url || '').replace(/^https?:\/\//, '')).filter(Boolean))];
  if (urls.length) rows.push([COPY.card.rows.source, urls.join(COPY.punctuation.listJoin)]);
  return rows;
}

export function generatedLine(system) {
  const C = COPY.starSystem;
  const computed = system.planets.filter((p) => p.aFrom === 'kepler').length;
  const pair = system.binary ? ` ${t(C.pairLine, { days: fmt.smart(system.binary.orbit.periodDays), a: fmt.smart(system.binary.orbit.aAu) })}` : '';
  return pair ? t(C.line, {
    date: system.asOf,
    computed: computed ? t(C.lineComputed, { n: fmt.int(computed) }) : '',
    phase: system.planets.some((p) => !phaseIsMeasured(p)) ? COPY.trip.systemPhaseUnknown : '',
    defaults: system.planets.some((p) => !p.radiusFrom) ? C.lineDefaults : '',
  }) + pair : t(C.line, {
    date: system.asOf,
    computed: computed ? t(C.lineComputed, { n: fmt.int(computed) }) : '',
    phase: system.planets.some((p) => !phaseIsMeasured(p)) ? COPY.trip.systemPhaseUnknown : '',
    defaults: system.planets.some((p) => !p.radiusFrom) ? C.lineDefaults : '',
  });
}
