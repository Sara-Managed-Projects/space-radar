#!/usr/bin/env python3
"""Every category the map draws has an album, and every picture in it is of that category (12 Dec 2026).

    python3 tests/test_category_album.py

registry/visual-classes.yaml gives each class an `album:`, the records models.spaceradar.ai's category page is
photographed from (tests/probes/look/album.js takes the pictures on a runner). This fails when:

  * a class with members has no album, or more than three pictures;
  * an album's id is not a member of its own class (a live satellite may be `sat-<NORAD>`, since the catalogue's
    satellites are not in the registries);
  * a `select:` names a stage rung registry/stages.yaml does not have, a layer registry/layers.yaml does not have,
    or a record no class takes;
  * site/js/data/visualclasses.js does not carry the album as the YAML says.

Each rule is shown to fail on a registry broken on purpose. Stdlib and PyYAML.
"""
import copy
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))
import coverage  # noqa: E402
import gen_visual_classes_js  # noqa: E402

SAT = re.compile(r"^sat-\d+$")
# The bands of the sky's other light (site/js/data/otherlight.js OTHER_LIGHT ids)
BANDS = set(re.findall(r'"id": "([a-z]+)"', (ROOT / "site/js/data/otherlight.js").read_text(encoding="utf-8")))


def _systems_of(doc) -> list:
    rows = doc.get("systems") if isinstance(doc, dict) else doc
    return [s for s in rows or [] if isinstance(s, dict) and s.get("id")]


def problems(doc: dict) -> list:
    rows = coverage.collect(doc)["rows"]
    members: dict = {}
    for r in rows:
        if r["class"]:
            members.setdefault(r["class"], set()).add(r["ref"])
    anyref = {r["ref"] for r in rows}
    stages = {s["id"] for s in (yaml.safe_load((ROOT / "registry/stages.yaml").read_text()) or {}).get("stages") or []}
    # a star system's own stage: the typed ones are in stages.yaml, the generated ones are registered as `system-<id>`
    stages |= {"system-" + s["id"] for f in ("systems.yaml", "systems-generated.yaml")
               for s in (_systems_of(yaml.safe_load((ROOT / "registry" / f).read_text()) or {}))}
    worlds = {w["id"] for w in (yaml.safe_load((ROOT / "registry/worlds.yaml").read_text()) or {}).get("worlds") or [] if isinstance(w, dict) and w.get("id")}
    layers = {l["id"] for l in (yaml.safe_load((ROOT / "registry/layers.yaml").read_text()) or {}).get("layers") or []}
    out = []
    for c in doc.get("classes") or []:
        cid, album = c["id"], c.get("album")
        if not members.get(cid):
            continue
        if not album:
            out.append(f"{cid}: has members and no album")
            continue
        if len(album) > 3:
            out.append(f"{cid}: {len(album)} pictures in its album; three at most")
        ids = [a if isinstance(a, str) else a.get("id") for a in album]
        if len(set(ids)) != len(ids):
            out.append(f"{cid}: the album names one record twice")
        for a in album:
            aid = a if isinstance(a, str) else a.get("id")
            sel = None if isinstance(a, str) else a.get("select")
            if not aid:
                out.append(f"{cid}: an album entry with no id: {a!r}")
                continue
            if aid not in members[cid] and not (cid == "ARTIFICIAL_SATELLITE" and SAT.match(aid)):
                out.append(f"{cid}: album id {aid} is not a member of {cid}")
            view = None if isinstance(a, str) else a.get("view")
            if not isinstance(a, str) and not sel and not a.get("name") and not view:
                out.append(f"{cid}: {aid} is written as a map with no select, name or view")
            if view:
                dist = [k for k in ("km", "au", "mly", "gly") if isinstance(view.get(k), (int, float)) and view[k] > 0]
                around = str(view.get("around") or "")
                if view.get("stage") not in stages | worlds:
                    out.append(f"{cid}: {aid}'s view stands on stage {view.get('stage')!r}, which no registry has")
                if len(dist) != 1:
                    out.append(f"{cid}: {aid}'s view needs one distance, km, au, mly or gly")
                if not (around == "sun" or around in anyref or re.fullmatch(r"radec:-?[\d.]+,-?[\d.]+,[\d.]+", around)):
                    out.append(f"{cid}: {aid}'s view is round {around!r}: sun, a record or radec:<ra>,<dec>,<Gly>")
                if view.get("band") and view["band"] not in BANDS:
                    out.append(f"{cid}: {aid}'s view shows band {view['band']!r}, which the map's other light does not have")
                if "labels" in view and not isinstance(view["labels"], bool):
                    out.append(f"{cid}: {aid}'s view labels is not true or false")
                if "stars" in view and (not isinstance(view["stars"], bool) or not view.get("labels")):
                    out.append(f"{cid}: {aid}'s view stars is true or false, and only with labels")
                tilt = view.get("tilt")
                if tilt is not None and not (isinstance(tilt, (int, float)) and 0 <= tilt < 90):
                    out.append(f"{cid}: {aid}'s view tilt is not 0 to 90 degrees")
                off = view.get("offset")
                if off is not None and not (isinstance(off, list) and len(off) == 3 and all(isinstance(x, (int, float)) for x in off) and any(off)):
                    out.append(f"{cid}: {aid}'s view offset is not three numbers")
                if view.get("layer") and view["layer"] not in layers:
                    out.append(f"{cid}: {aid}'s view switches on layer {view['layer']}, which registry/layers.yaml does not have")
            if sel:
                kind, _, val = sel.partition(":") if ":" in sel else ("record", "", sel)
                if kind == "stage" and val not in stages:
                    out.append(f"{cid}: {aid} selects stage {val}, which registry/stages.yaml does not have")
                elif kind == "layer" and val not in layers:
                    out.append(f"{cid}: {aid} selects layer {val}, which registry/layers.yaml does not have")
                elif kind == "record" and val not in anyref:
                    out.append(f"{cid}: {aid} selects {val}, which no class takes")
                elif kind not in ("stage", "layer", "record"):
                    out.append(f"{cid}: {aid} selects {sel!r}: a record id, stage:<rung> or layer:<id>")
    return out


