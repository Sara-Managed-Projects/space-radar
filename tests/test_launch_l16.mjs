// tests/test_launch_l16.mjs -- the launch layer's gaps of 22 Dec 2026 (batch layers-16).
//
//   1. Smart Dragon 3 and KAIROS have rows of their own and wear their files, by Launch Library's own configuration names.
//   2. A family row (a bare "Ariane 6", "Vulcan", "H3", "PSLV", "Vega", "Soyuz 2.1a") is drawn as the version its row says it
//      draws (`model_as`), and the card's name says which version that is.
//   3. The spellings the feed uses that the gates missed: "Kuaizhou 1A", "Soyuz 2.1b Fregat", "Vega-C Block 2".
//   4. "a small commercial launcher" wears an illustrative form, generic with no made, so the card gives the class sentence: the kind of thing.
//   5. A launch's card name has one article, the right one ("an H3-22 rocket", "a HANBIT-Nano rocket", never "a a ...").
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const imp = (p) => import(pathToFileURL(join(ROOT, p)).href);
const { rocketRowFor, ROCKET_BY_ID } = await imp('site/js/data/rocketmatch.js');
const { launchModelFor } = await imp('site/js/scene/realmodels.js');

const problems = [];
const check = (ok, what) => { if (!ok) problems.push(what); };

// A launch record as data/parsers.js builds it, from LL2's configuration name, family path (root first) and provider.
function launch(rocket, families = [], provider = '', missionType = null) {
  const drawn = rocketRowFor({ rocket, rocketFamilyPath: families, provider });
  return { klass: 'rocket', meta: { rocket, rocketFamilyPath: families, provider, missionType, modelVariant: drawn.row ? drawn.row.id : null } };
}
const wears = (rec) => { const e = launchModelFor(rec); return e ? e.file : null; };

// 1. the two new vehicles
{
  const sd = launchModelFor(launch('Smart Dragon 3', ['Smart Dragon'], 'China Rocket Co. Ltd.'));
  check(sd && sd.file === 'jielong-3-launch.glb' && sd.made === 'dimensions' && sd.spanM === 31 && sd.name === 'a Smart Dragon 3 rocket', `Smart Dragon 3 wears jielong-3-launch.glb at 31 m: ${JSON.stringify(sd)}`);
  const k = launchModelFor(launch('Kii-based Advanced & Instant ROcket System', [], 'Space One'));
  check(k && k.file === 'kairos-launch.glb' && k.made === 'renders' && k.spanM === 18 && k.name === 'a KAIROS rocket', `KAIROS wears kairos-launch.glb at 18 m: ${JSON.stringify(k)}`);
}

// 2. family rows drawn as one named version, which the card names
const FAMILY = [
  ['Ariane 6', ['Ariane', 'Ariane 6'], 'Arianespace', 'ariane-62-launch.glb', 'an Ariane 62 rocket'],
  ['Vulcan', ['Vulcan'], 'United Launch Alliance', 'vulcan-vc2s-launch.glb', 'a Vulcan VC2S rocket'],
  ['H3', ['H3'], 'Mitsubishi Heavy Industries', 'h3-22-launch.glb', 'an H3-22 rocket'],
  ['PSLV', ['PSLV'], 'Indian Space Research Organization', 'pslv-xl-launch.glb', 'a PSLV XL rocket'],
  ['Vega-E', ['Vega'], 'Avio S.p.A', 'vega-c-launch.glb', 'a Vega-C rocket'],
  ['Soyuz 2.1a', ['Soyuz', 'Soyuz 2'], 'Russian Federal Space Agency (ROSCOSMOS)', 'soyuz-2-fregat-launch.glb', 'a Soyuz-2.1 with Fregat rocket'],
  ['Soyuz 2.1b', ['Soyuz', 'Soyuz 2'], 'Russian Federal Space Agency (ROSCOSMOS)', 'soyuz-2-fregat-launch.glb', 'a Soyuz-2.1 with Fregat rocket'],
];
for (const [name, fam, prov, file, called] of FAMILY) {
  const e = launchModelFor(launch(name, fam, prov));
  check(e && e.file === file && e.name === called, `${name} is drawn as ${called} (${file}): ${JSON.stringify(e)}`);
  // the version's own entry: the same file, height and words
  const row = ROCKET_BY_ID[launch(name, fam, prov).meta.modelVariant];
  check(row && row.stands_for === 'family' && row.model_as && !row.model && !row.model_names, `${name}: matched by a family row that names a version with model_as and no file of its own`);
  const v = ROCKET_BY_ID[row.model_as];
  check(v && e && e.spanM === v.height_m, `${name}: stands at its version's ${v && v.height_m} m, the file's own height`);
}

