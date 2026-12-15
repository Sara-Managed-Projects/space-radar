// tests/test_system_companions.mjs -- a binary's second star is a record of its own, and its two stars are named A and B
// beside their own stars (scene/systems.js companionRecord, ui/systemcard.js companionRows; public #1713, part 2).
//
// Kepler-16 B and Kepler-1647 B were drawn as meshes only: no name, no card, nothing to tap. Held here:
//   1. THE RECORD from registry/systems-binaries.yaml through the browser's table: `companion-<system>`, a star named
//      "<system> B", its measured mass, radius and temperature (with `derived` where the paper derived it), its orbit,
//      and the papers it was read from; none for a system without a binary.
//   2. THE CARD: temperature (a model value said so), width, mass, glow, its orbit round A, and the sources' addresses,
//      in English and the ten other languages.
//   3. THE SEAMS: drawn where the companion mesh is, tapped there, listed with the system's members, found by main.js
//      recordById while its stage is up, "A" and "B" on the stage's labels, and each star's label dot on its own star.
//
//   node tests/test_system_companions.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const S = await imp('site/js/scene/systems.js');
const { SYSTEMS_TABLE } = await imp('site/js/data/systems-table.js');
const C = await imp('site/js/ui/systemcard.js');
const { COPY } = await imp('site/js/copy/en.js');
await imp('site/js/copy/en.later.js');
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

// 1. The record.
const k16 = SYSTEMS_TABLE.find((s) => s.id === 'kepler-16');
const k1647 = SYSTEMS_TABLE.find((s) => s.id === 'kepler-1647');
const plain = SYSTEMS_TABLE.find((s) => !s.binary);
check(k16 && k16.binary && k1647 && k1647.binary, 'Kepler-16 and Kepler-1647 carry their binary rows');
const r = S.companionRecord(k16, { meta: { distLy: 245.2 } });
check(r && r.id === 'companion-kepler-16' && r.name === 'Kepler-16 B' && r.klass === 'star', `the record: ${r && r.id}, "${r && r.name}", a star`);
check(r.meta.massSuns === 0.2054 && r.meta.radiusSuns === 0.22623 && r.meta.teffK === 3311 && r.meta.teffFrom === 'derived', "B's mass, radius and temperature as registry/systems-binaries.yaml has them, the temperature marked derived");
check(r.meta.companionOf === 'star-kepler-16' && r.meta.distLy === 245.2, 'it belongs to its host and stands at its distance');
check(r.layer === 'systems', "on its host's Star systems layer, a layer without geometry: the selection is not given a stand-in satellite model");
check(r.meta.binaryOrbit.periodDays === 41.077777 && r.meta.binaryOrbit.aAu === 0.2257, 'its orbit, from the paper');
check(r.meta.sources.some((x) => /arxiv\.org\/abs\/2505\.19718/.test(x.url)) && r.meta.sources.every((x) => x.what && x.url), 'the papers, each with what it gave');
check(Math.abs(r.meta.shares.fA + r.meta.shares.fB - 1) < 1e-12, "each star's share of the separation");
const r2 = S.companionRecord(k1647, null);
check(r2 && r2.name === 'Kepler-1647 B' && r2.meta.teffFrom === 'measured' && r2.meta.distLy > 0, 'Kepler-1647 B too, its temperature measured, its distance from the sky row');
check(S.companionIdOf(plain) === null && S.companionRecord(plain, null) === null, 'a system with one star has none');

