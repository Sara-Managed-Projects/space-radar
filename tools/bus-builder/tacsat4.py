"""TacSat-4 (S37818, 2011-052A), the Naval Research Laboratory's UHF communications experiment in a highly elliptical orbit; built in models/usmil-1
(2026-12-22).

Metres, the app's axes: +Z the Earth deck (the antenna end), +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20), S37818: 460 kg, 'Length' 3.0 m, 'Diameter' 1.0 m, 'Span' 10 m,
shape 'Box + 2 Pan + Cone'; NRL: a 3.8 m deployable UHF reflector.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): NRL's final-assembly photograph and its overview drawing on Wikimedia Commons
(public domain): a box of bare aluminium panels edged in gold tape with dark instrument plates, a blue-celled band above it, the stowed antenna as a tall
bundle of silver ribs round a central tapering mast with a red cap; deployed (the drawing; its CAD colours not used), an umbrella reflector of 18 ribs round
that conical mast, with the bus behind it and two long wings.
WHAT IS OURS (ESTIMATED): the box's 1.1 x 1.1 x 1.0 m, the band, the mast's taper, the wings' 3.4 x 1.2 m, the reflector's depth, the mesh's gold.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum  # noqa: E402

FILE_ID = "tacsat-4"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("structure", "body", BLACK, lib.box((0, 0, 0), (1.0, 1.0, 0.9)))
    m.add("panels", "body", "#C3C9D0", lib.box((0, 0, 0), (1.1, 1.1, 1.0)))
    for (c, n, u) in (((0, 0.55, 0), (0, 1, 0), (1, 0, 0)), ((0, -0.55, 0), (0, -1, 0), (1, 0, 0)), ((0.55, 0, 0), (1, 0, 0), (0, 1, 0)), ((-0.55, 0, 0), (-1, 0, 0), (0, 1, 0))):
        pad(m, c, n, u, 1.06, 0.96, 0.006, GOLD, "tape-edge", role="foil")
        pad(m, tuple(V(c) + V(n) * 0.006), n, u, 0.96, 0.86, 0.006, "#B9BEC6", "panel-face", role="body")
    pad(m, (0.2, 0.562, -0.2), (0, 1, 0), (1, 0, 0), 0.25, 0.3, 0.015, "#2A2C31", "instrument-plate", role="body")
    drum(m, 8, 0.6, 0.35, z0=0.68, cells=(1, 1), top="#8F97A3", bottom="#8F97A3")
    # the UHF antenna: a conical mast and an 18-rib umbrella reflector opening to the Earth
    m.add("mast", "body", "#D9DCE0", lib.frustum((0, 0, 0.86), (0, 0, 2.6), 0.32, 0.1, 16))
    m.add("mast-cap", "body", "#B0303A", lib.frustum((0, 0, 2.6), (0, 0, 2.72), 0.1, 0.05, 12))
    mesh_reflector(m, "uhf-reflector", (0, 0, 1.0), (0, 0, 1), 3.8, kind="umbrella", ribs=18, mesh=GOLD_L, mesh_back=GOLD_D, frame="#C3C9D0", depth=0.5)
    m.add("aft-deck", "body", "#8F97A3", lib.disc((0, 0, -0.512), (0, 0, -1), 0.4, 16))
    if wings:
        wing_set(m, 1.1, 10.0, 2, 1.2, z=-0.1, yoke=0.6, kind="boom", cells=(4, 8), cell_col="#2B4FA0")
    return palette(m, {**COMMON_FOLDS})
