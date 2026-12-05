// The Space Christmas Tree link's season (ui/rail.js inTreeSeason): 12 December (launch day) to 7 January inclusive, by the local date.
import assert from 'node:assert/strict';
import { inTreeSeason } from '../site/js/ui/rail.js';

const d = (y, m, day, h = 12) => new Date(y, m - 1, day, h);
for (const [date, want] of [
  [d(2026, 11, 30, 23), false], [d(2026, 12, 1, 0), false], [d(2026, 12, 5), false], [d(2026, 12, 11, 23), false],
  [d(2026, 12, 12, 0), true], [d(2026, 12, 25), true], [d(2026, 12, 31, 23), true],
  [d(2027, 1, 1), true], [d(2027, 1, 7, 23), true], [d(2027, 1, 8, 0), false], [d(2027, 6, 15), false], [d(2027, 2, 1), false],
]) assert.equal(inTreeSeason(date), want, `${date.toDateString()} ${want ? 'is' : 'is not'} in the season`);
console.log('test_tree_season: OK, 12 Dec to 7 Jan inclusive');
