#!/usr/bin/env python3
"""Ask the big bundled catalogues whether they have a release newer than the one this repository was built from (forge #94).

    python3 scripts/check_releases.py

REPORT ONLY, yearly (the internal data-jobs runner's `releases` row, the first scheduled run of January). It changes no
file. One line per catalogue, then a summary line; exit 1 when a newer release is out or an upstream could not be asked,
0 when every catalogue is current. A newer release is a decision for a person (a rebuild, a new pin, a CREDITS line),
never an automatic one.

WHERE "WE HAVE" IS READ (the repository's own record, so the check moves when a rebuild moves it):
  HYG            registry/asset_sources.yaml, row hyg-database: the version in its name ("HYG Stellar Database v4.4")
  OpenNGC        scripts/build_deep_catalogue.py: READ_ON, the day NGC.csv was read from the master branch and pinned
  Natural Earth  scripts/build-eclipse-places.mjs: "version X.Y.Z", the tag the populated places were read at
                 (scripts/build-places.py reads the same repository's master, pinned by SHA-256, and fails on a new one)
  IMO calendar   registry/showers.yaml `peaks_from`: the last year whose source is an "IMO Meteor Shower Calendar"

WHERE "LATEST" IS ASKED, the simplest stable way:
  HYG            Codeberg's API: the file list of data/hyg/CURRENT (codeberg.org/astronexus/hyg has no releases or tags;
                 the current catalogue is the one hyg_vNN.csv.gz in that folder, NN the version without its dot)
  OpenNGC        GitHub's API, mattiaverga/OpenNGC releases/latest (tags are dates, vYYYYMMDD): newer when published
                 after READ_ON
  Natural Earth  GitHub's API, nvkelso/natural-earth-vector releases/latest (tags vX.Y.Z)
  IMO calendar   the calendar's PDF for the next years, www.imo.net/files/meteor-shower/calYYYY.pdf (the address
                 showers.yaml cites): an answer of 200 means that year's calendar is out
"""
from __future__ import annotations

import datetime as dt
import json
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
UA = "space-radar-release-check/1.0 (+https://github.com/Sara-Managed-Projects/space-radar)"
TIMEOUT = 30
HYG_API = "https://codeberg.org/api/v1/repos/astronexus/hyg/contents/data/hyg/CURRENT"
OPENNGC_API = "https://api.github.com/repos/mattiaverga/OpenNGC/releases/latest"
NE_API = "https://api.github.com/repos/nvkelso/natural-earth-vector/releases/latest"
IMO_PDF = "https://www.imo.net/files/meteor-shower/cal{year}.pdf"
IMO_AHEAD = 3  # years past ours to ask for


class Unknown(Exception):
    """The repository's own record or the upstream's answer could not be read; the message says which."""


