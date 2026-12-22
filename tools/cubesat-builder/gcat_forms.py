"""Add rows to registry/cubesats.yaml from a fresh copy of McDowell's GCAT (smallsat-1, 2026-12-21).

    python3 tools/cubesat-builder/gcat_forms.py --satcat <satcat.tsv> [<satcat100k.tsv>] --catalogue <dir with celestrak-{active,visual,stations}.json or {active,visual,stations}.json> [--write]

For every satellite in the catalogue copy (the site's own data/v1/celestrak-*.json) that registry/cubesats.yaml does not list yet, GCAT's row is found by catalogue number (its
`Satcat` column only: where GCAT writes NNA there, it does not agree which object carries that number, and the row is not used). A row is added when:
  - `Bus` names a CubeSat form drawn here: 0.5U, 1U, 1.5U, 2U, 3U, 4U, 6U, 8U, 12U, 16U (16U with a maker's suffix such as `M16P`, `MP16`, `EPIC` or `MP42` is still a 16U), and
    6UXL or 12UXL, drawn as the 6U or 12U body (`"xl": true`: the XL's extra volume depends on the dispenser and is not drawn);
    a form with GCAT's own `?` is kept with `"doubt": true`, and the card says the form is uncertain;
  - `Shape` is the body alone (`Box`, `Box?`, `Cube`) or the body with two panels (`Box+2 pan` in any spacing, with or without `?`); two panels are drawn only on 3U, 6U, 8U, 12U and 16U.
NOT ADDED, and left as they were: 0.25U and 0.3U (not CubeSat forms we draw), `Cubesat?` with no form, `1x4U`, and every other shape (one, three, four or eight panels, a boom, a sail,
a helix, an antenna), because the file would leave out what GCAT says is there. Rows already in the registry are never changed. A number that already wears a file of its own through
a name route (scene/realmodels.js REAL_MODELS.named, which is read before the CubeSat table) is skipped: the table would never be read for it.
"""
import argparse
import json
import os
import re
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
REG = os.path.join(ROOT, "registry", "cubesats.yaml")
FORMS = {"0.5U": "0.5u", "1U": "1u", "1.5U": "1.5u", "2U": "2u", "3U": "3u", "4U": "4u", "6U": "6u", "8U": "8u", "12U": "12u", "16U": "16u", "6UXL": "6u", "12UXL": "12u"}
WINGED = {"3u", "6u", "8u", "12u", "16u", "3p"}
# smallsat-6 (2026-12-22): PocketQubes, drawn to the PocketQube Standard (issue 1, 2018). GCAT's `PocketQube 1P` / `1.5P` / `3P` name the form; its bare `PQ` names none, and is read as a
# 1P only where GCAT's own row gives a 1P's 0.05 m length and 0.25 kg (the Standard's 1P mass). 'Box+2 ant' on a 1P wears the 1P form with its two tape antennas (`"ant": true`).
PQ_FORMS = {"1P": "1p", "1.5P": "1.5p", "3P": "3p"}
ANTENNAS = {"1p"}
# smallsat-7 (2026-12-22): more GCAT shape words, drawn as generic dress on the standard body (tools/cubesat-builder/cube.py build_variant): four panels in a cross
# ('Box+4 pan'), three panels ('Box+3 pan'), one panel ('Box+pan', 'Box+1 pan', 'Box+panel'), a boom ('Box+boom') and a drag sail ('Box+sail'), each only on the forms drawn.
# A 6U 'Box+sail' is not drawn: GCAT's only ones are PREFIRE 1 and 2, which carry no sail (their 12.7 m span is ACS3's).
DRESSED = {"4pan": {"3u", "6u", "8u", "12u", "16u"}, "3pan": {"6u"}, "1pan": {"3u", "6u", "8u", "12u"}, "boom": {"2u", "3u", "4u"}, "sail": {"1u", "12u"}}


def read_gcat(paths):
    by_num, by_j, by_piece = {}, {}, {}
    for path in paths:
        cols = None
        with open(path, encoding="utf-8", errors="replace") as f:
            for line in f:
                if line.startswith("#JCAT"):
                    cols = line[1:].rstrip("\n").split("\t")
                    continue
                if line.startswith("#") or cols is None:
                    continue
                d = dict(zip(cols, (x.strip() for x in line.rstrip("\n").split("\t"))))
                by_j[d["JCAT"]] = d
                by_piece[d.get("Piece", "").replace(" ", "")] = d
                if d["Satcat"].isdigit():
                    by_num[int(d["Satcat"])] = d
    return by_num, by_j, by_piece


def form_of(bus):
    m = re.match(r"^Cubesat\s+(\d+(?:\.\d+)?U(?:XL)?)(\?)?(?:\s+(?:M16P|MP16|EPIC|MP42))?$", bus)
    if not m or m.group(1) not in FORMS:
        return None
    return FORMS[m.group(1)], bool(m.group(2)), m.group(1).endswith("XL")


