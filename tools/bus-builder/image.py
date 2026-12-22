"""NASA IMAGE (NORAD 26113, the Imager for Magnetopause-to-Aurora Global Exploration), drawn in models/highorbit (2026-12-22) as an ILLUSTRATIVE FORM (made 'form', generic): routed by catalogue number from
site/js/data/familyroutes.js.

Metres, the app's axes: +Z the spin axis.

WHAT IS PUBLISHED, AND USED AS THE SIZE: McDowell's GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): 'Length' 1.5 m, 'Diameter' 2.3 m, 'Span' 500 m (the wire antennas),
494 kg, bus 'LM100', shape 'Oct Cyl + 4 Ant'.
Drawn: an eight-sided drum 2.3 m across and 1.5 m tall covered in cells, imagers on the top deck, two axial masts. The four
250 m wire antennas are NOT drawn.
WHAT IS A FORM, NOT A PICTURE: the octagonal drum of cells GCAT names, the imagers on its top deck, the two axial antennas. The card names it as the
kind of thing, not this exact one.
WHAT IS OURS (ESTIMATED): the imagers' sizes and places, the masts' 5 m.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from scifam import *  # noqa: F401,F403,E402

FILE_ID = "nasa-image"


def build(wings=True):
    m = sci_model(FILE_ID)
    drum(m, 8, 1.15, 1.5, 0.0, cells=(3, 3), top=SILVER_FOIL, bottom=SILVER_FOIL)
    for k, (x, y, w, d, h) in enumerate(((0.45, 0.2, 0.4, 0.35, 0.45), (-0.4, 0.35, 0.3, 0.3, 0.35), (-0.2, -0.45, 0.45, 0.3, 0.3))):
        m.add("imager", "foil", BLANKET_BLACK, lib.box((x, y, 0.75 + h / 2), (w, d, h), crinkle=0.01, seed=k))
        m.add("imager-aperture", "body", GREY, lib.frustum((x, y, 0.75 + h), (x, y, 0.75 + h + 0.08), 0.09, 0.11, 10, caps=False))
    tipped_mast(m, (0, 0, 0.75), (0, 0, 5.5), 0.03, 0.05, label="axial-antenna")
    tipped_mast(m, (0, 0, -0.75), (0, 0, -5.5), 0.03, 0.05, label="axial-antenna")
    return finish(m)