def _get(url: str, opener, method: str = "GET"):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json, */*"}, method=method)
    try:
        with opener(req, timeout=TIMEOUT) as r:
            return getattr(r, "status", None) or r.getcode(), (r.read() if method == "GET" else b"")
    except urllib.error.HTTPError as e:
        return e.code, b""
    except (urllib.error.URLError, OSError, ValueError) as e:
        raise Unknown(f"{url}: unreachable: {getattr(e, 'reason', None) or e}")


def _json(url: str, opener):
    status, body = _get(url, opener)
    if status != 200:
        raise Unknown(f"{url}: HTTP {status}")
    try:
        return json.loads(body.decode("utf-8"))
    except ValueError:
        raise Unknown(f"{url}: not JSON")


def _vtuple(v: str) -> tuple[int, ...]:
    return tuple(int(x) for x in re.findall(r"\d+", v))


def _read(rel: str, root: Path) -> str:
    p = root / rel
    if not p.exists():
        raise Unknown(f"{rel} is missing")
    return p.read_text(encoding="utf-8")


# ---- HYG

def hyg_have(root: Path = ROOT) -> str:
    doc = yaml.safe_load(_read("registry/asset_sources.yaml", root)) or {}
    row = next((s for s in doc.get("sources") or [] if s.get("id") == "hyg-database"), None)
    m = re.search(r"\bv(\d+\.\d+)\b", (row or {}).get("name", ""))
    if not m:
        raise Unknown("registry/asset_sources.yaml hyg-database: no version (vX.Y) in its name")
    return m.group(1)


def hyg_latest(opener) -> str:
    files = _json(HYG_API, opener)
    names = [f.get("name", "") for f in files if isinstance(f, dict)] if isinstance(files, list) else []
    found = [m for n in names if (m := re.fullmatch(r"hyg_v(\d)(\d+)\.csv(?:\.gz)?", n))]
    if not found:
        raise Unknown(f"{HYG_API}: no hyg_vNN.csv.gz in data/hyg/CURRENT ({', '.join(names) or 'empty'})")
    versions = [f"{m.group(1)}.{m.group(2)}" for m in found]
    return max(versions, key=_vtuple)


# ---- OpenNGC

def openngc_have(root: Path = ROOT) -> str:
    m = re.search(r'^READ_ON\s*=\s*"(\d{4}-\d\d-\d\d)"', _read("scripts/build_deep_catalogue.py", root), re.M)
    if not m:
        raise Unknown("scripts/build_deep_catalogue.py: no READ_ON date")
    return m.group(1)


def openngc_latest(opener) -> tuple[str, str]:
    doc = _json(OPENNGC_API, opener)
    tag, published = doc.get("tag_name"), (doc.get("published_at") or "")[:10]
    if not tag or not re.fullmatch(r"\d{4}-\d\d-\d\d", published):
        raise Unknown(f"{OPENNGC_API}: no tag_name or published_at")
    return tag, published


# ---- Natural Earth

def ne_have(root: Path = ROOT) -> str:
    m = re.search(r"version (\d+\.\d+\.\d+)", _read("scripts/build-eclipse-places.mjs", root))
    if not m:
        raise Unknown("scripts/build-eclipse-places.mjs: no 'version X.Y.Z'")
    return m.group(1)


def ne_latest(opener) -> str:
    tag = _json(NE_API, opener).get("tag_name") or ""
    if not re.fullmatch(r"v?\d+(\.\d+)+", tag):
        raise Unknown(f"{NE_API}: tag_name {tag!r} is not vX.Y.Z")
    return tag.lstrip("v")


# ---- IMO

def imo_have(root: Path = ROOT) -> int:
    doc = yaml.safe_load(_read("registry/showers.yaml", root)) or {}
    years = [int(y) for y, src in (doc.get("peaks_from") or {}).items()
             if str(src).startswith("IMO Meteor Shower Calendar")]
    if not years:
        raise Unknown("registry/showers.yaml peaks_from: no year read from an IMO calendar")
    return max(years)


def imo_latest(have: int, opener) -> int:
    latest = have
    for year in range(have + 1, have + 1 + IMO_AHEAD):
        status, _ = _get(IMO_PDF.format(year=year), opener, method="HEAD")
        if status == 200:
            latest = year
        elif status != 404:
            raise Unknown(f"{IMO_PDF.format(year=year)}: HTTP {status}")
    return latest


# ---- the report

def checks(root: Path, opener) -> list[tuple[str, str, bool]]:
    """[(name, sentence, needs_a_look)]."""
    out = []

    def one(name, fn):
        try:
            out.append((name, *fn()))
        except Unknown as e:
            out.append((name, f"could not look: {e}", True))

    def hyg():
        have, latest = hyg_have(root), hyg_latest(opener)
        if _vtuple(latest) > _vtuple(have):
            return f"newer release available: v{latest} (we have v{have})", True
        return f"current: v{have}", False

    def openngc():
        have = openngc_have(root)
        tag, published = openngc_latest(opener)
        if published > have:
            return f"newer release available: {tag} of {published} (we have master as read on {have})", True
        return f"current: master as read on {have} (latest release {tag} of {published})", False

    def ne():
        have, latest = ne_have(root), ne_latest(opener)
        if _vtuple(latest) > _vtuple(have):
            return f"newer release available: v{latest} (we have v{have})", True
        return f"current: v{have}", False

    def imo():
        have = imo_have(root)
        latest = imo_latest(have, opener)
        if latest > have:
            return f"newer release available: the {latest} calendar (we have {have})", True
        return f"current: the {have} calendar (the {have + 1} one is not out)", False

    for name, fn in (("HYG", hyg), ("OpenNGC", openngc), ("Natural Earth", ne), ("IMO meteor-shower calendar", imo)):
        one(name, fn)
    return out


def main(argv=None, opener=urllib.request.urlopen, root: Path = ROOT) -> int:
    if argv:
        print("usage: python3 scripts/check_releases.py   (no options)", file=sys.stderr)
        return 2
    rows = checks(root, opener)
    for name, sentence, _ in rows:
        print(f"{name}: {sentence}")
    look = [name for name, _, bad in rows if bad]
    print(f"releases {dt.date.today().isoformat()}: {len(rows)} catalogues, "
          + (f"needs a look: {', '.join(look)}" if look else "all current"), flush=True)
    return 1 if look else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
