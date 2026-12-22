"""Morelos 3 (MEXSAT-2, Boeing 702HP Geomobile, 2015): Mexico's L-band mobile satellite with its 22 m reflector, routed by catalogue number from
site/js/data/familyroutes.js, drawn in models/highorbit-7 (2026-12-22) TO THE MAKER'S PUBLISHED RENDER.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face).

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): S40946 'BSS-702HP', 5 400 kg, 'Span' 41 m, shape 'Box + 2pan+dish'.
Boeing (MEXSAT background sheet; the 2014 release): a 22 m L-band reflector for handheld terminals and a 2 m Ku-band antenna.
THE PICTURE, LOOKED AT ONLY (nothing of it is in the file): Boeing's MEXSAT render (in SatNews, 18 December 2015, credited to Boeing). It shows: the 22 m GOLD MESH
reflector of an UMBRELLA of long curved RIBS, held FAR OUT TO ONE SIDE on a long boom; a small white box with the Ku dish; two long wings of PALE panels, the
panel next to the body white.
WHAT IS OURS (ESTIMATED): the box's 2.8 x 3.0 x 3.4 m, the boom's 9 m, 16 ribs, the 2.4 m panel width, the white root panels.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "morelos-3"
SX, SY, SZ = 2.8, 3.0, 3.4
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": "#E4E6EA", "tape": "#B4BAC3", "deck": "#D3D7DC", "aft": "#D3D7DC",
     "rad_tiles": (4, 5), "rad": "#EEF0F3", "rad_seam": "#B9C0C9", "crinkle": 0.02}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    # the umbrella: far out past the east wall at the deck's height, its mesh to the Earth
    c = V(0.0, SY / 2 + 13.0, zf + 2.5)
    n = unit(V(0.0, -0.45, 0.9))
    hub = mesh_reflector(m, "l-band-reflector", c, n, 22.0, up=(1, 0, 0), kind="umbrella", ribs=16, mesh="#E2B44A", mesh_back="#B98C2E", frame="#5A5F68")
    boom(m, [(0.0, SY / 2 - 0.2, zf - 0.4), (0.0, SY / 2 + 4.5, zf - 1.2), hub], r=0.08)
    horn_array(m, "l-band-feed", (0.0, 0.7, zf), unit((0, 0.6, 0.8)), (1, 0, 0), 3, 4, 0.3, 0.12, 0.3, plate_col=SILVER_D, horn_col=WHITE)
    # the 2 m Ku dish off the west wall
    odish(m, "ku-dish", (0.2, -SY / 2 - 1.1, zf - 0.6), unit((0, -0.4, 0.92)), 1.0, 1.0, arm_from=(0.2, -SY / 2 - 0.05, zf - 1.0), front=WHITE, back="#C9CDD3", depth=0.22)
    omni(m, (-0.9, -1.1, zf), (0, 0, 1), 0.5)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.7})
    if wings:
        pl = wing_set(m, SX, 41.0, 5, 2.4, kind="v", yoke=1.3, cells=(5, 6), cell_col="#8396B8", frame="#C3CAD4", stripes=("#9E4A3E", 2))
    return palette(m, {**COMMON_FOLDS})
