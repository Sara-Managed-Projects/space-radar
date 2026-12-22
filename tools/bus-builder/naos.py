"""NAOS (LUXEOSys, NORAD 65317, 2025), Luxembourg's high-resolution imaging satellite built by OHB Italia with Elbit's Jupiter camera,
built in models/big-6 (2026-12-22) to OHB Italia's photograph of the craft on its dispenser before encapsulation (NAOS_Encap_20250825,
on OHB Italia's NAOS launch news), LOOKED AT ONLY.

Metres, the app's axes: +Z the Earth deck (the camera's end), +X the wing axis, -Z the side the cells face.

WHAT IS PUBLISHED, AND USED AS THE SIZE: OHB Italia and Luxembourg's Directorate of Defence: about 600 to 800 kg, 50 cm resolution.
GCAT S65317: 645 kg, Length 3.0 m, Diameter 1.8 m, Span 10.0 m, bus 'NAOS', shape 'Hex Cyl + 2 pan'.
WHAT THE PHOTOGRAPH SHOWS: a tall six-sided body all in white blanket with grey and blue-grey windows (radiators), a dark port and small
boxes, a narrower top section carrying the camera's end and fittings, a separation ring at its foot, and on two opposite sides a stowed
wing of dark cells in orange-brown frames as tall as the body.
WHAT IS OURS (ESTIMATED): the wings' deployed layout (the photograph shows them stowed: three panels a side here, so the span is about
GCAT's), the sections' sizes within GCAT's envelope, the camera's mouth, the small parts.
"""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bigfam import *  # noqa: F401,F403,E402

FILE_ID = "naos"
W, WS = "#E4E6E9", "#A9AEB6"


def build(wings=True):
    m = Model(FILE_ID)
    r = 0.78
    hexbody(m, r, -1.3, 0.9, col=W, seam=WS, cushion=0.4, seed=7, ends=(None, "#8F97A3"))
    for k, (zc, h, col) in enumerate(((0.2, 0.7, "#8E99A8"), (-0.7, 0.5, "#B9BEC6"))):
        a = 2 * math.pi * (k * 3 + 1) / 6
        n = V((math.cos(a), math.sin(a), 0.0))
        t = V((-math.sin(a), math.cos(a), 0.0))
        el, st = flush_field(tuple(n * (r + 0.022) + V((0, 0, zc))), tuple(t), (0, 0, 1), 0.6, h, 2, 2, margin=0.01, gap=0.01)
        m.add("radiator", "body", col, el)
        m.add("radiator-frame", "body", "#5C626C", st)
    a = 2 * math.pi * 2 / 6
    n = V((math.cos(a), math.sin(a), 0.0))
    m.add("port", "body", "#24272E", lib.disc(tuple(n * (r + 0.01) + V((0, 0, 0.55))), tuple(n), 0.06, 12))
    m.add("box", "body", "#C3C9D0", lib.box(tuple(n * (r + 0.05) + V((0, 0, -0.2))), (0.12, 0.12, 0.12)))
    # the top section with the camera's end
    k0 = len(m.parts)
    hexbody(m, 0.56, 0.9, 1.35, col=W, seam=WS, cushion=0.3, seed=2, ends=(None, None))
    turn(m, k0, R=lib.rot("z", 30))
    m.add("top-deck", "body", "#8F97A3", lib.disc((0, 0, 1.356), (0, 0, 1), 0.64, 6, r_in=0.36))
    m.add("mouth", "body", "#16181D", lib.frustum((0, 0, 1.1), (0, 0, 1.38), 0.36, 0.36, 20, caps=False))
    m.add("mouth-floor", "body", "#2A2C31", lib.disc((0, 0, 1.1), (0, 0, 1), 0.36, 20))
    m.add("mouth-ring", "foil", "#B8862E", lib.torus((0, 0, 1.38), (0, 0, 1), 0.37, 0.02, 20, 4))
    m.add("star-tracker", "body", "#2A2C31", lib.box((0.42, 0.25, 1.42), (0.1, 0.1, 0.1)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((0.42, 0.25, 1.47), (0.42, 0.25, 1.56), 0.035, 0.055, 10, caps=False))
    m.add("antenna", "body", "#E9EBEE", lib.frustum((-0.42, -0.25, 1.36), (-0.42, -0.25, 1.48), 0.06, 0.03, 10))
    # the separation ring and the aft parts
    m.add("sep-ring", "body", "#C3C9D0", lib.frustum((0, 0, -1.312), (0, 0, -1.45), 0.45, 0.47, 28, caps=False))
    m.add("sep-floor", "body", "#3A3F48", lib.disc((0, 0, -1.38), (0, 0, -1), 0.44, 28))
    for (x, y) in ((0.5, 0.2), (-0.5, -0.2)):
        pod(m, (x, y, -1.36), (0, 0, -1), w=0.07)
    whip(m, (0.0, 0.6, -1.312), (0.0, 0.6, -1.8), r=0.004)
    if wings:
        for s in (-1, 1):
            m.add("drive", "body", "#8F97A3", lib.box((s * (r + 0.05), 0, -0.2), (0.1, 0.2, 0.2)))
            wing(m, (s * (r + 0.1), 0, -0.2), (s, 0, 0), (0, 0, -1), 3, 1.4, 1.15, cells=(9, 7), cell="#1E2530", frame="#A0602A", yoke=0.25)
    return palette(m, {**COMMON_FOLDS, (None, "#16181D"): "#24272E", (None, "#2A2C31"): "#24272E", (None, "#C3C9D0"): "#B9BEC6"})
