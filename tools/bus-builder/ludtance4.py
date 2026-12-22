"""Ludi Tance-4 01A (S57624, 2023-120A), China's geosynchronous synthetic-aperture radar satellite, drawn in models/highorbit-9 (2026-12-22) as an ILLUSTRATIVE FORM: no picture on a source this project may use was matched, so the card
says the shape is illustrative (made 'form').

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west.

WHAT IS PUBLISHED, AND USED AS THE SIZE: GCAT S57624: bus 'DFH-3B' (CAST), 3 060 kg, 'Length' 3.0 m, 'Diameter' 1.7 m, 'Span' 18 m, shape 'Box + 2 Pan'. The mission is a radar, so it carries a large antenna GCAT's shape line does not name.
WHAT IS A FORM, NOT A PICTURE: a DFH-3B box in gold, a LARGE RING-TRUSS MESH ANTENNA on a boom off the Earth deck, two wings of three panels.
WHAT IS OURS (ESTIMATED): the antenna's 20 m (no published size was found), its boom, the 2.0 m panel width.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402
from scifam import drum, mast  # noqa: E402

FILE_ID = "ludi-tance-4"


def build(wings=True):
    m = Model(FILE_ID)
    body(m, {"id": FILE_ID, "box": (1.7, 1.7, 3.0), "wall": GOLD, "tape": GOLD_D, "deck": GOLD_L, "aft": GOLD, "rad_tiles": (3, 5), "crinkle": 0.03})
    hub = mesh_reflector(m, "sar-antenna", V(0.0, 6.0, 9.0), unit(V(0, -0.45, 0.9)), 20.0, up=(1, 0, 0), kind="ring", ribs=24, mesh="#D9B85A", mesh_back="#A88A3A", frame="#C9CDD3", seg=28)
    boom(m, [(0.0, 0.5, 1.5), (0.0, 2.5, 4.0), hub], r=0.08)
    horn_array(m, "feed", (0.0, 0.0, 1.5), unit((0, 0.4, 0.92)), (1, 0, 0), 3, 2, 0.25, 0.1, 0.25, plate_col=GOLD_D, horn_col=WHITE)
    if wings:
        wing_set(m, 1.7, 18.0, 3, 2.0, kind="v", yoke=0.9, cells=(4, 5))
    return palette(m, {**COMMON_FOLDS})
