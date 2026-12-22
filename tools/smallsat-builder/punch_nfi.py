"""PUNCH-NFI (NASA / SwRI Polarimeter to Unify the Corona and Heliosphere, SMEX; launched 11 Mar 2025 on Falcon 9 with SPHEREx; NORAD 63178): the
Narrow Field Imager observatory, on the part library of tools/stage-builder/lib.py. The bus, the wing and the axes are the shared SwRI bus of
tools/smallsat-builder/punch_wfi.py (`bus`, `wing`, `finish`); only the instrument on the zenith deck differs.

WHAT MAKES IT PUNCH-NFI (written down before building, read off the NASA turntable render, the SwRI render and the NRL cutaway):
  1. the PUNCH bus and wing (punch_wfi.py): the flat silver tub with white side panels, one three-panel wing hung from the sun end toward the Earth;
  2. on the deck a silver coronagraph tube pointing at the Sun, its open front ring showing the dark aperture and the small occulter on its pylon;
  3. the tube's round door swung open and lying flat on top of the tube on its hinge arm;
  4. behind the tube the wider angular bulkhead / camera housing, with a white radiator plate held flat above it behind a small sun shield;
  5. the tube held off the deck on splayed kinematic legs; the star-tracker post at the anti-sun corner and a small box on the deck.
References, looked at only (nothing traced, nothing shipped): NASA SVS 14771 'PUNCH Instruments' (NASA Goddard Conceptual Image Lab; NASA media) NFI
turntable render (frames at 8 headings) and NFI LEO animation still; the PUNCH press kit (NASA, Feb 2025) NFI observatory render; SwRI Technology Today
'PUNCH makes the invisible visible' render of the NFI observatory; punch.space.swri.edu 'The Mission' NFI CAD diagram; DeForest et al. 2025,
arXiv:2509.15131, Fig. 10 (NFI cutaway: A0 aperture, pylon-held tapered multi-disk occulter, stray-light housing, door on its arm, radiator, radiator
sun shield, camera) and section 5.1 (externally occulted coronagraph by NRL, kinematic mount of three feet); and the bus references in punch_wfi.py.
Sizes: the bus and wing as punch_wfi.py (GCAT 1.0 m, 64 kg). WHAT IS OURS: the tube's 0.22 m diameter and 0.38 m length, its height over the deck,
the housing, radiator and door sizes (all ratios measured off the turntable render against the 1.0 m bus), the legs' shape, the deck box.
Metres; the app's axes as punch_wfi.py: Earth (Lightband) deck +Z, sun end +Y (cells +Y), bus width along X.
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
from punch_wfi import ALU, WHITE, DARK, BLACK, ZD, XS, bus, wing, finish  # noqa: E402

FILE = "punch-nfi"

TUBE = "#C2C6CC"        # the stray-light housing (bare / silver)
GREYD = "#8D939C"       # the housing's darker panels, the occulter

YT = -0.05              # tube axis: across
RT = 0.11               # tube radius
ZA = ZD + 0.17          # tube axis height
X0, X1 = 0.06, 0.44     # tube: back, front


def nfi(m):
    ax = V(1, 0, 0)
    # the tube, two vane-joint rings round it, and the open front flange: outer wall, front annulus, inner wall (no cap: the aperture is open)
    m.add("tube", "body", TUBE, lib.frustum((X0, YT, ZA), (X1, YT, ZA), RT, RT, 28))
    m.add("tube-rings", "body", GREYD, lib.merge([lib.torus((xr, YT, ZA), ax, RT + 0.002, 0.005, 28, 4) for xr in (0.16, 0.3)]))
    prof = [(0.0, RT + 0.012), (0.03, RT + 0.012), (0.03, 0.082), (-0.005, 0.082)]
    m.add("front-flange", "body", ALU, lib.lathe((X1 - 0.005, YT, ZA), ax, prof, 28))
    m.add("aperture", "body", DARK, lib.disc((X1 - 0.01, YT, ZA), ax, 0.083, 28))
    # the occulter on its pylon, inside the aperture
    m.add("occulter", "body", GREYD, lib.merge([lib.frustum((X1 - 0.004, YT, ZA), (X1 + 0.018, YT, ZA), 0.03, 0.022, 16),
                                                 lib.box((X1 + 0.004, YT, ZA - 0.05), (0.016, 0.024, 0.07))]))
    # the bulkhead / camera housing behind the tube: a wide block with a chamfered top, then the narrower camera box
    hx0, hx1, hw = -0.12, X0 + 0.005, 0.27
    zt = ZA + 0.07
    m.add("housing", "body", TUBE, lib.box(((hx0 + hx1) / 2, YT, (ZD + zt) / 2), (hx1 - hx0, hw, zt - ZD), faces="xXyYZ"))
    ch = [(hx1, YT - hw / 2, zt), (hx1, YT + hw / 2, zt), (hx1 - 0.08, YT + hw / 2 - 0.04, zt + 0.05), (hx1 - 0.08, YT - hw / 2 + 0.04, zt + 0.05)]
    m.add("housing-chamfer", "body", GREYD, lib.merge([lib.plate(ch, 0.006),
                                                        lib.box((hx0 + 0.07, YT, zt + 0.025), (0.14, hw - 0.08, 0.05), faces="xXyYZ")]))
    m.add("camera", "body", ALU, lib.merge([lib.box((-0.20, YT, ZD + 0.08), (0.12, 0.17, 0.16), faces="xXyYZ"),
                                             lib.box((-0.23, YT + 0.1, ZD + 0.05), (0.07, 0.04, 0.1), faces="xXyYZ")]))
    # the radiator: a white plate held flat above the housing on four posts, its sun shield standing in front
    zr = zt + 0.09
    posts = [lib.rod((xp, YT + sy * 0.09, zt + 0.045), (xp, YT + sy * 0.1, zr - 0.004), 0.007, 6) for xp in (-0.15, 0.03) for sy in (-1, 1)]
    m.add("radiator-posts", "body", ALU, lib.merge(posts))
    m.add("radiator", "body", WHITE, lib.box((-0.07, YT + 0.02, zr), (0.30, 0.28, 0.008)))
    m.add("radiator-shield", "body", GREYD, lib.box((0.085, YT + 0.02, zr - 0.03), (0.008, 0.26, 0.06)))
    # the door: a dark disc lying open on top of the tube near its front, ribbed, on a hinge arm from a bracket at the front
    zdoor = ZA + RT + 0.035
    dc = V(0.21, YT - 0.01, zdoor)
    m.add("door", "body", BLACK, lib.frustum(dc - V(0, 0, 0.005), dc + V(0, 0, 0.005), 0.1, 0.1, 28))
    arm = [lib.rod(dc + V(0.0, 0, 0.007) + V(math.cos(t), math.sin(t), 0) * 0.09, dc + V(0, 0, 0.007), 0.004, 4) for t in np.linspace(0, 2 * math.pi, 6, endpoint=False)]
    arm += [lib.box((X1 - 0.02, YT - 0.01, ZA + RT + 0.02), (0.05, 0.05, 0.04)),
            lib.rod((X1 - 0.02, YT - 0.01, ZA + RT + 0.04), dc + V(0.05, 0, 0.007), 0.007, 6),
            lib.frustum((X1 - 0.02, YT - 0.04, ZA + RT + 0.03), (X1 - 0.02, YT + 0.02, ZA + RT + 0.03), 0.02, 0.02, 12)]
    m.add("door-arm", "body", ALU, lib.merge(arm))
    # the kinematic mount: two splayed legs in front, one behind (the "horns" of the render), each on a foot pad
    legs = []
    for y0, y1, x in ((YT - 0.07, YT - 0.16, 0.30), (YT + 0.07, YT + 0.16, 0.30)):
        mid = V(x - 0.02, (y0 + y1) / 2, ZD + 0.06)
        legs.append(lib.rod((x, y0, ZA - 0.08), mid, 0.016, 8))
        legs.append(lib.rod(mid, (x - 0.06, y1, ZD + 0.012), 0.016, 8))
        legs.append(lib.box((x - 0.06, y1, ZD + 0.006), (0.05, 0.05, 0.012), faces="xXyYZ"))
    m.add("legs", "body", ALU, lib.merge(legs))
    # a small box on the deck at the anti-sun end (STEAM's place on the NFI observatory is not shown; we draw one deck box with a white top)
    m.add("deck-box", "body", ALU, lib.box((-0.33, 0.13, ZD + 0.035), (0.13, 0.11, 0.07), faces="xXyYZ"))
    m.add("deck-box-top", "body", WHITE, lib.box((-0.33, 0.13, ZD + 0.074), (0.11, 0.09, 0.008), faces="xXyYZ"))


def build_local():
    m = Model("punch-nfi")
    bus(m)
    wing(m)
    nfi(m)
    return m


def build():
    return finish(build_local())