// 3. spellings the gates missed
check(wears(launch('Kuaizhou 1A', ['Kuaizhou'], 'ExPace')) === 'kuaizhou-1a-launch.glb', 'the feed\'s "Kuaizhou 1A" wears kuaizhou-1a-launch.glb');
check(wears(launch('Soyuz 2.1b Fregat', ['Soyuz', 'Soyuz 2'], 'Russian Space Forces')) === 'soyuz-2-fregat-launch.glb', 'the feed\'s "Soyuz 2.1b Fregat" wears soyuz-2-fregat-launch.glb');
check(wears(launch('Vega-C Block 2', ['Vega'], 'Avio S.p.A')) === 'vega-c-launch.glb', '"Vega-C Block 2" wears vega-c-launch.glb, and the card says it is the Vega-C');
// and a version gate still holds where it was meant to
check(wears(launch('Starship', ['Starship'], 'SpaceX')) === null, 'a plain "Starship" keeps the procedural stack (the file is V3 only)');

// 4. the class row
{
  for (const [name, prov] of [['SR75', 'HyImpulse'], ['Mir', 'Agency for Defense Development']]) {
    const e = launchModelFor(launch(name, [], prov));
    check(e && e.file === 'small-launcher-form-launch.glb' && !e.made && e.generic === true && e.name === 'a small commercial launcher', `${name} (${prov}) wears the small launcher's form as the kind of thing: ${JSON.stringify(e)}`);
  }
  // The card gives the generic class sentence, not the form clause ("no picture of it is public"): pictures of these launchers exist.
  const { drawingLine } = await imp('site/js/ui/cards.js');
  const line = drawingLine(launch('SR75', [], 'HyImpulse'));
  check(typeof line === 'string' && line.includes('the kind of thing') && !/no picture/.test(line), `the small launcher's card says it is the kind of thing: ${line}`);
}

// 5. one article, the right one
for (const row of Object.values(ROCKET_BY_ID)) {
  const e = launchModelFor({ klass: 'rocket', meta: { modelVariant: row.id, rocket: (row.model_names || [])[0] } });
  if (!e) continue;
  check(!/^(a|an|the) (a|an|the) /i.test(e.name) && /^an? /.test(e.name), `${row.id}: "${e.name}" has one article`);
  check(!/ rocket rocket$/.test(e.name) && !/(launcher|booster|demonstrator) rocket$/.test(e.name), `${row.id}: "${e.name}" does not say rocket twice`);
  check(existsSync(join(ROOT, 'site/models', e.file)), `${row.id}: ${e.file} is in site/models`);
}
for (const [id, want] of [['electron', 'an Electron rocket'], ['h3-24', 'an H3-24 rocket'], ['sslv', 'an SSLV rocket'], ['hanbit-nano', 'a HANBIT-Nano rocket'], ['falcon-9', 'a Falcon 9 Block 5 rocket'], ['long-march-2c', 'a Long March 2C rocket']]) {
  const r = ROCKET_BY_ID[id];
  const e = launchModelFor({ klass: 'rocket', meta: { modelVariant: id, rocket: (r.model_names || [])[0] } });
  check(e && e.name === want, `${id} is called "${want}": ${e && e.name}`);
}

if (problems.length) {
  console.error(`FAIL test_launch_l16: ${problems.length} problem(s)\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log('ok test_launch_l16: Smart Dragon 3 and KAIROS wear their files, six family rows wear a named version, three spellings route, the small launcher is a form, and every launch name has one right article');
