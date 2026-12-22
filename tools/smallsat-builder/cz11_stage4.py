"""CAS-2T & KS-1Q (smallsat batch 6, 22 Dec 2026): what NORAD 41847 is. Long March 11 flight Y2 (9/10 Nov 2016, Jiuquan; GCAT 2016-066) put
XPNAV-1, Xiaoxiang-1, two Pina-2 and Lishui-1 into orbit and carried two CubeSats that were NEVER meant to separate: CAMSAT's 2U amateur radio
satellite CAS-2T (Fengtai shaonian yi hao, built with Beijing middle-school students) and KS-1Q (Kechuang weixing, KCHT's KS-1 bus, a 70 cm
telemetry beacon). Both stayed bolted to the rocket's fourth stage; a launch anomaly left the stage in a long-lived 500 x 1000 km orbit instead
of decaying in days. So object 41847 is the CZ-11 fourth stage with the two CubeSats on it: GCAT files it under the stage (A08476, 'CZ-11 Y2
Stage 4', 500 kg, 1.5 m long, 1.5 m across, 'Cyl') with CAS-2T (A08477, 'Cubesat 2U', 2 kg) and KS-1Q (S41847, 'KS-1', 1 kg, total 503 kg)
attached. On the part library of tools/stage-builder/lib.py, with the face helpers of tools/smallsat-builder/canx_2.py.

ILLUSTRATIVE: a Long March 11 fourth stage with two attached CubeSats. No picture of this stage in orbit, nor a usable drawing of its upper
deck, was found; the form follows the published numbers and the general layout of a solid kick stage with a satellite deck.
WHAT THE SOURCES SAY, AND WE DRAW:
  1. a squat stage 1.5 m across and 1.5 m long, 500 kg (GCAT): an equipment ring the full width, a solid motor below it, its nozzle;
  2. on the deck the empty seats of the five satellites that left (a big adapter ring for the 240 kg XPNAV-1, two rings for the 30 kg Pina-2,
     open dispensers for the 6U Xiaoxiang-1 and the 3U Lishui-1);
  3. CAS-2T, a 2U CubeSat (AMSAT-BB, CAMSAT, 2016-11-10: 'will not be separated from the final stage'; VHF uplink, UHF downlink and CW beacon);
  4. KS-1Q, a small KS-1 CubeSat, also fixed to the stage (D. Estevez, 'About KS-1Q', destevez.net, 2016; GCAT 1 kg).
Sources (facts only, read 2026-12-22): GCAT satcat.tsv rows A08476, A08477, S41847 and the other 2016-066 objects (J. McDowell, planet4589.org);
amsat-bb 2016-November/061126 (CAMSAT, CAS-2T: 2U, not separated, frequencies); destevez.net/?p=2023 (KS-1Q and CAS-2T stayed on the upper stage,
the stage's long-lived orbit); 36kr.com/p/1721241387009 (KCHT: its KS payload rode the CZ-11 last stage without separating); Wikipedia 'Long March
11' (four solid stages, 2.0 m vehicle diameter).
WHAT IS OURS: everything about the look -- the ring's height (0.30 m), the motor (a 1.1 m case, 0.72 m long) and its 0.32 m nozzle (ring, motor and nozzle 1.36 m, under GCAT's 1.5 m with the deck's load), the conical skirt,
the deck's layout, the dispensers' and adapters' sizes, KS-1Q's size (we draw a 1U; KCHT's note of a 2U '200 x 100 x 300 mm' payload is
self-contradictory and GCAT gives 1 kg), where the two CubeSats sit, their whips, all colours.
Metres: the stage's axis Z, the deck (where the satellites rode) +Z, the nozzle -Z.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import canx_2 as cx  # noqa: E402
import cube  # noqa: E402

FILE = "cz11-stage4-cas2t"

WHITE = "#E2E4E6"       # the equipment ring and skirt
BAND = "#5B6068"
DECK = "#9EA4AC"
SILVER = "#C4C8CE"      # adapter rings
MOTOR = "#3A3C40"       # the motor case
NOZZLE = "#2A2B2F"
DISP = "#8A9099"        # dispensers
DARK = "#1E2026"
CELL = "#1F3366"
BOARD = "#454B55"
RAIL = cube.RAIL
GOLD = "#C9A24A"
WIRE = "#D3D6DB"


def small_cubesat(m, c, size, cells_per_face, name):
    """A small CubeSat standing on the deck: rails, four faces of cells, an end plate."""
    X, Y, Z = size
    sub = Model(name)
    cube.frame(sub, X, Y, Z)
    for n in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0)):
        cx.side_face(sub, X, Y, Z, n, [(1, "cells", cells_per_face)], cols=2, gap=0.004, cell=CELL, board=BOARD, name=name + "-face")
    for label, role, col, (Vv, F) in sub.parts:
        m.add(label, role, col, (Vv + V(c), F))


def build():
    m = Model("cz11-stage4-cas2t")
    R, H = 0.75, 0.30
    # the equipment ring, a dark band round it, the deck
    m.add("ring", "body", WHITE, lib.frustum((0, 0, 0), (0, 0, H), R, R, 32, caps=False))
    m.add("band", "body", BAND, lib.frustum((0, 0, 0.11), (0, 0, 0.17), R + 0.006, R + 0.006, 32, caps=False))
    m.add("deck", "body", DECK, lib.disc((0, 0, H - 0.01), (0, 0, 1), R - 0.002, 32))
    m.add("deck-under", "body", DARK, lib.disc((0, 0, 0.0), (0, 0, -1), R - 0.002, 32))
    # the skirt and the motor
    m.add("skirt", "body", WHITE, lib.frustum((0, 0, -0.18), (0, 0, 0.0), 0.55, R - 0.004, 32, caps=False))
    prof = [(0.0, 0.10), (0.035, 0.30), (0.10, 0.45), (0.21, 0.54), (0.38, 0.55), (0.52, 0.53), (0.62, 0.42), (0.69, 0.24), (0.72, 0.12)]
    m.add("motor", "body", MOTOR, lib.lathe((0, 0, -0.77), (0, 0, 1), [(0.72 - a, r) for a, r in prof[::-1]], 24, closed=False))
    outer, inner = lib.nozzle(V(0, 0, -0.74), V(0, 0, -1), 0.32, 0.08, 0.24, 20)
    m.add("nozzle", "body", NOZZLE, lib.merge([outer, inner]))
    m.add("nozzle-ring", "body", SILVER, lib.torus((0, 0, -0.76), (0, 0, 1), 0.105, 0.015, 24, 6))
    # the deck: XPNAV-1's empty adapter ring, two Pina-2 rings, the open dispensers of Xiaoxiang-1 (6U) and Lishui-1 (3U)
    zd = H - 0.01
    m.add("xpnav-adapter", "body", SILVER, lib.frustum((0, 0.05, zd - 0.005), (0, 0.05, zd + 0.12), 0.30, 0.25, 36, caps=False))
    m.add("xpnav-clamp", "body", DARK, lib.torus((0, 0.05, zd + 0.12), (0, 0, 1), 0.25, 0.012, 36, 6))
    for x in (-0.52, 0.52):
        m.add("pina-ring", "body", SILVER, lib.frustum((x, 0.12, zd - 0.005), (x, 0.12, zd + 0.06), 0.11, 0.09, 20, caps=False))
        m.add("pina-clamp", "body", DARK, lib.torus((x, 0.12, zd + 0.06), (0, 0, 1), 0.09, 0.008, 20, 6))
    for (x, y, sx, sy, sz) in ((-0.22, -0.5, 0.27, 0.16, 0.42), (0.18, -0.52, 0.14, 0.14, 0.40)):
        m.add("dispenser", "body", DISP, lib.box((x, y, zd + sz / 2 - 0.005), (sx, sy, sz), faces="xXyYz"))
        m.add("dispenser-mouth", "body", DARK, lib.grid((x, y, zd + sz - 0.012), (1, 0, 0), (0, 1, 0), sx - 0.02, sy - 0.02))
        # the open door, swung up beside the mouth
        m.add("dispenser-door", "body", DISP, lib.box((x + sx / 2 + 0.006, y, zd + sz + sx / 2 - 0.02), (0.006, sy, sx)))
    # CAS-2T (2U) and KS-1Q (1U) fixed to the deck's edge, standing up, their whips
    small_cubesat(m, (0.42, -0.30, zd + 0.1135 + 0.02), cube.DIMS["2u"], 4, "cas-2t")
    small_cubesat(m, (-0.50, -0.20, zd + 0.0568 + 0.02), cube.DIMS["1u"], 2, "ks-1q")
    m.add("cubesat-brackets", "body", DARK, lib.merge([lib.box((0.42, -0.30, zd + 0.0045), (0.12, 0.12, 0.017)),
                                                        lib.box((-0.50, -0.20, zd + 0.0045), (0.12, 0.12, 0.017))]))
    top_cas = zd + 0.227 + 0.02
    top_ks = zd + 0.1135 + 0.02
    cx.whip(m, (0.42 + 0.03, -0.30 + 0.03, top_cas), (0.3, 0.1, 1.0), 0.50, col=WIRE, name="cas-vhf")
    cx.whip(m, (0.42 - 0.03, -0.30 - 0.03, top_cas), (-0.2, -0.4, 1.0), 0.17, col=WIRE, name="cas-uhf")
    cx.whip(m, (-0.50 + 0.03, -0.20, top_ks), (-0.4, 0.0, 1.0), 0.17, col=WIRE, name="ks-uhf")
    cx.patch(m, (0.42 - 0.02, -0.30 + 0.025, top_cas), (0, 0, 1), 0.03, GOLD, name="cas-patch")
    return m
