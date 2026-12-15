// tests/test_urlstate.mjs -- the URL is the state (spec 0032): one module owns every key of the
// hash, reads what it knows, writes only what it knows, and a stop is found by number or by id.
//
// `location` and `history` are stubbed: the module reads location.hash at call time and writes
// through history.replaceState, and nothing else, so two objects are the whole browser here.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const JS = join(dirname(fileURLToPath(import.meta.url)), '..', 'site/js');

let replaced = 0;
globalThis.location = { hash: '', pathname: '/', search: '' };
globalThis.history = {
  replaceState(_state, _title, url) {
    replaced += 1;
    const i = url.indexOf('#');
    globalThis.location.hash = i >= 0 ? url.slice(i) : '';
  },
};
const setHash = (h) => { globalThis.location.hash = h; };

const { KEYS, VERSION, read, write, clear, stopIndex, readMoment, writeMoment, HASH_KEY, bootLink, laterLink, linkChange } = await import(join(JS, 'ui/urlstate.js'));
const { clock } = await import(join(JS, 'clock.js'));
const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); };
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

// ------------------------------------------------------------------------------- the reads
check(HASH_KEY === 'm' && KEYS[0] === 'm' && VERSION === '1', 'the moment is still the first key, and this is format 1');

setHash('#m=now&trip=moon-landings&stop=3');
check(same(read(), { m: 'now', trip: 'moon-landings', stop: '3' }), `three keys read back: ${JSON.stringify(read())}`);

setHash('#now');
check(read().m === 'now', 'the legacy bare `#now` still reads as m=now');
setHash('#now/anything');
check(read().m === 'now', 'the very first build\'s `#now/anything` still reads as m=now');
setHash('#foo&m=next');
check(read().m === 'next', 'a keyed m wins over a bare word');
check(readMoment(['wonder', 'now', 'next']) === 'next', 'readMoment() still answers through read()');
setHash('#m=elsewhere');
check(readMoment(['wonder', 'now', 'next']) === null, 'a moment the app does not know reads as none');

setHash('#v=2&m=now&trip=moon-landings');
check(read().unknownVersion === true && read().m === 'now', 'v=2 marks the state unknown, and the keys are still returned');
setHash('#v=1&m=now');
check(!read().unknownVersion, 'v=1 is this format');
setHash('#m=now');
check(!('unknownVersion' in read()), 'no v at all is this format');

// 0076 W4-c (#906): `build` is the release a shared link was made by. It is read, and never written back.
setHash('#v=1&build=1.2.0&m=now');
check(read().build === '1.2.0' && !read().unknownVersion, 'build is read, and a build alone does not make the format unknown');
write({ stage: 'saturn' });
check(location.hash.includes('v=1') && !location.hash.includes('build='), 'write() keeps v and drops a build: an address bar never carries a stale one');
write({ build: '1.2.0' });
check(!location.hash.includes('build='), 'and never writes one');
setHash('');

setHash('#m=now&foo=bar&at=iss');
check(!('foo' in read()) && read().at === 'iss', 'an unknown key is dropped on read, the known ones kept');

setHash('#t=2027-08-02T10%3A00%3A00Z&rate=60');
check(read().t === '2027-08-02T10:00:00Z' && read().rate === '60', `an encoded instant decodes: ${JSON.stringify(read())}`);
setHash('#at=100%');
check(read().at === '100%', 'a stray percent sign is a value, not an exception');

// ------------------------------------------------------------------------------ the writes
setHash('#m=now&trip=moon-landings&stop=3');
write({ stop: 4 });
check(location.hash === '#m=now&trip=moon-landings&stop=4', `write({stop: 4}) keeps m and trip: ${location.hash}`);

clear(['trip', 'stop']);
check(location.hash === '#m=now', `clear([trip, stop]) leaves #m=now: ${location.hash}`);

write({ t: '2027-08-02T10:00:00Z', rate: '60' });
check(location.hash === '#m=now&t=2027-08-02T10%3A00%3A00Z&rate=60', `an ISO t is encoded on write: ${location.hash}`);
check(read().t === '2027-08-02T10:00:00Z', 'and reads back as it was written');
write({ t: '2027-08-02T12:00:00+02:00' });
check(location.hash.includes('t=2027-08-02T12%3A00%3A00%2B02%3A00') && read().t === '2027-08-02T12:00:00+02:00', 'a plus sign survives the fragment');

