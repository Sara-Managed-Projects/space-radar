#!/usr/bin/env python3
"""Mirror registry/be-discs.yaml into site/js/data/bediscs.js, and refuse if it has drifted.

Same mechanism as the other mirrors (scripts/_genmirror.py). No arithmetic: each row is the paper's fit as the YAML gives it.
scene/stardisc.js fetches the module the first time a star with a measured width is chosen and draws the disc round it.

Run:  python3 scripts/gen_be_discs_js.py           # write it
      python3 scripts/gen_be_discs_js.py --check   # exit 1 if the checked-in file is stale
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _genmirror import Mirror  # noqa: E402


def render(doc: dict) -> list:
    out = {}
    for r in doc.get("discs") or []:
        if isinstance(r, dict) and r.get("hip") is not None:
            out[str(r["hip"])] = {k: r[k] for k in ("name", "disc_hwhm_stars", "major_pa_deg", "inclination_deg", "band", "source") if k in r}
    return [("The Be stars' discs by Hipparcos number: size over the star's radius, major-axis position angle, inclination, band, source.", "BE_DISCS", out)]


HEADER = """// GENERATED from registry/be-discs.yaml by scripts/gen_be_discs_js.py. Do not edit.
//
// `--check` fails CI if this file and the YAML disagree. Fetched by scene/stardisc.js the first time a star is chosen; not at boot.
"""

MIRROR = Mirror(source="registry/be-discs.yaml", target="site/js/data/bediscs.js", header=HEADER, render=render, what="bediscs.js")

if __name__ == "__main__":
    sys.exit(MIRROR.main())
