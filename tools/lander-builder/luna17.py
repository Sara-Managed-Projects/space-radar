"""lander-builder: the Ye-8 landing stage (KT) of Luna 17 and Luna 21, as each was left on the Moon (batch layers-9, 2026-12-22).

Luna 17 (November 1970) and Luna 21 (January 1973) each set a Lunokhod down on its landing stage, the KT; the rover drove off down
a ramp and the stage stayed where it landed. The rovers have files and sites of their own (registry/sites.yaml `lunokhod-1`,
`lunokhod-2`, where each STOPPED, kilometres away); this file is the stage left behind at the landing site (NSSDCA's rows
`moon-luna-17`, `moon-luna-21`).

The stage is the one the sample-return Lunas landed on. Wikipedia, 'Lunokhod programme' (read 2026-12-22): 'The Moon lander part
of the Luna spacecraft for Lunokhods was similar to the one for sample-return missions'; ru.wikipedia, 'Луна-17' (read the same
day): the KT is 'четыре топливных бака, соединённых между собой' (four interconnected propellant tanks), two of which served as
instrument compartments, and its jettisoned compartments were dropped in lunar orbit, before the descent. So the shape starts from
this project's own Luna 16 descent stage (site/models/luna-16.glb, built in release 1.4.0 from cited dimensions, read back by
tools/lander-builder/glb-to-json.mjs), as Luna 24 and Luna 23 do (luna24.py), and changes only what the KT did not share:

  * TAKEN OFF: Luna 16's drill arm (luna24.is_drill_arm), its TV camera on its post over the drill, and the two whip antennas of
    the sample-return stage: the rover stood over that deck, and the Lunokhod carried its own antennas.
  * ADDED: the rover's platform on the deck (a flat floor the width of its wheels, its edge frames, three cross-beams, four struts
    down to the tanks) and the ladder ramps, DOWN, a pair at each end. The Soviet Post's 1971 stamp of Luna 17 with Lunokhod 1
    ('Luna and Lunokhod.png', Commons, public domain) shows the rover's wheels on a flat floor over the four tanks and a ladder ramp
    folded up at each end. Wikipedia, 'Luna 17': 'The descent stage was equipped with two landing ramps for the rover'; Wikipedia,
    'Lunokhod 1': the lander 'had dual ramps from which the payload, Lunokhod 1, could descend' (both read 2026-12-22). Lunokhod 1 left by one pair ('At 06:28 UT the rover moved down the ramps', Wikipedia,
    'Lunokhod programme'). Whether the other pair went down too is not published, and LROC's pictures of the two sites (NASA/GSFC/
    Arizona State University, public domain) show the stage and the rover's tracks round it but do not resolve its ramps: both pairs
    are drawn down, which is OURS.

WHAT IS PUBLISHED AND WHAT IS OURS. The stage's own sizes are Luna 16's (registry/models.yaml `luna-16`). OURS, read off
the 1971 stamp against Luna 16's sizes and the rover's, to about twenty per cent: the platform (1.96 m by 1.64 m), the ramps (2.5 m long, 0.30 m wide, 1.34 m apart, the track of this project's own
lunokhod-1.glb, a rung every 25 cm), that the rover drove along the stage's long axis, and the angle the ramps lie at (down to the ground
from the deck, about 30 degrees). The two landings are drawn the same: nothing published tells the two stages apart.

    node tools/lander-builder/glb-to-json.mjs site/models/luna-16.glb luna16.json   (from a directory with @gltf-transform)
    python3 tools/lander-builder/luna17.py luna16.json <out.json>                     (tools/lander-builder/build.sh luna-17 does both)
"""
import json
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "vostok-builder"))
from vlib import *  # noqa: F401,F403,E402
from luna24 import components, is_drill_arm, unfight, GREY, GREY_D, SILVER, SILVER_D  # noqa: E402

DECK = 1.235      # the top of the stage's deck frame, read off luna-16.glb (its tanks' tops at 1.17 to 1.22 m)
RAIL_Y = 1.30     # the rails' running face
TRACK = 1.34      # wheel line to wheel line (lunokhod-1.glb)
RAIL_W = 0.30
RAIL_END = 0.98   # the rails reach x = +-0.98, past the tanks (x +-0.90)
RAMP_L = 2.50


def not_kt(lo, hi):
    """What the KT did not carry, read off luna-16.glb: the drill arm, the TV camera on its post (x > 0.38, standing 0.3 m or more
    above the deck), and the two whip antennas (their masts reach above 2 m)."""
    if is_drill_arm(lo, hi):
        return True
    if lo[1] >= 1.12 and lo[0] > 0.38 and hi[1] > 1.45 and hi[1] < 2.0:
        return True
    return lo[1] >= 1.14 and hi[1] > 2.0


