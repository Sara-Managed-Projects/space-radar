"""lander-builder: luna-16.glb without coplanar faces (batch layers-7, 2026-12-22).

site/models/luna-16.glb was built in code in release 1.4.0 (stage r14-m8's scripts, kept with that stage's notes and not in this
repository). Its shape is not rebuilt here: the shipped file is read back (tools/lander-builder/glb-to-json.mjs) and the faces of one
colour that lie on a face of another colour (about 20 cm2 in all: a dark plate on a grey one, a grey patch on a cream tank, a white
part on the foil) are moved 5 mm out along their own normals by tools/lander-builder/luna24.py's unfight(), the same fix Luna 24 and
Luna 23 got from this file in batch layers-4. Nothing else changes: every other vertex, every colour and the triangle count stay.
The file is then written by tools/vostok-builder/write-glb-parts.mjs as one named part, `luna-16`, like luna-24.glb.

Run on its own output it finds nothing to move, so a second run leaves the shape as it is.

    node tools/lander-builder/glb-to-json.mjs site/models/luna-16.glb luna16.json   (from a directory with @gltf-transform)
    python3 tools/lander-builder/luna16.py luna16.json <out.json>                     (tools/lander-builder/build.sh luna-16 does both)
"""
import json
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import Stage, Vehicle  # noqa: E402
from luna24 import unfight  # noqa: E402


def build(src):
    d = json.load(open(src))
    groups = [[g["role"], g["colour"], np.array(g["positions"], float).reshape(-1, 3), np.array(g["indices"], np.int64).reshape(-1, 3)]
              for g in d["groups"]]
    moved = 0
    for _ in range(4):   # a face moved out may land on another plane: look again, at most four times
        n = unfight(groups)
        moved += n
        if not n:
            break
    print("  luna-16.glb: %d faces moved 5 mm off another colour's plane" % moved, flush=True)
    st = Stage("luna-16")
    for role, col, P, F in groups:
        st.add("luna-16", role, col, (P, F))
    veh = Vehicle("luna-16")
    veh.add("luna-16", st, (0.0, 0.6, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/lander-builder/luna16.py <luna16.json> <out.json>")
        sys.exit(0 if len(sys.argv) == 2 and sys.argv[1] in ("-h", "--help") else 2)
    os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
    build(sys.argv[1]).export(sys.argv[2], limit=14)