setHash('#m=now&foo=bar');
write({ at: 'iss' });
check(location.hash === '#m=now&at=iss', `an unknown key already in the hash is not written back: ${location.hash}`);
write({ foo: 'bar', bar: 'baz' });
check(location.hash === '#m=now&at=iss', `a patch of unknown keys writes nothing: ${location.hash}`);
for (const key of Object.keys(read())) check(KEYS.includes(key), `read() returned a key outside KEYS: ${key}`);

setHash('#stop=5&trip=outer-solar-system&m=wonder');
write({ stage: 'sun', at: null });
check(location.hash === '#m=wonder&trip=outer-solar-system&stop=5&stage=sun', `keys come out in KEYS order whatever order they went in: ${location.hash}`);

setHash('#now');
writeMoment('wonder');
check(location.hash === '#m=wonder', `writeMoment() replaces the legacy bare word with the keyed form: ${location.hash}`);
setHash('#m=wonder&trip=moon-landings&stop=2');
writeMoment('now');
check(location.hash === '#m=now&trip=moon-landings&stop=2', `writeMoment() keeps the trip keys: ${location.hash}`);

setHash('#m=now&at=iss');
const before = replaced;
write({ at: 'iss' });
write({});
write(null);
check(replaced === before, 'writing what is already there touches history not at all');

write({ m: null, at: null });
check(location.hash === '' && replaced === before + 1, `clearing the last key drops the # itself: ${JSON.stringify(location.hash)}`);
write({ m: '' });
check(location.hash === '' && replaced === before + 1, 'an empty value is a removal, and removing from nothing writes nothing');

// ---------------------------------------------------------------------------- stopIndex()
const tour = { id: 'moon-landings', stops: [{ id: 'luna-9' }, { id: 'surveyor-1' }, { id: 'apollo-11' }, { id: 'the-moon' }] };
check(stopIndex(tour, '3') === 2, 'stop=3 is the third stop, index 2');
check(stopIndex(tour, 3) === 2, 'a number works as well as a string');
check(stopIndex(tour, 'apollo-11') === 2, 'a stop id resolves to the same index');
check(stopIndex(tour, '1') === 0 && stopIndex(tour, '4') === 3, 'the first and the last');
check(stopIndex(tour, '0') === -1 && stopIndex(tour, '5') === -1 && stopIndex(tour, '-1') === -1, 'off either end is -1');
check(stopIndex(tour, 'nope') === -1 && stopIndex(tour, '') === -1 && stopIndex(tour, null) === -1 && stopIndex(tour, undefined) === -1, 'nothing named is -1');
check(stopIndex(null, '1') === -1 && stopIndex({}, '1') === -1, 'no tour, no index');

// ------------------------------------------------------------------ bootLink(), 2026-09-23
// A visitor's first scrub right after load must stick. main.js used to read the hash at
// `sr:layers-ready`, after its own clock writer had been writing into it, and re-applied that echo:
// a jump plus 1 h/s at boot was wound back to the instant of the last write when the layers landed.
// This replays that sequence on the real clock: boot, scrub, the writer's echo, seven seconds of
// frames, then what the layers-ready half is handed.
const H = 3600e3;
const X = Date.parse('2027-01-01T00:00:00Z');
clock.live();
setHash('#m=wonder');
const plain = bootLink(clock);
check(clock.mode === 'live', 'a link with no `t` leaves the clock live at boot');
check(same(plain, { m: 'wonder' }), `bootLink() returns the rest of a plain link: ${JSON.stringify(plain)}`);
clock.goTo(X);                                   // the visitor's first scrub
clock.setRate(3600);
write({ t: new Date(X).toISOString().replace(/\.\d{3}Z$/, 'Z'), rate: '3600' }); // main.js's writer
for (let i = 0; i < 70; i++) clock.tick(100);    // seven seconds of frames before the layers land
check(!('t' in plain) && !('rate' in plain), 'what the layers-ready half is handed carries no clock key, so it cannot move the clock');
check(read().t !== undefined && Date.parse(read().t) === X,
  'the hash at layers-ready does hold the stale echo -- re-reading it there is what used to rewind');
check(Math.abs(clock.now() - (X + 7 * H)) < 1, `the scrub stuck: ${(clock.now() - X) / H} h past the jump, 7 expected`);

