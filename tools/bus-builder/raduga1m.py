"""Raduga-1M 3 (S39375, 2013-062A), Russia's military relay satellite on ISS Reshetnev's platform, built in models/highorbit-9 (2026-12-22) to its pictures.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S39375: bus 'KAUR-4', 2 500 kg, 'Length' 5.0 m, 'Diameter' 2.0 m, 'Span' 20 m, shape 'Step Cyl + 2 Pan'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): Vitaly V. Kuzmin's photograph of the Raduga-1M spacecraft at Park Patriot, 'Raduga-1M spacecraft - ParkPatriot2015part13-488.jpg' on Wikimedia Commons (CC BY-SA 4.0), read 2026-12-22; the craft shown is a full-size example with its wings folded. A tall box whose north and south faces carry the folded wings (each a stack of large dark-blue panels framed in gold), a bright silver radiator column with a white centre strip on the faces between; a wider gold-foil deck at the top with a module of antennas, a silver dish and a horn above it; an olive-grey cylinder (the 'step') below. Deployed, the folded panels open into two wings.
WHAT IS OURS (ESTIMATED): the box's 2.0 x 1.6 x 3.0 m, the cylinder's 1.0 m, the deck's overhang, the dish's 0.9 m, three panels of 2.6 x 2.4 m a wing, the yoke.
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

FILE_ID = "raduga-1m"


def build(wings=True):
    m = Model(FILE_ID)
    SX, SY, SZ = 2.0, 1.6, 3.0
    body(m, {"id": FILE_ID, "box": (SX, SY, SZ), "wall": SILVER_FOIL, "tape": SILVER_D, "deck": GOLD, "aft": "#6E7262", "rad_tiles": (3, 6)})
    for s in (-1, 1):
        m.add("radiator-strip", "body", WHITE, lib.box((0, s * (SY / 2 + 0.005), -0.2), (0.35, 0.01, 2.2), faces="yY"))
    m.add("top-deck", "foil", GOLD, lib.box((0, 0, SZ / 2 + 0.06), (2.5, 2.1, 0.1)))
    m.add("antenna-module", "body", "#6C737E", lib.box((0.1, 0.0, SZ / 2 + 0.5), (1.3, 1.1, 0.8)))
    m.add("antenna-module-top", "foil", SILVER_FOIL, lib.box((0.1, 0.0, SZ / 2 + 0.95), (1.5, 1.3, 0.1)))
    odish(m, "dish", (0.0, 0.85, SZ / 2 + 0.75), (0, 0.9, 0.4), 0.45, 0.45, arm_from=(0, 0.5, SZ / 2 + 0.6), ribs=6)
    m.add("horn", "body", "#4A4F58", lib.frustum((-0.3, -0.2, SZ / 2 + 1.0), (-0.3, -0.2, SZ / 2 + 1.45), 0.08, 0.22, 16, caps=False))
    m.add("step", "body", "#6E7262", lib.frustum((0, 0, -SZ / 2 - 0.6), (0, 0, -SZ / 2), 1.0, 1.0, 28))
    for k in range(12):
        a = 2 * math.pi * k / 12
        m.add("step-rib", "body", "#585C4E", lib.box((1.025 * math.cos(a), 1.025 * math.sin(a), -SZ / 2 - 0.3), (0.03, 0.03, 0.6), R=lib.rot((0, 0, 1), math.degrees(a))))
    if wings:
        wing_set(m, SX, 20.0, 3, 2.4, z=0.0, kind="a", yoke=0.9, cells=(6, 6), frame="#B8963E")
    return palette(m, {**COMMON_FOLDS})
