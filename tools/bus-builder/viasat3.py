"""ViaSat-3 F1, F2 and F3 (Boeing 702MP+, 2023 onward): Viasat's Ka-band craft with very large wings, 44 m tip to tip, and a large
reflector on a long boom. Routed by catalogue number from site/js/scene/realmodels.js (56370, 66454, 68893). A new builder of the redraw
lane (22 Dec 2026, the owner's licence rule): the file it replaces was made from a render on a source this repository no longer uses.
Every craft is drawn as designed: F1's reflector did not deploy fully in 2023 (Viasat), and no open picture shows how it lies.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face); the boom on the -Y side.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Viasat ('ViaSat-3 Achieves Flight Configuration', 2022): 'eight panels with an overall wingspan
of 144 feet', the reflectors 'some of the largest ever sent to space'; McDowell's GCAT (CC BY 4.0): 'Length 7.0, Diameter 3.0, Span 44.0' m,
'Box + 2 pan', 6 418, 6 400 and 6 500 kg, bus BSS-702MP+.
THE PICTURE, LOOKED AT ONLY (all rights reserved; nothing of it is in the file): Viasat's photograph of a ViaSat-3 wing deployed in
Boeing's factory, on the 'Flight Configuration' page above: ONE ROW of tall panels, near-black cells on a copper-red substrate in a fine grid,
and the body beyond in BLACK blanket. No open picture was found (Wikimedia Commons, NASA, searched 2026-12-22). THE REST OF THE LAYOUT IS
OURS: the reflector at the end of a long jointed boom off the -Y wall, looking back at a feed array of horns on that wall.
WHAT IS OURS (ESTIMATED): the body's 2.8 x 2.4 x 4.0 m, the reflector's 8 m (not published), its place, tilt and the boom, the 7 x 5
horns, the panels' 4.2 m height read off the photograph's proportions (their length follows from the span: eight a wing in one row), the
engine and thrusters.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "viasat-3"
SX, SY, SZ = 2.8, 2.4, 4.0
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": BLACK, "tape": "#3A3F48", "deck": GOLD_L, "aft": GOLD, "rad_tiles": (4, 6), "crinkle": 0.05}


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    c = V(0.0, -SY / 2 - 9.5, zf + 2.4)
    n = unit(V(0.0, 0.62, -0.55))
    hub = mesh_reflector(m, "ka-reflector", c, n, 8.0, up=(1, 0, 0), kind="ring", ribs=20, truss_h=0.7, seg=28, mesh="#C7A14E", mesh_back="#9C7A35", frame="#D9C27A")
    boom(m, [(0.0, -SY / 2 + 0.002, zf - 0.5), (0.0, -SY / 2 - 2.5, zf + 0.6), (0.0, -SY / 2 - 5.5, zf + 1.3), hub], r=0.07)
    horn_array(m, "ka-feed", (0.0, -SY / 2 - 0.002, zf - 1.2), unit((0, -0.85, 0.5)), (1, 0, 0), 5, 7, 0.3, 0.12, 0.28, plate_col=GOLD_D, horn_col=WHITE)
    m.add("omni-mast", "body", SILVER_D, lib.rod((-0.9, 0.8, zf + 0.002), (-0.9, 0.8, zf + 0.6), 0.025, 6))
    m.add("omni", "body", WHITE, lib.frustum((-0.9, 0.8, zf + 0.6), (-0.9, 0.8, zf + 0.8), 0.07, 0.02, 10))
    aft(m, {"box": (SX, SY, SZ), "ring": 0.7})
    if wings:
        wing_set(m, SX, 44.0, 8, 4.2, kind="a", yoke=1.4, cells=(8, 4), cell_col="#1C2129", frame="#8A4A32", back=BLACK)
    return palette(m, {**COMMON_FOLDS, (None, "#A97F34"): GOLD, (None, "#AEB5C0"): SILVER_D, (None, "#DADFE6"): WHITE})  # 14 colours at most