setHash('#m=now&t=2027-08-02T10%3A00%3A00Z&rate=60&trip=chasing-the-eclipse&stop=2');
clock.live();
const deep = bootLink(clock);
check(clock.mode === 'scrub' && clock.now() === Date.parse('2027-08-02T10:00:00Z') && clock.rate === 60,
  `a link's t and rate are applied at boot: ${new Date(clock.now()).toISOString()} at ${clock.rate}x`);
check(same(deep, { m: 'now', trip: 'chasing-the-eclipse', stop: '2' }), `and the rest is kept for later: ${JSON.stringify(deep)}`);
setHash('#m=now');
check(deep.trip === 'chasing-the-eclipse', 'the returned link is a snapshot: a later write to the hash does not change it');

setHash('#m=now&t=soon&rate=7');
clock.live();
bootLink(clock);
check(clock.mode === 'live', 'an unreadable t and a rate the clock does not offer apply nothing');

setHash('#v=2&t=2027-08-02T10%3A00%3A00Z');
clock.live();
const newer = bootLink(clock);
check(clock.mode === 'live' && newer.unknownVersion === true, 'a newer format applies no clock at boot, and says unknownVersion for the note');
clock.live();
setHash('');

// `cam` (internal #397): where the camera stands round its target, in a link.
{
  const U = await import(join(JS, 'ui/urlstate.js'));
  const v = U.camValue({ azimuthDeg: 40.04, polarDeg: 61.96, distanceKm: 26543.21 });
  check(v === '40,62,26540' && KEYS[KEYS.length - 1] === 'cam', `a pose is three numbers a person can read: ${v}`);
  // `p` (internal #137): a shared place is a key like any other here; its value is sky/placelink.js's.
  check(KEYS.includes('p'), 'the place key is known, so a shared place survives a read');
  check(U.camValue({ azimuthDeg: -90, polarDeg: 200, distanceKm: 1.23456e9 }) === '270,179.9,1235000000', `angles are brought into range and the distance kept to four figures (${U.camValue({ azimuthDeg: -90, polarDeg: 200, distanceKm: 1.23456e9 })})`);
  check(U.camValue({ azimuthDeg: 1, polarDeg: 2 }) === '' && U.camValue({ azimuthDeg: 1, polarDeg: 2, distanceKm: 0 }) === '' && U.camValue(null) === '', 'half a pose is no pose');
  const p = U.parseCam(v);
  check(p && p.azimuthDeg === 40 && p.polarDeg === 62 && p.distanceKm === 26540, 'and reads back');
  for (const bad of ['', '1,2', '1,2,3,4', 'a,b,c', '10,0,5', '10,180,5', '10,90,-1', '10,90,0', '1;2;3', '10,90,5<script>']) check(U.parseCam(bad) === null, `not a pose: ${JSON.stringify(bad)}`);
  // The azimuth wraps into 0 to 360; a number is plain decimal, an exponent allowed, a plus sign or a bare point not (public #707).
  const pose = (az) => ({ azimuthDeg: az, polarDeg: 90, distanceKm: 5 });
  const same = (a, b) => a && a.azimuthDeg === b.azimuthDeg && a.polarDeg === b.polarDeg && a.distanceKm === b.distanceKm;
  check(same(U.parseCam('-90,90,5'), pose(270)), 'a negative azimuth wraps into 0 to 360');
  check(same(U.parseCam('450,90,5'), pose(90)), 'an azimuth past a turn wraps');
  check(same(U.parseCam('360,90,5'), pose(0)), 'a full turn is 0');
  check(same(U.parseCam('1e2,90,5'), pose(100)), 'an exponent is allowed');
  check(same(U.parseCam(' 10 , 90 , 5'), pose(10)), 'spaces round a number are allowed');
  check(U.parseCam('10,90,.5') === null, 'a number must start with a digit');
  check(U.parseCam('+10,90,5') === null, 'no plus sign');
  write({ at: 'europa', cam: v });
  check(location.hash.endsWith('&cam=40%2C62%2C26540') && read().cam === v, `the key is read back whole (${location.hash})`);
  check(laterLink({ at: 'europa', cam: v, m: 'wonder' }, true).cam === undefined, 'a link\'s camera is not applied over a trip the visitor started');
  clear(['at', 'cam']);
  const main = (await import('node:fs')).readFileSync(join(JS, 'main.js'), 'utf8');
  check(/function applyCam\(ctx, text\)/.test(main) && /clearUrlState\(\['cam'\]\)/.test(main) && /rig\.state\.flying/.test(main) && /pose\.distanceKm \/ stage\.unitKm/.test(main), 'main.js applies it after the link\'s own flight has landed, in the stage\'s units, and takes the key out of the address');
  check(/if \(st\.cam\) applyCam\(ctx, st\.cam\)/.test(main) && /if \(keys\.cam\) applyCam\(ctx, keys\.cam\)/.test(main), 'at boot and for a link pasted into a running tab');
}

