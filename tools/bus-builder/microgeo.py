"""Astranis MicroGEO: the small geostationary satellites Astranis builds (Arcturus, and the four of December 2024: UtilitySat-1, NuView Alpha and Beta, Agila),
routed by catalogue number from site/js/data/familyroutes.js, drawn in models/highorbit (2026-12-22) TO THE MAKER'S PUBLISHED RENDER.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.5 m, 'Diameter' 1.5 m, 'Span' 10 m, 400 kg, bus 'MicroGEO'.
Wikipedia (Astranis): Arcturus a 350 kg satellite launched in April 2023; four Block 2 MicroGEOs launched on 29 December 2024. A SMALL satellite: the box is about
a metre and a half, not a GEO comsat's three.
THE PICTURES, LOOKED AT ONLY (nothing of them is in the file): Astranis's spacecraft renders (astranis.com/spacecraft, 'Satellite Render 1' and the Prime and UtilitySat
renders). They show: a small dark box almost hidden behind TWO GREY OFFSET REFLECTORS, the larger a ROUNDED RECTANGLE, the smaller below it, held on a
triangular truss; two LONG wings of five panels on lattice yokes, dark blue cells with small dark squares.
WHAT IS OURS (ESTIMATED): the box's 1.0 x 1.2 x 1.4 m inside GCAT's 1.5 m, the reflectors' 1.5 x 1.2 m and 0.9 x 0.75 m, the 0.95 m panel width, the truss.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "astranis-microgeo"
SX, SY, SZ = 1.0, 1.2, 1.4
REFL = "#A9ADB3"
P = {
    "id": FILE_ID, "box": (SX, SY, SZ), "wall": BLANKET_BLACK, "tape": "#4A4E57", "deck": "#3A3E46", "aft": "#3A3E46",
    "rad_tiles": (2, 3), "rad": "#C7CCD3", "rad_seam": "#80868F", "crinkle": 0.025,
}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf, za = SZ / 2, -SZ / 2
    # the triangular truss on the east wall that holds both reflectors
    y0 = SY / 2 + 0.002
    tr = [lib.rod((-0.35, y0, -0.5), (0.0, y0 + 0.55, 0.15), 0.025, 6), lib.rod((0.35, y0, -0.5), (0.0, y0 + 0.55, 0.15), 0.025, 6),
          lib.rod((0.0, y0, 0.5), (0.0, y0 + 0.55, 0.15), 0.025, 6), lib.rod((-0.35, y0, -0.5), (0.35, y0, -0.5), 0.02, 6)]
    m.add("reflector-truss", "body", SILVER_D, lib.merge(tr))
    # the larger reflector: a grey rounded rectangle facing Earth and out
    odish(m, "reflector", (0.0, y0 + 0.75, 0.75), unit((0, 0.35, 0.94)), 0.75, 0.6, arm_from=(0.0, y0 + 0.55, 0.15), front=REFL, back="#C4C8CE",
          depth=0.14, up=(1, 0, 0), ribs=8, arm_col=SILVER_D)
    # the smaller reflector below it
    odish(m, "reflector-small", (0.0, y0 + 0.6, -0.45), unit((0, 0.55, 0.83)), 0.45, 0.38, arm_from=(0.0, y0 + 0.002, -0.3), front=REFL, back="#C4C8CE",
          depth=0.09, up=(1, 0, 0), ribs=6, arm_col=SILVER_D)
    # the feeds on the deck's east edge and an omni
    horn_array(m, "feed", (0.0, SY / 2 - 0.2, zf), unit((0, 0.4, 0.92)), (1, 0, 0), 2, 2, 0.16, 0.06, 0.16, plate_col=SILVER_D, horn_col=WHITE)
    omni(m, (-0.3, -0.35, zf), (0, 0, 1), 0.35)
    m.add("earth-sensor", "body", BLACK, lib.box((0.3, -0.35, zf + 0.06), (0.14, 0.14, 0.12), faces="xXyYZ"))
    m.add("thruster-cone", "body", SILVER_D, lib.frustum((0, 0, za - 0.002), (0, 0, za - 0.2), 0.3, 0.36, 20, caps=False))
    m.add("thruster-ring", "body", GREY, lib.torus((0, 0, za - 0.21), (0, 0, 1), 0.36, 0.025, 28, 6))
    m.add("thruster", "body", BROWN, lib.frustum((0, 0, za - 0.05), (0, 0, za - 0.25), 0.03, 0.07, 10, caps=False))
    if wings:
        wing_set(m, SX, 10.0, 5, 0.95, kind="truss", yoke=0.55, sada=0.2, cells=(3, 3), cell_col="#2C3B66", frame="#4E5A74")
    return palette(m, {**COMMON_FOLDS})
