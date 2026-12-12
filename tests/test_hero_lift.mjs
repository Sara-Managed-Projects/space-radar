// tests/test_hero_lift.mjs -- the selected hero alone gets a faint rim floor, so a near-black small body you flew to keeps its
// outline against black; every unselected body stays in its albedo-true dark (collection A1 follow-up).
//
// scene/models.js: a toon material carries its own `lift` uniform at 0; liftedCopy makes a copy of it with HERO_LIFT, the same
// colour, maps, kind and program, its own (perModel) so it is disposed with the hero, the shared one untouched. The shader adds the
// lift last, as a neutral Fresnel edge, only where it is above 0. scene/heroes.js swaps copies onto the selected record's 'world'
// materials and the shared ones back when it is no longer selected.
//
//   node tests/test_hero_lift.mjs
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { readFileSync } from 'node:fs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => pathToFileURL(join(ROOT, p)).href;
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };

const M = await import(at('site/js/scene/models.js'));
check(M.HERO_LIFT > 0 && M.HERO_LIFT <= 0.15, `the rim floor is faint: HERO_LIFT ${M.HERO_LIFT} (0 < it <= 0.15)`);
const pool = new Map();
const base = M.toonMaterial('#2e2d2b', 'world', pool, null);
check(base.userData.lift && base.userData.lift.value === 0, 'a toon material starts with no lift');
const copy = M.liftedCopy(base);
check(copy !== base, 'the copy is its own material');
check(copy.userData.lift.value === M.HERO_LIFT, 'the copy carries HERO_LIFT');
check(copy.userData.lift !== base.userData.lift && base.userData.lift.value === 0, 'the shared material keeps no lift (the unselected stay dark)');
check(copy.color.getHexString() === base.color.getHexString(), 'the colour is unchanged: albedo-true');
check(copy.userData.kind === 'world' && copy.userData.perModel === true, "the copy is a 'world' material and the hero's own, disposed with it");
check(copy.onBeforeCompile === base.onBeforeCompile && copy.customProgramCacheKey() === base.customProgramCacheKey(), 'the copy compiles to the same program');
// The uniform each one hands the shader is its own (onBeforeCompile reads it through `this`).
const fake = () => ({ uniforms: {}, fragmentShader: '#include <opaque_fragment>\nvoid main() {', vertexShader: '' });
const sb = fake(); base.onBeforeCompile(sb);
const sc = fake(); copy.onBeforeCompile(sc);
check(sb.uniforms.uLift && sb.uniforms.uLift.value === 0 && sc.uniforms.uLift && sc.uniforms.uLift.value === M.HERO_LIFT, 'each material hands the shader its own lift');

const msrc = readFileSync(join(ROOT, 'site/js/scene/models.js'), 'utf8');
check(/'  if \( uLift > 0\.0 \) outgoingLight \+= vec3\( uLift \) \* f;',/.test(msrc), 'the shader adds the lift as a neutral Fresnel edge, only where it is above 0');
const hsrc = readFileSync(join(ROOT, 'site/js/scene/heroes.js'), 'utf8');
check(/setLift\(entry, c\.record\.id === selectedId\);/.test(hsrc), 'heroes.js lifts the selected record and only it, every frame');
check(/back\.opacity = n\.material\.opacity; back\.transparent = n\.material\.transparent;/.test(hsrc), 'the shared material takes the fade state back from the copy (a body selected mid-fade is not left translucent)');
check((hsrc.match(/setLift\(entry, false\);/g) || []).length >= 2, 'release and the real-model swap put the shared materials back before disposing');
check(/m\.userData\.kind === 'world'/.test(hsrc) && /n\.material = back;/.test(hsrc), "heroes.js lifts 'world' materials only and puts the shared ones back");

if (problems.length) { console.error(problems.map((p) => `FAIL ${p}`).join('\n')); process.exit(1); }
console.log(`hero lift ok: the selected hero alone gets a ${M.HERO_LIFT} neutral rim on its own copy; the shared material, its colour and the unselected stay dark`);
