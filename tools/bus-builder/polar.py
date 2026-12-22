"""NASA POLAR (NORAD 23802, a magnetospheric observatory in a polar orbit of 9 by 1.8 Earth radii), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (made 'form', generic): routed by catalogue number from
site/js/data/familyroutes.js.

Metres, the app's axes: +Z the spin axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 2.1 m, 'Diameter' 2.4 m, 'Span' 130 m (the wire antennas),
1 274 kg, bus 'Wind', shape 'Cyl + Ant'.
Drawn: a 24-sided drum 2.4 m across and 1.8 m tall covered in cells, a despun platform on top, two axial booms. The four 65 m wire
antennas are a few millimetres thick and are NOT drawn: the file's span is the booms', not GCAT's 130 m.
WHAT IS A FORM, NOT A PICTURE: the drum of cells, the despun platform with its instrument boxes, and the two axial booms that GCAT's
'Cyl + Ant' and its span imply. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the drum's height, the platform, the booms' 6 m, the cell layout.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "nasa-polar"


def build(wings=True):
    m = sci_model(FILE_ID)
    drum(m, 24, 1.2, 1.8, 0.0, cells=(4, 3), top=SILVER_FOIL, bottom=GOLD)
    m.add("despun-base", "body", GREY, lib.frustum((0, 0, 0.9), (0, 0, 1.25), 0.45, 0.45, 16, caps=False))
    m.add("despun-top", "foil", GOLD, lib.disc((0, 0, 1.25), (0, 0, 1), 0.45, 16))
    for k, (x, y) in enumerate(((0.3, 0.0), (-0.15, 0.26), (-0.15, -0.26))):
        m.add("instrument", "foil", SILVER_FOIL, lib.box((x, y, 1.25 + 0.15), (0.22, 0.2, 0.3), crinkle=0.01, seed=k))
    tipped_mast(m, (0, 0, 1.25), (0, 0, 7.0), 0.035, 0.07, label="axial-boom")
    tipped_mast(m, (0, 0, -0.9), (0, 0, -6.5), 0.035, 0.07, label="axial-boom")
    for k in range(4):
        a = k * 3.14159 / 2
        m.add("wire-boom-unit", "body", BLACK, lib.box((1.25 * cos(a), 1.25 * sin(a), 0), (0.12, 0.12, 0.2)))
    return finish(m)
