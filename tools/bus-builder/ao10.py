"""AMSAT Phase 3B (AMSAT-OSCAR 10) (NORAD 14129, the amateur-radio satellite of 1983 in a Molniya-like orbit), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (made 'form', generic): routed by catalogue number from
site/js/data/familyroutes.js.

Metres, the app's axes: +Z the spin axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.3 m, 'Diameter' 0.4 m, 'Span' 1.3 m, 155 kg, bus 'AMSAT Phase 3',
shape 'Star'.
Drawn: a three-armed star 1.3 m across and 0.4 m thick, cells on the arms' upper faces, a short whip at each arm's tip and a
motor nozzle below the hub.
WHAT IS A FORM, NOT A PICTURE: GCAT's 'Star' of three arms round a hub, at its sizes. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the arms' width, the whips, the nozzle.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "ao10"


def build(wings=True):
    m = sci_model(FILE_ID)
    drum(m, 6, 0.24, 0.4, 0.0, cells=(1, 1), cell=SILVER_FOIL, frame=SILVER_D, top=SILVER_FOIL, bottom=SILVER_FOIL, label="hub", role="foil")
    for k in range(3):
        a = 3.14159 / 6 + k * 2 * 3.14159 / 3
        ux, uy = cos(a), sin(a)
        L, w = 0.45, 0.3
        c = (ux * (0.2 + L / 2), uy * (0.2 + L / 2), 0)
        m.add("arm", "foil", SILVER_FOIL, lib.box(c, (L, w, 0.38), R=rot_z(a), faces="xXyYz"))
        el, st = flush_field((c[0], c[1], 0.19), (ux, uy, 0), (-uy, ux, 0), L - 0.02, w - 0.02, 3, 2, margin=0.02, gap=0.015)
        m.add("cells", "solar-panel", CELL, el)
        m.add("cell-frame", "body", SILVER_D, st)
        m.add("whip", "body", WHITE, lib.rod((ux * 0.64, uy * 0.64, 0.0), (ux * 0.64, uy * 0.64, -0.6), 0.008, 4))
    m.add("nozzle", "body", BROWN, lib.frustum((0, 0, -0.2), (0, 0, -0.45), 0.06, 0.16, 14, caps=False))
    return finish(m)