def pq_form_of(d):
    m = re.match(r"^PocketQube\s+(\d(?:\.\d)?P)$", d.get("Bus", ""))
    if m:
        return PQ_FORMS.get(m.group(1))
    if d.get("Bus") == "PQ" and d.get("Length") == "0.050" and d.get("Mass") == "0.250":
        return "1p"
    return None


def shape_of(shape):
    s = re.sub(r"\s+", "", shape)
    q = s.endswith("?")
    s = s.rstrip("?")
    if s in ("Box", "Cube"):
        return False, q
    if re.fullmatch(r"Box\+2pan", s, re.I):
        return True, q
    if re.fullmatch(r"Box\+2ant", s, re.I):
        return "ant", q
    for dress, pat in (("4pan", r"Box\+4pan"), ("3pan", r"Box\+3pan"), ("1pan", r"Box\+(1)?pan(el)?"), ("boom", r"Box\+boom"), ("sail", r"Box\+sail")):
        if re.fullmatch(pat, s, re.I):
            return "dress:" + dress, q
    return None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--satcat", required=True, nargs="+", help="satcat.tsv (numbers 1 to 69999) and satcat100k.tsv (from 100000)")
    ap.add_argument("--catalogue", required=True)
    ap.add_argument("--write", action="store_true")
    a = ap.parse_args()
    text = open(REG, encoding="utf-8").read()
    have = {json.loads(l.strip()[2:])["norad"] for l in text.splitlines() if l.startswith("  - {")}
    by_num, by_j, by_piece = read_gcat(a.satcat)
    objs = {}
    for g in ("active", "visual", "stations"):
        for name in (f"celestrak-{g}.json", f"{g}.json"):
            p = os.path.join(a.catalogue, name)
            if os.path.exists(p):
                for o in json.load(open(p))["body"]:
                    objs[int(o["NORAD_CAT_ID"])] = o
    cand = []
    for n, o in sorted(objs.items()):
        if n in have or re.search(r"\bDEB\b|DEBRIS|R/B|ROCKET BODY", o["OBJECT_NAME"].upper()):
            continue
        d = by_num.get(n)
        if not d or d.get("Type", "").strip()[:1] != "P":
            continue
        f = form_of(d.get("Bus", ""))
        pq = pq_form_of(d)
        if pq:
            f = (pq, False, False)
        s = shape_of(d.get("Shape", ""))
        if not f or s is None:
            continue
        form, fdoubt, xl = f
        wings, sdoubt = s
        ant = wings == "ant"
        dress = wings[6:] if isinstance(wings, str) and wings.startswith("dress:") else None
        if ant or dress:
            wings = False
            if ant and form not in ANTENNAS:
                continue
            if dress and form not in DRESSED[dress]:
                continue
        if wings and form not in WINGED:
            continue
        row = {"norad": n, "name": o["OBJECT_NAME"], "jcat": d["JCAT"], "form": form, "wings": wings, "shape": d["Shape"]}
        if ant:
            row["ant"] = True
        if dress:
            row["dress"] = dress
        if d["Bus"] != ("Cubesat " + form.upper() if not pq else "PocketQube " + form.upper()):
            row["bus"] = d["Bus"]
        if fdoubt or sdoubt:
            row["doubt"] = True
        if xl:
            row["xl"] = True
        cand.append((row, (o.get("OBJECT_ID") or "")[:4]))
    # skip what a name route already draws with a file of its own
    tmp = os.path.join(os.environ.get("TMPDIR", "/tmp"), "gcat_forms_in.json")
    json.dump([[r["norad"], r["name"], int(y) if y.isdigit() else None] for r, y in cand], open(tmp, "w"))
    routes = json.loads(subprocess.check_output(["node", os.path.join(HERE, "routeof.mjs"), ROOT, tmp]))
    # a name route that draws a build of its own (ACS3's procedural solar sail) also wins over the table (smallsat-7)
    add = [r for r, _ in cand if not routes.get(str(r["norad"])) or str(routes.get(str(r["norad"]))).startswith("cubesat-")]
    skipped = [(r["name"], routes.get(str(r["norad"]))) for r, _ in cand if r not in add]
    print(f"{len(cand)} candidates, {len(add)} added, {len(skipped)} already drawn by a name route: {skipped[:12]}", file=sys.stderr)
    if a.write and add:
        rows = [l for l in text.splitlines() if l.startswith("  - {")]
        rows += ["  - " + json.dumps(r, ensure_ascii=False) for r in add]
        rows.sort(key=lambda l: json.loads(l[4:])["norad"])
        head = text[: text.index("  - {")]
        open(REG, "w", encoding="utf-8").write(head + "\n".join(rows) + "\n")
    import collections
    print(collections.Counter(r["form"] + ("-wings" if r["wings"] else "") + ("-ant" if r.get("ant") else "") + ("-" + r["dress"] if r.get("dress") else "") + ("?" if r.get("doubt") else "") for r in add), file=sys.stderr)


if __name__ == "__main__":
    main()
