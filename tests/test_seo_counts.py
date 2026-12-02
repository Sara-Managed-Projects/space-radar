#!/usr/bin/env python3
"""The satellite pages' fallback counts are written from the harvester's index, never typed (forge #89).

    python3 tests/test_seo_counts.py

Held here: the committed block passes scripts/seo_counts.py --check today; the writer takes the
index's two item counts and the earlier of their two days; and the check refuses the block as it
was on 2026-09-22 (typed by hand), counts that are not whole numbers, and a block 46 days old.
The families' block (`family_counts`, internal #110) the same way: written from the counter's JSON, refused when typed,
when a family has no positive count, or when 46 days old; and the counter itself, scripts/seo_family_counts.mjs, run on
a few catalogue rows, counts by the map's own rules (ONEWEB- by name, a Globalstar by its owner code).
"""
from __future__ import annotations

import datetime as dt
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import seo_counts as S  # noqa: E402

failed = []


def ok(cond, msg):
    if not cond:
        failed.append(msg)


text = S.FACTS.read_text(encoding="utf-8")
said = S.problems(text, dt.date.today())
ok(not said, f"the committed block is refused: {said}")

index = {"snapshots": {"celestrak-active": {"items": 18001, "fetched_at": "2026-12-02T07:00:00Z"},
                       "celestrak-supplemental-starlink": {"items": 12345, "fetched_at": "2026-12-01T22:00:00Z"}}}
c = S.counts_from_index(index)
ok(c == {"active": 18001, "starlink": 12345, "as_of": "2026-12-01"}, f"the counts and the earlier day are the index's ({c})")
new = S.write(text, c)
ok("active_objects: 18001" in new and "starlink_objects: 12345" in new and "as_of: 2026-12-01" in new, "the block is rewritten")
ok(new.split("satellite_counts:")[0] == text.split("satellite_counts:")[0], "the comment above the block is kept")
ok(not S.problems(new, dt.date(2026, 12, 20)), "a block it wrote, 19 days on, passes")
old = S.problems(new, dt.date(2026, 12, 1) + dt.timedelta(days=S.MAX_AGE_DAYS + 1))
ok(any("more than 45 days" in x and "--write" in x for x in old), f"46 days on it is refused, with the command to run ({old})")
typed = new.replace(S.WRITTEN, "measured on 2026-09-22")
ok(any("typed in by hand" in x for x in S.problems(typed, dt.date(2026, 12, 2))), "a block nobody wrote with the script is refused")
ok(any("positive whole number" in x for x in S.problems(new.replace("active_objects: 18001", "active_objects: 18,001"), dt.date(2026, 12, 2))),
   "a count that is not a whole number is refused")
try:
    S.counts_from_index({"snapshots": {"celestrak-active": {"items": 0}}})
    failed.append("an index without the counts was taken")
except SystemExit as e:
    ok("celestrak-active" in str(e), "an index without the counts is refused by name")

# --- the families (internal #110) ---
fc = {"as_of": "2026-12-01", "families": {"oneweb": {"satellites": 651, "counted_by": "constellation", "height_km": 1202,
                                                     "inclination_deg": 87.9, "oldest_working_launch": "2019-02-27"}}}
fam = S.write_families(new, fc)
ok("oneweb: {satellites: 651" in fam and S.FAMILY_WRITTEN in fam, "the families' block is written from the counter's JSON")
ok(S.write_families(fam, fc) == fam, "writing it again replaces the block, it does not add a second")
ok(fam.split("family_counts:")[0].split("satellite_counts:")[0] == text.split("satellite_counts:")[0], "the comment and the satellite block are kept")
ok(not S.problems(fam, dt.date(2026, 12, 20)), f"a families' block it wrote passes ({S.problems(fam, dt.date(2026, 12, 20))})")
ok(any("family_counts was not written" in x for x in S.problems(fam.replace(S.FAMILY_WRITTEN, "counted by hand"), dt.date(2026, 12, 2))),
   "a families' block nobody wrote with the script is refused")
ok(any("oneweb.satellites" in x for x in S.problems(fam.replace("satellites: 651", "satellites: 0"), dt.date(2026, 12, 2))),
   "a family with no count is refused")