def stage_left(st, src):
    d = json.load(open(src))
    dropped = 0
    groups = []
    for g in d["groups"]:
        P = np.array(g["positions"], float).reshape(-1, 3)
        F = np.array(g["indices"], np.int64).reshape(-1, 3)
        roots = components(P, F)
        keep = np.ones(len(F), bool)
        for r in np.unique(roots):
            m = roots == r
            Q = P[F[m].reshape(-1)]
            lo, hi = Q.min(0), Q.max(0)
            # the antennas' masts are one piece from the deck up, and their segments are pieces of their own above 2 m
            if not_kt(lo, hi) or (lo[1] >= 2.0):
                keep[m] = False
                dropped += int(m.sum())
        groups.append([g["role"], g["colour"], P, F[keep]])
    for role, col, P, F in groups:
        if len(F):
            st.add("descent-stage", role, col, (P, F))
    return dropped


def cradle(st):
    """The rover's platform on the deck: a flat floor the width of the rover's wheels, its edge frame, the cross-beams under it
    and the struts down to the tank tops (the 1971 stamp of Luna 17 shows the rover's wheels on a flat floor over the tanks)."""
    st.add("platform", "body", GREY, box((0, RAIL_Y - 0.02, 0), (2 * RAIL_END, 0.04, TRACK + RAIL_W)))
    edge = []
    for s in (-1, 1):   # the edge frame along each long side, standing 2 cm in from the floor's edge and 6 cm above it
        edge.append(box((0, RAIL_Y + 0.03, s * ((TRACK + RAIL_W) / 2 - 0.035)), (2 * RAIL_END - 0.04, 0.06, 0.03)))
    st.add("platform-edge", "body", SILVER, merge(edge))
    beams = [box((x, RAIL_Y - 0.09, 0), (0.08, 0.10, TRACK + RAIL_W - 0.04)) for x in (-0.80, 0.0, 0.80)]
    st.add("platform-beams", "body", GREY_D, merge(beams))
    struts = [rod(V(x, RAIL_Y - 0.14, s * 0.55), V(x * 0.7, DECK - 0.10, s * 0.30), 0.022, 6) for x in (-0.80, 0.80) for s in (-1, 1)]
    st.add("platform-struts", "body", SILVER_D, merge(struts))


def ramps(st):
    """A pair of ladder ramps at each end of the platform (the stamp shows them folded up at both ends before landing), hinged at
    the floor's edge and lying down to the ground: two side rails and rungs each, one ramp under each wheel line."""
    top = RAIL_Y - 0.02
    ang = math.asin((top - 0.03) / RAMP_L)
    rails, rungs, hinges = [], [], []
    for e in (-1, 1):
        ux = np.array([e * math.cos(ang), -math.sin(ang), 0.0])
        up = np.array([math.sin(ang) * e, math.cos(ang), 0.0])
        for s in (-1, 1):
            z = s * TRACK / 2
            h = V(e * (RAIL_END + 0.03), top, z)
            for k in (-1, 1):
                a = h + V(0, 0, k * (RAIL_W / 2 - 0.02))
                rails.append(rod(a, a + ux * RAMP_L, 0.022, 6))
            for f in np.arange(0.08, 0.99, 0.10):
                p = h + ux * RAMP_L * f + up * 0.006
                rungs.append(rod(p + V(0, 0, -RAIL_W / 2 + 0.02), p + V(0, 0, RAIL_W / 2 - 0.02), 0.012, 5))
            hinges.append(rod(h + V(0, -0.03, -RAIL_W / 2 - 0.02), h + V(0, -0.03, RAIL_W / 2 + 0.02), 0.025, 8))
    st.add("ramp-rails", "body", SILVER, merge(rails))
    st.add("ramp-rungs", "body", GREY, merge(rungs))
    st.add("ramp-hinges", "body", GREY_D, merge(hinges))


def build(src):
    st = Stage("luna-17")
    n = stage_left(st, src)
    print("  luna-16.glb: %d triangles of the drill arm, the camera and the whips taken off" % n, flush=True)
    cradle(st)
    ramps(st)
    parts = [[p[1], p[2], np.asarray(p[3][0], float), np.asarray(p[3][1], np.int64)] for p in st.m.parts]
    for _ in range(4):
        if not unfight(parts):
            break
    st.m.parts = [(p[0], q[0], q[1], (q[2], q[3])) for p, q in zip(st.m.parts, parts)]
    veh = Vehicle("luna-17")
    veh.add("luna-17", st, (0.0, 0.6, 0.0))
    return veh


if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] in ("-h", "--help"):
        print("usage: python3 tools/lander-builder/luna17.py <luna16.json> <out.json>")
        sys.exit(0 if len(sys.argv) == 2 and sys.argv[1] in ("-h", "--help") else 2)
    os.makedirs(os.path.dirname(sys.argv[2]) or ".", exist_ok=True)
    build(sys.argv[1]).export(sys.argv[2], limit=14)
