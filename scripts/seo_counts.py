#!/usr/bin/env python3
"""The satellite counts the crawlable pages fall back on, written from the harvester's index (forge #89).

The /starlink/ and /satellites/ pages state how many objects the saved element sets hold.
scripts/seo_pages.py satellite_counts() reads them from the harvester's data/v1/index.json when
the build is given it (scripts/deploy.sh fetches it), and from registry/seo-facts.yaml when it is
not. Until 2026-11-08 that fallback was typed in by hand (16,587 and 11,129 "as of" 2026-09-22),
weeks behind the snapshot. Now this script writes it, from the same two index rows the deploy
reads, with the day they were fetched; nobody types a count.

    python3 scripts/seo_counts.py --index FILE_OR_URL --write   rewrite the block from an index
    python3 scripts/seo_counts.py --index FILE_OR_URL --write --active FILE_OR_URL --satcat FILE_OR_URL
                                                                and the family pages' block from the saved catalogues
    python3 scripts/seo_counts.py --check                       the blocks are written ones, and young

THE FAMILIES (forge internal #110). The /o/<family>-satellites.html pages (scripts/seo_families.py) state how many of
OneWeb, Kuiper, GPS ... the saved catalogues hold, with their typical height and tilt. `family_counts` is written the
same way: scripts/seo_family_counts.mjs counts the harvester's saved active catalogue and SATCAT by the map's own rules
(the network chips', ui/networks.js, and Find's operators, data/owners.js), and --check holds it to the same rules.

--check (no network; tests/test_seo_counts.py runs it) refuses a block the script did not write
(its `source:` line says so), counts that are not positive whole numbers, and a day more than
MAX_AGE_DAYS before today, naming the command to run. The weekly data job (forge #93) runs
--write; this check is what goes red when it has not.
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import re
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
FACTS = ROOT / "registry" / "seo-facts.yaml"
LIVE_INDEX = "https://www.spaceradar.ai/data/v1/index.json"
ROWS = ("celestrak-active", "celestrak-supplemental-starlink")
# A month and a half: the weekly job has missed five runs before this goes red.
MAX_AGE_DAYS = 45
WRITTEN = "written by scripts/seo_counts.py from the harvester's index"
LIVE_ACTIVE = "https://www.spaceradar.ai/data/v1/celestrak-active.cols.json"
LIVE_SATCAT = "https://www.spaceradar.ai/data/v1/celestrak-satcat.json"
FAMILY_WRITTEN = "written by scripts/seo_counts.py from the harvester's saved catalogues"


def counts_from_index(index: dict) -> dict:
    """{active, starlink, as_of} from the index's two rows; SystemExit naming what is missing."""
    snaps = (index or {}).get("snapshots") or {}
    rows = [snaps.get(r) or {} for r in ROWS]
    for rid, row in zip(ROWS, rows):
        if not (isinstance(row.get("items"), int) and row["items"] > 0 and row.get("fetched_at")):
            raise SystemExit(f"seo_counts: the index has no item count and day for {rid}")
    return {"active": rows[0]["items"], "starlink": rows[1]["items"],
            "as_of": min(r["fetched_at"] for r in rows)[:10]}


def block_text(c: dict) -> str:
    return ("satellite_counts:\n"
            f"  as_of: {c['as_of']}\n"
            f"  source: \"CelesTrak's active catalogue and Starlink supplemental file as the harvester saved them, "
            f"{WRITTEN} of {c['as_of']}\"\n"
            f"  active_objects: {c['active']}\n"
            f"  starlink_objects: {c['starlink']}\n")


BLOCK = re.compile(r"^satellite_counts:\n(?:  .*\n)+", re.M)


def write(text: str, c: dict) -> str:
    if not BLOCK.search(text):
        raise SystemExit("seo_counts: registry/seo-facts.yaml has no satellite_counts block to rewrite")
    return BLOCK.sub(lambda _m: block_text(c), text, count=1)


FAMILY_BLOCK = re.compile(r"^family_counts:\n(?:  .*\n)+", re.M)


def family_block_text(c: dict) -> str:
    """The `family_counts` block from seo_family_counts.mjs's JSON: {as_of, families: {id: {...}}}."""
    rows = []
    for fid, f in c["families"].items():
        vals = ", ".join(f"{k}: {'null' if v is None else v}" for k, v in f.items())
        rows.append(f"    {fid}: {{{vals}}}\n")
    return ("family_counts:\n"
            f"  as_of: {c['as_of']}\n"
            f"  source: \"CelesTrak's active catalogue and SATCAT as the harvester saved them, counted by the map's own rules "
            f"(scripts/seo_family_counts.mjs), {FAMILY_WRITTEN} of {c['as_of']}\"\n"
            "  families:\n" + "".join(rows))


def write_families(text: str, c: dict) -> str:
    block = family_block_text(c)
    if FAMILY_BLOCK.search(text):
        return FAMILY_BLOCK.sub(lambda _m: block, text, count=1)
    return text.rstrip("\n") + "\n" + block


