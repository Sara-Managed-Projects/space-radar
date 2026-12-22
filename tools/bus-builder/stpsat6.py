"""STPSat-6 (S49817, 2021-118A), the Space Test Program satellite that carries NASA's laser relay demonstration (LCRD), built in models/highorbit-9 (2026-12-22) to its pictures.

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: The data sheet: height 16 ft 2.3 in (4.94 m), 2 572 kg, 'three primary modules, a single wing solar array, and a deployable boom for an element of the SENSER payload'. GCAT S49817: bus 'A-500'.
WHAT IS READ OFF PICTURES (LOOKED AT ONLY, nothing of them is in the file): Northrop Grumman's data sheet 'DS-69 STPSat-6' (cdn.northropgrumman.com, read 2026-12-22), its two renderings of the spacecraft. A stack of three boxy modules in grey crinkled blanket: a bus box, a wide flat payload deck carrying the LCRD's two white optical heads and gold boxes, a top module with a sensor box; ONE long wing of six panels down one side; a long square lattice boom angled down from the deck with a small round sensor at its end.
WHAT IS OURS (ESTIMATED): every module's size inside the 4.94 m height, the panels' 1.6 x 1.0 m, the boom's 8 m and its angle, the optical heads.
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

FILE_ID = "stpsat-6"
GREYB = "#8F969E"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (1.4, 1.4, 1.6), "wall": GREYB, "tape": SILVER_D, "deck": GREYB, "aft": GREYB, "rad_tiles": (2, 4), "crinkle": 0.03})
    m.add("deck-plate", "body", "#9EA5AE", lib.box((0.3, 0, 1.05), (2.9, 1.8, 0.5), crinkle=0.02, seed=3))
    m.add("top-module", "body", GREYB, lib.box((-0.2, 0.2, 1.95), (1.1, 1.1, 1.3), crinkle=0.02, seed=5))
    m.add("sensor-box", "body", "#6C737E", lib.box((-0.2, 0.2, 2.75), (1.0, 0.4, 0.3)))
    for k, (x, y) in enumerate(((0.9, -0.35), (1.35, 0.35))):
        m.add("lcrd-gimbal", "body", GOLD, lib.box((x, y, 1.4), (0.35, 0.35, 0.2)))
        m.add("lcrd-head", "body", WHITE, lib.frustum((x, y, 1.5), (x, y, 1.84), 0.12, 0.12, 14))
        m.add("lcrd-window", "body", BLACK, lib.disc((x, y, 1.85), (0, 0, 1), 0.1, 14))
    m.add("box-gold", "foil", GOLD, lib.box((0.3, -0.5, 1.4), (0.5, 0.4, 0.2)))
    odish(m, "ka-dish", (-0.6, -0.65, -0.9), (0, -0.3, -0.95), 0.3, 0.3, arm_from=(-0.6, -0.5, -0.8), ribs=4)
    aft(m, {"box": (1.4, 1.4, 1.6), "ring": 0.5})
    if wings:
        m.add("sada", "body", GREY, lib.frustum((-0.76, 0, -0.3), (-1.0, 0, -0.3), 0.12, 0.12, 12))
        one_wing(m, -1.0, -1, 6, 1.0, 1.6, y=0.0, z=-0.3, cells=(5, 4))
        truss(m, (1.7, 0.6, 0.85), (6.0, 2.5, -5.5), w=0.22, bay=0.4, col="#B9BEC6", label="senser-boom")
        m.add("senser-head", "body", WHITE, lib.frustum((6.0, 2.5, -5.5), (6.15, 2.6, -5.7), 0.22, 0.22, 14))
    return palette(m, {**COMMON_FOLDS})
