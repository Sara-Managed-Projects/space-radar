"""JAXA/ISAS Arase (ERG) (NORAD 41896, the Exploration of energization and Radiation in Geospace satellite), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (made 'form', generic): routed by catalogue number from
site/js/data/familyroutes.js.

Metres, the app's axes: +Z the spin axis, the four panels in the XY plane.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.7 m, 'Diameter' 1.5 m, 'Span' 30 m, 350 kg, bus 'SPRINT-B',
shape 'Box+4 pan+6 ant'.
Drawn: a box 1.5 x 1.5 x 1.7 m, four panels in a cross off its top edges, four wire antennas 15 m each in the plane of the panels
(30 m tip to tip, GCAT's span) and two masts with magnetometers.
WHAT IS A FORM, NOT A PICTURE: what GCAT's 'Box+4 pan+6 ant' says: a box, four panels, four wire and two mast antennas. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the panels' 1.5 x 1.2 m, the masts' 5 m, the colours.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "arase"


def build(wings=True):
    m = sci_model(FILE_ID)
    m.add("body", "foil", GOLD, lib.box((0, 0, 0), (1.5, 1.5, 1.7), crinkle=0.03, seed=3, div=0.3))
    for k in range(4):
        a = k * 3.14159 / 2
        ux, uy = cos(a), sin(a)
        cx, cy = ux * (0.75 + 0.05 + 0.75), uy * (0.75 + 0.05 + 0.75)
        u = (ux, uy, 0)
        v = (-uy, ux, 0)
        m.add("panel-back", "body", BLACK, lib.box((cx, cy, 0.82), (1.5 if k % 2 == 0 else 1.2, 1.2 if k % 2 == 0 else 1.5, 0.03), faces="xXyYz"))
        el, st = flush_field((cx, cy, 0.835), u, v, 1.5, 1.2, 4, 3, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
        m.add("wire-antenna", "body", WHITE, lib.rod((ux * 0.76, uy * 0.76, -0.4), (ux * 15.0, uy * 15.0, -0.4), 0.008, 4))
    tipped_mast(m, (0.76, 0.3, -0.6), (5.5, 0.3, -0.6), 0.025, 0.06, label="magnetometer-mast")
    tipped_mast(m, (-0.76, -0.3, -0.6), (-5.5, -0.3, -0.6), 0.025, 0.06, label="magnetometer-mast")
    tipped_mast(m, (0, 0, -0.85), (0, 0, -3.5), 0.02, 0.04, label="axial-antenna")
    tipped_mast(m, (0, 0, 0.85), (0, 0, 3.5), 0.02, 0.04, label="axial-antenna")
    return finish(m)