def family_counts(active: str, satcat: str) -> dict:
    """Run scripts/seo_family_counts.mjs on two saved copies (paths); SystemExit with its words when it fails."""
    import shutil
    import subprocess
    node = shutil.which("node")
    if not node:
        raise SystemExit("seo_counts: the family counts need Node 22 on PATH (they are the map's own JavaScript rules)")
    run = subprocess.run([node, str(ROOT / "scripts" / "seo_family_counts.mjs"), "--active", active, "--satcat", satcat],
                         capture_output=True, text=True, cwd=ROOT)
    if run.returncode != 0:
        raise SystemExit(f"seo_counts: scripts/seo_family_counts.mjs failed:\n{run.stderr}")
    c = json.loads(run.stdout)
    if not c.get("as_of") or not c.get("families"):
        raise SystemExit("seo_counts: the saved catalogues carry no day or no family")
    return c


def problems(text: str, today: dt.date) -> list:
    import yaml
    facts = (yaml.safe_load(text) or {}).get("satellite_counts") or {}
    out = []
    run = f"run: python3 scripts/seo_counts.py --index {LIVE_INDEX} --write"
    if WRITTEN not in str(facts.get("source") or ""):
        out.append(f"registry/seo-facts.yaml: satellite_counts was not written by this script (a count typed in by hand); {run}")
    for k in ("active_objects", "starlink_objects"):
        if not (isinstance(facts.get(k), int) and facts[k] > 0):
            out.append(f"registry/seo-facts.yaml: satellite_counts.{k} is not a positive whole number")
    day = facts.get("as_of")
    if not isinstance(day, dt.date):
        out.append("registry/seo-facts.yaml: satellite_counts.as_of is not a day")
    elif (today - day).days > MAX_AGE_DAYS:
        out.append(f"registry/seo-facts.yaml: the counts are of {day}, more than {MAX_AGE_DAYS} days before {today}; {run}")
    fam = (yaml.safe_load(text) or {}).get("family_counts") or {}
    frun = f"run: python3 scripts/seo_counts.py --index {LIVE_INDEX} --active {LIVE_ACTIVE} --satcat {LIVE_SATCAT} --write"
    if FAMILY_WRITTEN not in str(fam.get("source") or ""):
        out.append(f"registry/seo-facts.yaml: family_counts was not written by this script; {frun}")
    rows = fam.get("families") or {}
    if not rows:
        out.append("registry/seo-facts.yaml: family_counts has no families")
    for fid, f in rows.items():
        f = f or {}
        if not (isinstance(f.get("satellites"), int) and f["satellites"] > 0):
            out.append(f"registry/seo-facts.yaml: family_counts.{fid}.satellites is not a positive whole number")
    fday = fam.get("as_of")
    if not isinstance(fday, dt.date):
        out.append("registry/seo-facts.yaml: family_counts.as_of is not a day")
    elif (today - fday).days > MAX_AGE_DAYS:
        out.append(f"registry/seo-facts.yaml: the family counts are of {fday}, more than {MAX_AGE_DAYS} days before {today}; {frun}")
    return out


def local_copy(where: str, tmp: Path) -> str:
    """A saved copy as a local path: a file as it is, an https URL downloaded once into tmp."""
    if not where.startswith("https://"):
        return where
    dest = tmp / where.rsplit("/", 1)[-1]
    with urllib.request.urlopen(where, timeout=60) as r:
        dest.write_bytes(r.read())
    return str(dest)


def read_index(where: str) -> dict:
    if where.startswith("https://"):
        with urllib.request.urlopen(where, timeout=30) as r:
            return json.loads(r.read().decode("utf-8"))
    return json.loads(Path(where).read_text(encoding="utf-8"))


def main(argv: list) -> int:
    ap = argparse.ArgumentParser(description=__doc__.split("\n")[0])
    ap.add_argument("--index", help="a copy of data/v1/index.json, or its https URL")
    ap.add_argument("--write", action="store_true", help="rewrite registry/seo-facts.yaml's satellite_counts from --index")
    ap.add_argument("--active", help="with --write: the saved active catalogue (celestrak-active.cols.json), a file or its https URL")
    ap.add_argument("--satcat", help="with --write: the saved SATCAT (celestrak-satcat.json), a file or its https URL")
    ap.add_argument("--check", action="store_true", help="the block was written by this script and is young enough (no network)")
    args = ap.parse_args(argv)
    if args.write:
        if not args.index:
            ap.error("--write needs --index")
        c = counts_from_index(read_index(args.index))
        text = write(FACTS.read_text(encoding="utf-8"), c)
        print(f"seo_counts: {c['active']} active, {c['starlink']} Starlink, as of {c['as_of']}")
        if args.active or args.satcat:
            if not (args.active and args.satcat):
                ap.error("the family counts need both --active and --satcat")
            import tempfile
            with tempfile.TemporaryDirectory() as tmp:
                fc = family_counts(local_copy(args.active, Path(tmp)), local_copy(args.satcat, Path(tmp)))
            text = write_families(text, fc)
            print("seo_counts: families " + ", ".join(f"{k} {v['satellites']}" for k, v in fc["families"].items()) + f", as of {fc['as_of']}")
        FACTS.write_text(text, encoding="utf-8")
        return 0
    if args.check:
        said = problems(FACTS.read_text(encoding="utf-8"), dt.date.today())
        print("seo_counts REFUSED:\n  " + "\n  ".join(said) if said else "seo_counts ok: the fallback counts were written from the index, and are young")
        return 1 if said else 0
    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
