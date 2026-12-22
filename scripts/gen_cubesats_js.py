#!/usr/bin/env python3
"""Mirror the catalogue numbers of registry/cubesats.yaml into site/js/data/cubesats.js.

Release 2.0.0 (batch m2-buses; forge #118). realModelFor() (scene/realmodels.js) draws a catalogued CubeSat as the form factor McDowell's GCAT names for it (1U, 2U, 3U, 6U,
12U; with two deployed panels where GCAT's `Shape` says so). The browser never parses YAML, so this is the table it reads: `{file key: [catalogue numbers]}`, grouped.

Run:  python3 scripts/gen_cubesats_js.py           # write it
      python3 scripts/gen_cubesats_js.py --check   # exit 1 if the checked-in file is stale
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _genmirror import Mirror  # noqa: E402

FORMS = ("0.5u", "1u", "1.5u", "2u", "3u", "4u", "6u", "8u", "12u", "16u", "1p", "1.5p", "3p")  # smallsat-1 (2026-12-21): 0.5U, 1.5U, 4U, 8U and 16U added; smallsat-6: PocketQubes 1P, 1.5P, 3P
WINGED = ("3u", "6u", "8u", "12u", "16u", "3p")
ANTENNAS = ("1p",)
# smallsat-7 (2026-12-22): GCAT shape words drawn as generic dress on the standard body, and the forms that carry each (tools/cubesat-builder/gcat_forms.py DRESSED)
DRESSED = {"4pan": ("3u", "6u", "8u", "12u", "16u"), "3pan": ("6u",), "1pan": ("3u", "6u", "8u", "12u"), "boom": ("2u", "3u", "4u"), "sail": ("1u", "12u")}
DRESS_NAMES = {"4pan": "with four deployed panels", "3pan": "with three deployed panels", "1pan": "with one deployed panel", "boom": "with a deployed boom", "sail": "with a drag sail"}  # smallsat-6: a 1P whose GCAT shape is 'Box+2 ant' wears the 1P form with its two tape antennas
# smallsat-1: the forms GCAT names beyond the 1U-12U set, as [far-view build, card name]. Their entries are made here, off the boot graph
# (BRIEF-3D-ALL, 21 Dec: the first visit has about 0.1 % of its byte budget left), and realmodels.js adds them when this file loads.
EXTRA_FORMS = {
    "0.5u": ["cubesat-1u", "a 0.5U CubeSat form"],
    "1.5u": ["cubesat-1u", "a standard 1.5U CubeSat form"],
    "4u": ["cubesat", "a 4U CubeSat form"],
    "8u": ["cubesat-6u", "an 8U CubeSat form"],
    "8u-wings": ["cubesat-6u", "an 8U CubeSat form with two deployed panels"],
    "16u": ["cubesat-6u", "a 16U CubeSat form"],
    "16u-wings": ["cubesat-6u", "a 16U CubeSat form with two deployed panels"],
    # smallsat-6 (2026-12-22): PocketQubes, to the PocketQube Standard (issue 1, 2018) sizes
    "1p": ["cubesat-1u", "a 1P PocketQube form"],
    "1p-ant": ["cubesat-1u", "a 1P PocketQube form with two antennas"],
    "1.5p": ["cubesat-1u", "a 1.5P PocketQube form"],
    "3p-wings": ["cubesat-1u", "a 3P PocketQube form with two deployed panels"],
}
# smallsat-7: the dressed forms; the far view draws the body's own build
_FAR = {"1u": "cubesat-1u", "2u": "cubesat-1u", "3u": "cubesat", "4u": "cubesat", "6u": "cubesat-6u", "8u": "cubesat-6u", "12u": "cubesat-6u", "16u": "cubesat-6u"}
for _d, _forms in DRESSED.items():
    for _f in _forms:
        EXTRA_FORMS[f"{_f}-{_d}"] = [_FAR[_f], f"{'an' if _f[0] == '8' else 'a'} {_f.upper()} CubeSat form {DRESS_NAMES[_d]}"]
NOTES = {"doubt": " (GCAT marks the form uncertain)", "xl": " (an XL craft: the extra volume is not drawn)"}


def render(doc: dict) -> list:
    groups: dict = {}
    seen: set = set()
    doubt: list = []
    xl: list = []
    for row in doc.get("satellites") or []:
        n = int(row["norad"])
        if n in seen:
            raise SystemExit(f"registry/cubesats.yaml: {n} ({row.get('name')}) is listed twice")
        seen.add(n)
        form = row.get("form")
        if form not in FORMS:
            raise SystemExit(f"registry/cubesats.yaml: {row.get('name')} has form {form!r}, not one of {list(FORMS)}")
        if not row.get("jcat") or not row.get("shape"):
            raise SystemExit(f"registry/cubesats.yaml: {row.get('name')} ({n}) has no GCAT citation (jcat and shape): a form is never guessed")
        if row.get("wings") and form not in WINGED:
            raise SystemExit(f"registry/cubesats.yaml: {row.get('name')} is a {form} with wings, which has no file")
        if row.get("ant") and form not in ANTENNAS:
            raise SystemExit(f"registry/cubesats.yaml: {row.get('name')} is a {form} with antennas, which has no file")
        if row.get("dress") and form not in DRESSED.get(row["dress"], ()):
            raise SystemExit(f"registry/cubesats.yaml: {row.get('name')} is a {form} with {row['dress']}, which has no file")
        groups.setdefault(form + ("-wings" if row.get("wings") else "") + ("-ant" if row.get("ant") else "") + ("-" + row["dress"] if row.get("dress") else ""), []).append(n)
        if row.get("doubt"):
            doubt.append(n)
        if row.get("xl"):
            xl.append(n)
    return [("Catalogue numbers by the CubeSat file that draws them, from McDowell's GCAT (registry/cubesats.yaml).", "CUBESAT_NORADS", {k: sorted(v) for k, v in sorted(groups.items())}),
            ("Of those, the numbers whose form or shape GCAT marks with its own `?` (the card says the form is uncertain).", "CUBESAT_DOUBT", sorted(doubt)),
            ("Of those, the 6U XL and 12U XL craft, drawn as the 6U or 12U body (the XL's extra volume depends on the dispenser and is not drawn).", "CUBESAT_XL", sorted(xl)),
            ("The forms beyond the 1U-12U set: [the far view's build, the card's name]; realmodels.js makes their entries (file cubesat-<form>.glb).", "CUBESAT_FORMS", EXTRA_FORMS),
            ("What a card adds for a number in CUBESAT_DOUBT or CUBESAT_XL.", "CUBESAT_NOTES", NOTES)]


HEADER = """// GENERATED from registry/cubesats.yaml by scripts/gen_cubesats_js.py. Do not edit.
//
// `python3 scripts/gen_cubesats_js.py --check` fails CI if this file and the YAML disagree, so an edit here is an edit that will be
// reverted. A catalogue number is here only when McDowell's GCAT names its form factor (the YAML cites each by JCAT number).
"""

MIRROR = Mirror(source="registry/cubesats.yaml", target="site/js/data/cubesats.js", header=HEADER, render=render, what="cubesats.js", indent=0)

if __name__ == "__main__":
    sys.exit(MIRROR.main())
