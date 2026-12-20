// Where the held Gaia-derived data is, for the tests that read it (the Gaia hold: site/js/data/safe.js GAIA_HOLD).
//
// While ESA's answer on commercial use is awaited, the held layers' data files are not in this repository: they are
// kept in the internal repository (tests/test_release_zip.py item 7 refuses a held/ folder here). The build scripts
// write them to the folder SPACE_RADAR_HELD_GAIA names, or by default ~/.cache/space-radar/held/gaia (scripts/_held.py,
// the same rule). The checks of those files run when they are there; without them each says SKIP, and the rest of the
// test runs as before. The held layers stay off either way.
import { existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';

export const HELD = process.env.SPACE_RADAR_HELD_GAIA ? resolve(process.env.SPACE_RADAR_HELD_GAIA) : join(homedir(), '.cache', 'space-radar', 'held', 'gaia');

/** A held file's path, by its name (`clusters.bin`) or the registry's name for it (`held/gaia/clusters.bin`). */
export const heldPath = (name) => join(HELD, name.replace(/^held\/gaia\//, ''));

/** Whether every one of these held files is here. */
export const heldHere = (...names) => names.every((n) => existsSync(heldPath(n)));

/** A held file's bytes. */
export const readHeld = (name, enc) => readFileSync(heldPath(name), enc);

export function skipHeld(what) {
  console.log(`SKIP: ${what} (held Gaia data, kept in the internal repository while ESA's answer is awaited; SPACE_RADAR_HELD_GAIA=<its held/gaia folder> runs this)`);
}