// 2. The card.
const rows = C.companionRows(r);
const get = (label) => (rows.find(([l]) => l === label) || [])[1];
const R = COPY.starSystem.rows;
check((get(R.starTemperature) || '').includes('3') && (get(R.starTemperature) || '').endsWith(COPY.starSystem.companionDerived), `temperature, said to be a model value: "${get(R.starTemperature)}"`);
check(!C.companionRows(r2).find(([l]) => l === R.starTemperature)[1].endsWith(COPY.starSystem.companionDerived), 'and a measured one is not');
check(!!get(R.starWidth) && !!get(R.starMass) && get(R.starGlow) === COPY.starSystem.starGlowValue, 'width, mass and glow');
check(/41\.1|41\.08|41/.test(get(R.orbitAroundA) || '') && /0\.226|0\.23/.test(get(R.orbitAroundA) || ''), `its orbit round A: "${get(R.orbitAroundA)}"`);
check(/arxiv\.org\/abs\/2505\.19718/.test(get(COPY.card.rows.source) || '') && !/https?:/.test(get(COPY.card.rows.source) || ''), `read from: "${get(COPY.card.rows.source)}"`);
for (const lang of ['ar', 'de', 'es', 'fr', 'he', 'hi', 'pt', 'ru', 'uk', 'zh']) {
  const t = readFileSync(join(ROOT, `site/js/copy/${lang}.js`), 'utf8');
  const at = t.search(/\n {2}"?starSystem"?: \{/);
  const block = at > 0 ? t.slice(at, t.indexOf('\n  }', at)) : '';
  check(/\n {6}"?orbitAroundA"?: "[^"]+"/.test(block) && /\n {4}"?orbitAroundAValue"?: "[^"]*\{days\}[^"]*\{a\}[^"]*\{e\}[^"]*"/.test(block), `${lang}: the orbit row, with its three numbers`);
}

// 3. The seams.
const src = readFileSync(join(ROOT, 'site/js/scene/systems.js'), 'utf8');
check(/if \(current\.companionRecord\) out\.push\(current\.companionRecord\);/.test(src), "listed with the system's members (its label, the search of what is drawn)");
check(/current\.companionRecord && rec\.id === current\.companionRecord\.id \? current\.companionMesh/.test(src), 'tapped by its own mesh');
check(/id === current\.companionRecord\.id && current\.companionMesh\) \{\s*barycentreInto\(out\);\s*return out\.addScaledVector\(binaryOffsetInto\(_off2\), binaryShares\(current\.system\.binary\)\.fA\);/.test(src), 'drawn where update() puts the companion mesh');
check(/if \(id === current\.system\.hostId\) return `\$\{current\.system\.display\} A`;/.test(src), 'the host is "A" on its stage');
const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
check(/\(ctx\.systems && ctx\.systems\.recordById \? ctx\.systems\.recordById\(id\) : null\)/.test(main), 'main.js finds it by id while its stage is up');
const labels = readFileSync(join(ROOT, 'site/js/ui/labels.js'), 'utf8');
check(/const name = onStage \|\| shown\[i\];/.test(labels), 'the labels say A and B on the stage');
check(/\(c\.record\.klass === 'exoplanet' \|\| c\.record\.klass === 'star'\) && ctx\.systems && ctx\.systems\.active/.test(labels), "each star's label dot on its own star, as each planet's is");
const cards = readFileSync(join(ROOT, 'site/js/ui/cards.js'), 'utf8');
check(/if \(record && record\.meta && record\.meta\.companionOf\) return companionRows\(record\);/.test(cards), "the card's rows are the companion's own");
check(/if \(member && \(member\.planet \|\| member\.companion\)\) \{/.test(cards), "its card's trail runs through its host: Milky Way, Kepler-16, Kepler-16 B");

// 4. OFF ITS STAGE (review of the first draft): a link, a bookmark, a card left open after the stage was left.
{
  const { SYSTEM_INDEX } = await imp('site/js/data/systems-index.js');
  const idx = SYSTEM_INDEX.find((x) => x.id === 'kepler-16');
  check(idx && idx.binary === true, 'the index says Kepler-16 has a second star, before the table lands');
  S.registerSystems(SYSTEMS_TABLE, true);
  const m = S.systemOfRecordId('companion-kepler-16');
  check(m && m.companion && m.system.stage === 'system-kepler-16', "its id is a member of its system: the card's Fly to it and the links find the stage");
  check(S.systemOfRecordId('companion-kepler-1647') && S.systemOfRecordId('companion-kepler-1647').companion, 'Kepler-1647 B too');
  // Met from eight of its own radii, never inside it (the default 5 units was inside Kepler-1647 B, 0.97 Sun radii).
  const STAGE = await imp('site/js/scene/stage.js');
  for (const sys of [k16, k1647]) {
    const unit = STAGE.STAGES[sys.stage].unitKm;
    const rUnits = (sys.binary.companion.radiusSuns * S.SUN_RADIUS_KM) / unit;
    const d = S.companionArrivalUnits(sys);
    check(d > rUnits * 7.9 && d < rUnits * 8.1, `${sys.display} B is met from ${(d / rUnits).toFixed(1)} of its radii`);
  }
  const main = readFileSync(join(ROOT, 'site/js/main.js'), 'utf8');
  check(/if \(!record && !how && \/\^companion-\/\.test\(text\) && !companionWaited\.has\(text\)/.test(main), "a link to it waits for the systems' table once");
  check(/if \(!m\.system\.full\) \{ loadTable\(\); return null; \}/.test(src) && /companionCache\.set\(id, companionRecord\(m\.system/.test(src), 'off its stage it is built from the table, or the table is asked for');
  const hud = readFileSync(join(ROOT, 'site/js/ui/hud.js'), 'utf8');
  check(/ctx\.systems\.drawnRadiusUnits\(record\.id\)/.test(hud), "its selection box is its own size, not the host's");
}

// 5. HONEST ABOUT WHAT IS NOT KNOWN OF IT (the lead's review of the card, 390 px).
{
  await imp('site/js/copy/en.facts.js');
  const F = await imp('site/js/ui/cardfacts.js');
  const K = await imp('site/js/ui/cards.js');
  check(F.classLine(r, {}) === COPY.cls.companionOrbit && /orbit round A/.test(COPY.cls.companionOrbit), `its tag: "${F.classLine(r, {})}", not a measured position`);
  check(K.heroNumbers(r, {}, []).every((c) => !c.missing), 'no empty magnitude or class cells: what it has, or nothing');
  const host = { id: 'star-x', klass: 'star', name: 'X', meta: { distLy: 10 } };
  check(K.heroNumbers(host, {}, []).some((c) => c.missing), "another star's empty cells are as they were");
  check(K.seeItLine(r, {}, {}, null) === COPY.starSystem.companionSee && /single telescope/.test(COPY.starSystem.companionSee) && /eclipses/.test(COPY.starSystem.companionSee), `its see-it line: "${COPY.starSystem.companionSee}"`);
  check(/see\.disabled = pairStar \|\| !canSeeFromHere\(record, m\);/.test(cards) && /COPY\.starSystem\.companionSee : COPY\.sky\.notVisibleFromGround/.test(cards), 'See it switched off for it, saying why');
  for (const lang of ['ar', 'de', 'es', 'fr', 'he', 'hi', 'pt', 'ru', 'uk', 'zh']) {
    const t = readFileSync(join(ROOT, `site/js/copy/${lang}.js`), 'utf8');
    check(/"?companionOrbit"?: "[^"]+"/.test(t) && /"?companionSee"?: "[^"]+"/.test(t), `${lang}: the tag's and the see-it line's words`);
  }
}

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`system companions ok: ${r.name} and ${r2.name} are records with their measured numbers and papers, their own cards, named A and B on the stage beside their own stars`);
