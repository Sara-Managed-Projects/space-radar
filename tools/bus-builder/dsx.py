"""DSX (S44344, 2019-036F), AFRL's Demonstration and Science Experiments satellite, built in models/highorbit-9 (2026-12-22) to its pictures.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S44344: 668 kg, 'Length' 0.6 m, 'Diameter' 2.6 m, 'Span' 80 m, bus 'ESPA', shape 'Annulus+antennae'. Wikipedia: an 80 m tip-to-tip dipole antenna and a shorter one across it.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): AFRL's artist's rendering 'Demonstration and Science Experiments (DSX).jpg' on Wikimedia Commons (public domain, credit Air Force Research Laboratory), used on Wikipedia 'Demonstration and Science Experiments' (read 2026-12-22). A small silver-and-gold body on an ESPA ring at the crossing of two thin white antenna booms, the long one far longer than the other; ONE wing of two pale panels off one side.
WHAT IS OURS (ESTIMATED): the ring's 1.6 m and the boxes, the short boom's 16 m tip to tip, the wing's two 1.4 x 1.0 m panels, the colours.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import mast  # noqa: E402


def one_wing(m, x0, s, npn, pl, pw, y=0.0, z=0.0, cells=(4, 6), cell_col=CELL, frame=SILVER_D, back=BLACK):
    """One wing of npn panels from x0 outward along s*X, cells facing +Y (the back box has no +Y face, so nothing is stacked)."""
    gap, th = 0.06, 0.03
    xs = x0
    for i in range(npn):
        xc = xs + s * pl / 2
        m.add("panel-back", "body", back, lib.box((xc, y, z), (pl, th, pw), faces="xXyzZ"))
        el, st = flush_field((xc, y + th / 2, z), (0, 0, 1), (1, 0, 0), pw, pl, cells[0], cells[1], margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", cell_col, el)
        m.add("cell-frame", "body", frame, st)
        if i < npn - 1:
            m.add("hinge", "body", GREY, lib.box((xs + s * (pl + gap / 2), y, z), (gap * 0.8, th * 1.6, pw * 0.9)))
        xs += s * (pl + gap)

FILE_ID = "dsx"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("ring", "body", "#B9BEC6", lib.frustum((0, 0, -0.3), (0, 0, 0.3), 0.8, 0.8, 24, caps=False))
    m.add("ring-in", "body", "#4A4F58", lib.frustum((0, 0, -0.28), (0, 0, 0.28), 0.72, 0.72, 24, caps=False))
    for z in (-0.3, 0.3):
        m.add("flange", "body", SILVER_D, lib.disc((0, 0, z), (0, 0, 1 if z > 0 else -1), 0.8, 24, r_in=0.72))
    for k in range(6):
        a = k * math.pi / 3 + math.pi / 6
        col = GOLD if k % 2 else "#E3E5E9"
        m.add("port-box", "foil" if col == GOLD else "body", col, lib.xf(lib.box((0, 0, 0), (0.4, 0.5, 0.5)), R=lib.rot((0, 0, 1), math.degrees(a)), t=(1.01 * math.cos(a), 1.01 * math.sin(a), 0)))
    m.add("hub", "body", SILVER_D, lib.frustum((0, 0, 0.3), (0, 0, 0.5), 0.35, 0.35, 16))
    if wings:
        mast(m, (-40.0, 0, 0.4), (40.0, 0, 0.4), r=0.025, col="#E3E5E9", label="dipole-x")
        mast(m, (0, 0, -8.0), (0, 0, 8.0), r=0.02, col="#E3E5E9", label="dipole-z")
        mast(m, (0, -0.8, -0.1), (0, -1.25, -0.1), r=0.03)
        one_wing(m, -0.05, 1, 2, 1.4, 1.0, y=-1.3, z=-0.1, cells=(4, 5), cell_col="#9DB2D6", frame="#C9CDD3")
    return palette(m, {**COMMON_FOLDS})
