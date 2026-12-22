"""The 500 kg class of Russian military small satellites in low orbit (EMKA, OO-MKA, Karat-200 and the unnamed Kosmos-2601 to -2614), drawn in models/rumil-1 (2026-12-22) as one ILLUSTRATIVE FORM: no picture on a source this project may use was found, so the card says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis, +Y the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT (CC BY 4.0, satcat.tsv of 2026-12-20): EMKA, OO-MKA, Karat-200 and Kosmos-2601 to -2608 500-520 kg, 'Length' 3.0 m, 'Diameter' 1.3 m, shape 'Cyl + 2 Pan?' (makers VNIIEM, NPO Lavochkin or unknown); Kosmos-2609 to -2614 500 kg, shape 'Cyl + 2 Pan' (GCAT's 6.3 x 2.7 m sizes for them conflict with the mass; the form keeps the class's 3.0 x 1.3 m).
WHAT IS A FORM, NOT A PICTURE: a 12-sided cylinder 1.3 m across and 3.0 m long in dark blanket with two silver bands, two wings of two panels, a small dish and a whip on the Earth end.
WHAT IS OURS (ESTIMATED): every size beyond length and diameter: the 2.6 x 1.0 m panels, the bands, the dish, the whip.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "ru-msat-500"


def build(wings=True):
    m = Model(FILE_ID)
    m.add("hull", "foil", "#2E3138", lib.frustum((0, 0, -1.5), (0, 0, 1.5), 0.65, 0.65, 12, caps=False))
    for z in (-1.1, 0.9):
        m.add("band", "foil", "#C3C9D0", lib.frustum((0, 0, z), (0, 0, z + 0.25), 0.67, 0.67, 12, caps=False))
    m.add("earth-deck", "body", "#8F97A3", lib.disc((0, 0, 1.5), (0, 0, 1), 0.65, 12))
    m.add("aft-deck", "body", "#5A606A", lib.disc((0, 0, -1.5), (0, 0, -1), 0.65, 12))
    m.add("nozzle", "body", GREY, lib.frustum((0, 0, -1.72), (0, 0, -1.5), 0.12, 0.06, 10, caps=False))
    odish(m, "dish", (0.3, 0.2, 1.85), (0, 0, 1), 0.25, 0.25, arm_from=(0.3, 0.2, 1.5), ribs=6, depth=0.08)
    whip(m, (-0.35, -0.3, 1.5), (-0.35, -0.3, 2.2), r=0.01)
    if wings:
        wing_set(m, 1.3, 6.8, 2, 1.0, z=0.0, yoke=0.6, kind="boom", cells=(4, 6))
    return palette(m, {**COMMON_FOLDS})