ok(any("family counts are of" in x for x in S.problems(fam, dt.date(2026, 12, 1) + dt.timedelta(days=S.MAX_AGE_DAYS + 1))),
   "the families' block 46 days on is refused")

import json, shutil, subprocess, tempfile  # noqa: E401,E402
if shutil.which("node"):
    with tempfile.TemporaryDirectory() as tmp:
        act = Path(tmp) / "active.json"
        sat = Path(tmp) / "satcat.json"
        act.write_text(json.dumps({"fetched_at": "2026-12-02T05:00:00Z", "body": [
            {"OBJECT_NAME": "ONEWEB-0012", "NORAD_CAT_ID": 44057}, {"OBJECT_NAME": "ONEWEB-0013", "NORAD_CAT_ID": 44058},
            {"OBJECT_NAME": "NAVSTAR 43 (USA 132)", "NORAD_CAT_ID": 24876}, {"OBJECT_NAME": "IRIDIUM 33 DEB", "NORAD_CAT_ID": 33772}]}))
        head = "OBJECT_NAME,OBJECT_ID,NORAD_CAT_ID,OBJECT_TYPE,OPS_STATUS_CODE,OWNER,LAUNCH_DATE,LAUNCH_SITE,DECAY_DATE,PERIOD,INCLINATION,APOGEE,PERIGEE,RCS,DATA_STATUS_CODE,ORBIT_CENTER,ORBIT_TYPE"
        rows = ["ONEWEB-0012,2019-010A,44057,PAY,+,UK,2019-02-27,FRGUI,,109.4,87.9,1205,1199,,,EA,ORB",
                "ONEWEB-0013,2019-010B,44058,PAY,+,UK,2019-02-27,FRGUI,,109.4,87.8,1203,1197,,,EA,ORB",
                "NAVSTAR 43 (USA 132),1997-035A,24876,PAY,+,US,1997-07-23,AFETR,,718,55,20200,20160,,,EA,ORB",
                "GLOBALSTAR M069,2007-020A,31571,PAY,+,GLOB,2007-05-29,TYMSC,,114,52,1414,1412,,,EA,ORB",
                "GLOBALSTAR M001,1998-008A,25162,PAY,-,GLOB,1998-02-14,AFETR,,120,52,1500,1490,,,EA,ORB"]
        sat.write_text(json.dumps({"fetched_at": "2026-12-01T10:00:00Z", "body": "\r\n".join([head] + rows) + "\r\n"}))
        r = subprocess.run(["node", str(ROOT / "scripts" / "seo_family_counts.mjs"), "--active", str(act), "--satcat", str(sat)],
                           capture_output=True, text=True, cwd=ROOT)
        got = json.loads(r.stdout) if r.returncode == 0 else {}
        f = got.get("families") or {}
        ok(got.get("as_of") == "2026-12-01", f"the counts are of the earlier saved day ({got.get('as_of')}, {r.stderr.strip()})")
        ok((f.get("oneweb") or {}).get("satellites") == 2 and (f.get("gps") or {}).get("satellites") == 1 and (f.get("iridium") or {}).get("satellites") == 0,
           f"the constellations are counted by the network chips' rule, debris left out ({f})")
        ok((f.get("globalstar") or {}).get("satellites") == 1 and (f.get("globalstar") or {}).get("counted_by") == "operator",
           "Globalstar is counted by its owner code, working payloads only")
        ok((f.get("oneweb") or {}).get("height_km") == 1201 and (f.get("oneweb") or {}).get("oldest_working_launch") == "2019-02-27",
           f"the height is the median of the mean heights, the launch day the earliest ({f.get('oneweb')})")
else:
    print("note: node is not on PATH: the family counter is not run here (CI runs it)")

if failed:
    print("seo counts FAILED:\n  " + "\n  ".join(failed))
    sys.exit(1)
print(f"seo counts ok: the fallback is the index's ({S.counts_from_index(index)['active']} in the sample), written by the script, refused when typed or over {S.MAX_AGE_DAYS} days old")