def main() -> int:
    doc = coverage._yaml("visual-classes.yaml")
    found = problems(doc)
    js = (ROOT / "site/js/data/visualclasses.js").read_text(encoding="utf-8")
    for c in doc.get("classes") or []:
        for a in c.get("album") or []:
            aid = a if isinstance(a, str) else a["id"]
            if f'"{aid}"' not in js:
                found.append(f"{c['id']}: site/js/data/visualclasses.js does not carry album id {aid}: run python3 scripts/gen_visual_classes_js.py")
    if not re.search(r'"album": \[', js):
        found.append("site/js/data/visualclasses.js carries no album at all")

    # Each rule fails on a registry broken on purpose.
    def broken(edit) -> list:
        d = copy.deepcopy(doc)
        edit({c["id"]: c for c in d["classes"]})
        return problems(d)
    checks = [
        ("no album", lambda c: c["SUN"].pop("album"), "SUN: has members and no album"),
        ("four pictures", lambda c: c["GAS_GIANT"].__setitem__("album", ["jupiter", "saturn", "jupiter", "saturn"]), "GAS_GIANT: 4 pictures"),
        ("another class's member", lambda c: c["GAS_GIANT"].__setitem__("album", ["mars"]), "album id mars is not a member of GAS_GIANT"),
        ("a satellite outside its class", lambda c: c["STAR"].__setitem__("album", ["sat-25544"]), "album id sat-25544 is not a member of STAR"),
        ("an unknown stage", lambda c: c["HELIOSPHERE"].__setitem__("album", [{"id": "heliosphere", "select": "stage:nowhere"}]), "selects stage nowhere"),
        ("an unknown layer", lambda c: c["EARTH_LIVE"].__setitem__("album", [{"id": "aurora", "select": "layer:nothing"}]), "selects layer nothing"),
        ("a view on no stage", lambda c: c["CMB_AND_HORIZON"].__setitem__("album", [{"id": "cmb", "view": {"stage": "nowhere", "around": "sun", "gly": 30}}]), "stands on stage 'nowhere'"),
        ("a view with two distances", lambda c: c["CMB_AND_HORIZON"].__setitem__("album", [{"id": "cmb", "view": {"stage": "local-group", "around": "sun", "gly": 30, "mly": 2}}]), "needs one distance"),
        ("one record twice", lambda c: c["GAS_GIANT"].__setitem__("album", ["jupiter", "jupiter"]), "names one record twice"),
        ("an unknown record", lambda c: c["RINGS"].__setitem__("album", [{"id": "saturn-ring", "select": "no-such-record"}]), "selects no-such-record, which no class takes"),
    ]
    for what, edit, want in checks:
        got = broken(edit)
        if not any(want in p for p in got):
            found.append(f"the rule for {what} does not fire (wanted {want!r}, got {got})")

    # The generator writes what the YAML says.
    rendered = gen_visual_classes_js.render(doc)[0][2]
    for c, row in zip(doc["classes"], rendered):
        if (c.get("album") or None) != (row.get("album") or None):
            found.append(f"{c['id']}: the generator writes album {row.get('album')!r}, the YAML says {c.get('album')!r}")

    for p in found:
        print("FAIL " + p)
    n = sum(len(c.get("album") or []) for c in doc["classes"])
    with_album = sum(1 for c in doc["classes"] if c.get("album"))
    print(f"{'ok' if not found else 'FAILED'}: {with_album} categories with an album, {n} pictures, each of its own category; {len(checks)} refusals fire")
    return 1 if found else 0


if __name__ == "__main__":
    sys.exit(main())