// laterLink(): a trip the visitor started before the layers landed outranks the link.
{
  const link = { m: 'wonder', trip: 'moon-landings', stop: '3', at: 'iss', stage: 'saturn' };
  check(laterLink(link, false) === link, 'no trip running: the whole boot link applies');
  check(same(laterLink(link, true), { m: 'wonder' }), `a trip running: nothing that moves the camera or the map: ${JSON.stringify(laterLink(link, true))}`);
  check(link.trip === 'moon-landings', 'laterLink() does not change the snapshot it is given');
  check(laterLink(null, true) === null, 'no link, nothing');
}

{
  // main.js must hand the layers-ready half the boot snapshot, never a fresh read of the hash.
  const { readFileSync } = await import('node:fs');
  const main = readFileSync(join(JS, 'main.js'), 'utf8');
  const at = main.indexOf("window.addEventListener('sr:layers-ready', () => {");
  const handler = at >= 0 ? main.slice(at, main.indexOf('{ once: true });', at)) : '';
  check(/applyUrlState\(ctx, laterLink\(link, tripRunning\)\)/.test(handler) && !/\bread\(|readUrlState/.test(handler),
    `main.js applies the boot link at layers-ready, never a fresh read of the hash: ${handler.slice(0, 200)}`);
  check(!/ctx\.clock\.(goTo|setRate)/.test(main.slice(main.indexOf('function applyUrlState'), main.indexOf('function openTrip'))),
    'applyUrlState() in main.js no longer touches the clock');
}

// 0077 W3-e: begin (public #564)
// `#go=` and `#imagine=` against every other key of the address. A link that carries two of them must
// mean one thing, the same on every path that reads it (read(), write(), laterLink() and main.js's landing).
{
  const U = await import(join(JS, 'ui/urlstate.js'));
  const others = KEYS.filter((k) => k !== 'go' && k !== 'imagine');
  // 1. Every other key survives beside either of the two: read() hands it back, write() keeps it.
  for (const lead of ['go', 'imagine']) {
    for (const k of others) {
      if (k === 'v' || k === 'build' || k === 'autopilot') continue; // v is the format, build is never written, autopilot is read as ambient
      const value = k === 'cam' ? '40,62,26540' : k === 't' ? '2027-08-02T10%3A00%3A00Z' : k === 'p' ? '35.7,51.4' : 'x1';
      setHash(`#${lead}=kepler-186-f&${k}=${value}`);
      const got = read();
      if (lead === 'go' && k === 'at') {
        check(got.at === 'x1' && got.go === undefined, `go= beside at=: the at wins and go never leaks (${JSON.stringify(got)})`);
        continue;
      }
      check(got[k] !== undefined, `${lead}= beside ${k}= : ${k} is read (${JSON.stringify(got)})`);
      if (lead === 'imagine') check(got.imagine === 'kepler-186-f', `imagine= beside ${k}= keeps its value`);
      else check(got.at === 'kepler-186-f' && got.go === undefined, `go= beside ${k}= is read as at= and go never leaks (${JSON.stringify(got)})`);
      write({ rate: '4' });
      check(!location.hash.includes('go='), `write() never puts go= back (${location.hash})`);
      if (lead === 'imagine') check(location.hash.includes('imagine=kepler-186-f') && (k === 'rate' || location.hash.includes(`${k}=`)), `write() keeps imagine= and ${k}= (${location.hash})`);
    }
  }
  // 2. go= and at= together: `at` is the visitor's own deep link and wins. read() marks an `at` that came from a `go=` (`goOnly`),
  //    and main.js flies a landing only for that, so the two paths cannot disagree.
  const landing = (hash) => { setHash(hash); const link = read(); return link.goOnly ? link.at : ''; };
  setHash('#go=kepler-186&at=iss');
  check(read().at === 'iss' && read().go === undefined && !read().goOnly, 'go= and at=: read() keeps the at, and says it is not a landing');
  check(landing('#go=kepler-186&at=iss') === '' && landing('#at=iss&go=kepler-186') === '', 'and no landing is flown for a go= that lost: in either order');
  check(landing('#go=kepler-186-f') === 'kepler-186-f' && landing('go=kepler-186') === 'kepler-186', 'a go= alone names its place, with or without the #');
  check(landing('#m=now&go=kepler-186&stage=sun') === 'kepler-186' && landing('#go=kepler-186&cam=1,2,3') === 'kepler-186', 'beside a moment, a stage or a camera it still lands');
  check(landing('#go=100%') === '100%' && landing('#go=a%20b') === 'a b' && landing('') === '' && landing('#go=') === '', 'a stray percent sign is a value, an empty address is no landing');
  check(landing('#cargo=x') === '' && landing('#xgo=x') === '' && landing('#go') === '', 'only the key go counts: not one that ends in it, nor a bare word');
  check(landing('#go=a&go=b') === 'b', 'a repeated key: the last');
  check(!('goOnly' in (setHash('#at=iss'), read())), 'an ordinary link carries no mark');
  check(!KEYS.includes('goOnly') && !location.hash.includes('goOnly'), 'the mark is not a key, and write() never puts it in the address');
  setHash('#go=kepler-186'); write({ rate: '4' });
  check(!location.hash.includes('go') && !location.hash.includes('kepler'), 'write() on a go= link drops the go, as before');
  // A trip, an event and an imagined world are that and nothing else: main.js goLanding returns null for each, and the ordinary path applies it.
  const mainSrc = (await import('node:fs')).readFileSync(join(JS, 'main.js'), 'utf8');
  check(/const goId = link && link\.goOnly \? link\.at : ''/.test(mainSrc) && /link\.trip \|\| link\.event \|\| \(link\.imagine && link\.imagine !== '0'\)\) return null/.test(mainSrc), 'main.js lands only for a go-only link that is no trip, event or imagined world');
  // 3. imagine= against the keys that fly: the world wins, nothing else is carried out at layers-ready.
  const link = { m: 'wonder', imagine: '7', at: 'iss', stage: 'saturn', cam: '40,62,26540', trip: 'moon-landings', stop: '3', event: 'voyager-2.neptune' };
  const rest = U.laterLink(link, false);
  check(same(rest, { m: 'wonder', imagine: '7' }), `imagine=: laterLink() drops every key that selects or flies (${JSON.stringify(rest)})`);
  check(same(U.laterLink(link, true), rest), 'and the same when a trip is running');
  check(U.laterLink({ imagine: '0', at: 'iss' }, false).at === 'iss', 'imagine=0 is no world: the place applies');
  check(U.laterLink({ at: 'iss' }, false).at === 'iss' && link.at === 'iss', 'a link with no imagine= is as before, and the snapshot is untouched');
  check(!('goOnly' in U.laterLink({ imagine: '7', at: 'x' }, false)), 'and the go-only mark goes with the place it marked');
  // 4. A link pasted over a running tab: a world is main.js's own branch (it returns once it has opened it), and a
  //    link that names only a world or a landing is no view that linkChange() would move the tab for.
  check(linkChange({ imagine: '7' }, { at: 'iss', stage: 'earth' }) === null, 'linkChange(): an imagine= alone moves nothing');
  check(linkChange({ at: 'kepler-186' }, { at: 'iss', stage: 'earth' }).at.open === 'kepler-186', 'a go= is an at= by then: it opens its place');
}
// 0077 W3-e: end

// close approaches (15 Dec 2026): `approach` and `r` are written and read back like any key, before `cam`.
{
  const U = await import(join(JS, 'ui/urlstate.js'));
  location.hash = '';
  write({ cam: '40,62,26540', approach: '25544,12465,2026-12-15T15:30:51Z', r: '353' });
  const back = read();
  check(back.approach === '25544,12465,2026-12-15T15:30:51Z' && back.r === '353', `an approach reads back: ${JSON.stringify(back)}`);
  check(/approach=[^&]*&r=353&cam=/.test(location.hash), `approach and r come before cam: ${location.hash}`);
  check(U.parseApproach(back.approach) && U.parseApproach(back.approach).a === 25544, 'and parses');
  clear(['approach', 'r', 'cam']);
}

if (problems.length) {
  console.error(`urlstate FAILED (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`urlstate ok: ${KEYS.length} keys read and written through one module, unknown keys dropped and never written, v=${VERSION} the only version known, a stop found by number or by id, the clock applied at boot and never re-read from the app's own echo`);
