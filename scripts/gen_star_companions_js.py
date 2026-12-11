#!/usr/bin/env python3
"""Mirror registry/star-companions.yaml into site/js/data/starcompanions.js, and refuse if it has drifted.

Same mechanism as the other mirrors (scripts/_genmirror.py). No arithmetic here: each row is the paper's elements as its table
gives them; scene/companions.js solves the orbit at the clock's instant.

Run:  python3 scripts/gen_star_companions_js.py           # write it
      python3 scripts/gen_star_companions_js.py --check   # exit 1 if the checked-in file is stale
"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from _genmirror import Mirror, pick  # noqa: E402

FIELDS = ("id", "name", "host_hip", "spect", "radius_suns", "teff_k", "mass_suns", "host_mass_suns", "partner_mass_suns", "host_radius_suns", "host_teff_k", "pair_disc", "in_disc", "accretion_disc", "anchor", "orbit", "source")


def render(doc: dict) -> list:
    rows = [pick(r, FIELDS) for r in doc.get("companions") or [] if isinstance(r, dict)]
    return [("The companions that circle bright stars (white dwarfs, and the close pairs drawn as two discs): each one's relative orbit as its paper gives it.", "STAR_COMPANIONS", rows)]


HEADER = """// GENERATED from registry/star-companions.yaml by scripts/gen_star_companions_js.py. Do not edit.
//
// `python3 scripts/gen_star_companions_js.py --check` fails CI if this file and the YAML disagree. Fetched by scene/starnames.js
// with the named stars (never at boot); scene/companions.js turns each row into a star record at its place on its orbit.
"""

MIRROR = Mirror(source="registry/star-companions.yaml", target="site/js/data/starcompanions.js", header=HEADER,
                render=render, what="starcompanions.js")

if __name__ == "__main__":
    sys.exit(MIRROR.main())
