"""Thuraya-2 and Thuraya-3 (Boeing GEM on the 702 body, 2003 and 2008): Thuraya's L-band mobile craft with a 12.25 x 16 m mesh reflector,
a 128-element feed array, a 1.27 m C-band dish and two five-panel wings, 40.4 m tip to tip. Routed by catalogue number from
site/js/scene/realmodels.js (27825, 32404); Thuraya-4 is an Airbus craft and another shape. A new builder of the redraw lane (22 Dec 2026,
the owner's licence rule): the file it replaces was made from a render on a source this repository no longer uses.

Metres, the app's axes: +Z the Earth deck, +X the wing axis (north-south), +Y east-west (the side the cells face); the reflector stands on
the -Y side, its long axis along X.

WHAT IS PUBLISHED, AND USED AS THE SIZE: Boeing ('Launch Set for Boeing Built Thuraya 2 Mobile Communications Satellite', 2003-06-06):
'This antenna will expand to 12.25 meters (40 feet) by 16 meters (52 feet) in orbit'; Wikipedia 'Thuraya': two wings of five panels, 11 kW,
'a round C-band antenna, 1.27 meters in diameter', a 12 x 16 m AstroMesh reflector, a 128-element L-band antenna; McDowell's GCAT (CC BY
4.0): 'Length 12.2, Diameter 17.0, Span 40.4' m, 'Box + Dish + 2 Pan', 5 177 and 5 180 kg, Boeing's 702 bus.
NO PICTURE IS USED: no open picture of a Thuraya craft was found (Wikimedia Commons, NASA, searched 2026-12-22). THE LAYOUT IS OURS: the
elliptical ring-truss reflector on a jointed boom off the -Y wall, tilted to look down at the Earth past the feed array of 16 x 8 horns on
that wall; the C-band dish on a post on the Earth deck; a white box with white radiators (the 702 family's light-blanketed early look).
WHAT IS OURS (ESTIMATED): the body's 3.0 x 2.4 x 3.2 m (not published), the reflector's place, tilt, 0.9 m truss and boom; the horns'
pitch and size; the panels' 1.5 m width (their length follows from the span); the engine and thrusters.
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from photofam import *  # noqa: F401,F403,E402

FILE_ID = "thuraya"
SX, SY, SZ = 3.0, 2.4, 3.2
P = {"id": FILE_ID, "box": (SX, SY, SZ), "wall": WHITE, "tape": SILVER_D, "deck": GOLD_L, "aft": GOLD, "rad_tiles": (4, 5), "crinkle": 0.03}


def stretch(m, k0, c, axis, s):
    """Stretch the parts added since k0 (all but the hub) along `axis` through c by s (a round reflector made elliptical)."""
    a = unit(V(axis))
    A = np.eye(3) + (s - 1.0) * np.outer(a, a)
    m.parts[k0:] = [(lb, rl, col, mesh if lb.endswith("-hub") else ((mesh[0] - c) @ A.T + c, mesh[1])) for lb, rl, col, mesh in m.parts[k0:]]


def sink_hub(m, k0, n, d):
    """Move the reflector's hub back along -n by d, off the stretched shell's back."""
    m.parts[k0:] = [(lb, rl, col, (mesh[0] - n * d, mesh[1]) if lb.endswith("-hub") else mesh) for lb, rl, col, mesh in m.parts[k0:]]


def build(wings=True):
    m = Model(FILE_ID)
    body(m, P)
    zf = SZ / 2
    # the 16 x 12.25 m reflector: drawn round at 12.25 m, then stretched to 16 m along X
    c = V(0.0, -SY / 2 - 7.0, zf + 3.2)
    n = unit(V(0.0, 0.6, -0.6))
    k0 = len(m.parts)
    hub = mesh_reflector(m, "l-band-reflector", c, n, 12.25, up=(1, 0, 0), kind="ring", ribs=24, truss_h=0.9, seg=32, mesh="#C7A14E", mesh_back="#9C7A35", frame="#D9C27A")
    stretch(m, k0, c, (1, 0, 0), 16.0 / 12.25)
    sink_hub(m, k0, n, 0.03)
    hub = hub - n * 0.03
    boom(m, [(0.0, -SY / 2 + 0.002, zf - 0.4), (0.0, -SY / 2 - 1.2, zf + 0.9), hub], r=0.07)
    # the 128-element L-band feed array: 16 x 8 horns on the -Y wall, facing the reflector
    horn_array(m, "l-band-feed", (0.0, -SY / 2 - 0.002, 0.2), unit((0, -0.8, 0.6)), (1, 0, 0), 8, 16, 0.17, 0.07, 0.2, plate_col=GOLD_D, horn_col=WHITE)
    # the 1.27 m C-band dish on a post on the Earth deck, with its feed on three struts
    odish(m, "c-band-dish", (0.7, 0.5, zf + 0.75), unit((0, 0.25, 1)), 0.635, 0.635, arm_from=(0.7, 0.5, zf + 0.002), front=WHITE, depth=0.12, ribs=6, seg=24)
    aft(m, {"box": (SX, SY, SZ), "ring": 0.7})
    if wings:
        wing_set(m, SX, 40.4, 5, 1.5, kind="v", yoke=1.4, cells=(4, 6), cell_col=CELL)
    return palette(m, {**COMMON_FOLDS})
