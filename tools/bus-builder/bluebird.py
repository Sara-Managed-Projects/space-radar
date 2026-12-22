"""AST SpaceMobile's BlueBirds (models/layers-17, 2026-12-22): one flat phased array of square "microns" with the ControlSat box at its middle.
The Block 1 and Block 2 files (bluebird_b1.py, bluebird_b2.py) are this module's build() with their own sizes.

Metres, the app's axes: +Z the Earth deck. The array lies in the X-Y plane: its antenna face looks down at the Earth (+Z), its solar cells look
up at the sky (-Z), and the ControlSat sits on the sky side at the middle, as AST's renders and its in-orbit photograph of SM5 show.

WHAT IS PUBLISHED, AND USED AS THE SIZE: the array's area, 693 sq ft (64 m^2) for Block 1 (AST's BlueBird 1-5 page) and about 2,400 sq ft
(223 m^2) for Block 2 (AST's releases, Wikipedia's AST SpaceMobile article); a Block 2 micron is about 9 sq ft (AST's 8-K filing of 2026);
GCAT's span (9.0 m Block 1, 15.0 m Block 2) and stowed size.
WHAT IS READ OFF A PICTURE (LOOKED AT ONLY, nothing of it is in the file): AST's render of BlueBird 6 (courtesy of AST SpaceMobile, as
Scientific American printed it): the Block 2 outline, a square grid of microns with a notch cut from every corner, grey cells framed in silver,
a dark box at the middle; AST's in-orbit photograph of SM5's unfolded array (2024-10) and its Midland photographs of the Block 1 wings and of
the stowed satellites: dark cells framed in silver on the sky side, black antenna panels edged in gold, and a black finned ControlSat.
WHAT IS OURS (ESTIMATED): the Block 1 outline (a plain square of 8 x 8 microns, 1.0 m each, at the published area: its own renders were not
found), the microns' thickness (40 mm) and their 2 x 2 cell and patch fields, the ControlSat's size and parts.
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from rufam import *  # noqa: F401,F403,E402

CELLS = "#38425E"      # the cells: dark grey-blue
FRAME = "#B4BAC4"      # the silver frame round them
EDGE = "#8F97A3"       # the micron's edges
ANT = "#2A2E36"        # the antenna face's patches
GOLD_EDGE = "#7A6233"  # the antenna panel's gold edging, dulled at this scale
BOX = "#1F2227"        # the ControlSat


def array(m, cells, pitch, t=0.04, gap=0.02):
    """The microns at grid places `cells` (i, j), centred on the origin."""
    n_i = max(i for i, _ in cells) + 1
    n_j = max(j for _, j in cells) + 1
    s = pitch - gap
    for i, j in cells:
        x = (i - (n_i - 1) / 2) * pitch
        y = (j - (n_j - 1) / 2) * pitch
        m.add("micron-edge", "body", EDGE, lib.box((x, y, 0), (s, s, t), faces="xXyY"))
        el, st = flush_field((x, y, -t / 2), (0, 1, 0), (1, 0, 0), s, s, 2, 2, margin=0.03, gap=0.02)
        m.add("cells", "solar-panel", CELLS, el)
        m.add("cell-frame", "body", FRAME, st)
        el, st = flush_field((x, y, t / 2), (1, 0, 0), (0, 1, 0), s, s, 2, 2, margin=0.035, gap=0.03)
        m.add("antenna-patch", "body", ANT, el)
        m.add("antenna-edge", "body", GOLD_EDGE, st)
    return n_i * pitch, n_j * pitch


def controlsat(m, sx, sy, sz, t=0.04):
    """The ControlSat on the sky side: a black box, its top a field of radiator fins, a sun sensor, a star tracker and two antennas."""
    z0 = -t / 2
    zc = z0 - sz / 2
    m.add("controlsat", "body", BOX, lib.box((0, 0, zc), (sx, sy, sz), faces="xXyY"))
    el, st = flush_field((0, 0, z0 - sz), (1, 0, 0), (0, -1, 0), sx, sy, 1, 8, margin=0.05, gap=0.02)
    m.add("radiator-fin", "body", "#3A3F48", el)
    m.add("radiator-frame", "body", BOX, st)
    # side details, proud of the walls: a tracker, the sun sensor
    m.add("star-tracker", "body", "#2A2C31", lib.box((sx / 2 + 0.06, sy * 0.25, zc), (0.12, 0.12, 0.12)))
    m.add("tracker-baffle", "body", BLACK, lib.frustum((sx / 2 + 0.12, sy * 0.25, zc), (sx / 2 + 0.22, sy * 0.25, zc), 0.05, 0.08, 12, caps=False))
    m.add("sun-sensor", "body", "#C3C9D0", lib.box((-sx / 2 - 0.03, -sy * 0.3, zc), (0.06, 0.1, 0.1)))
    for y in (-sy * 0.35, sy * 0.35):
        m.add("antenna-base", "body", GREY, lib.frustum((-sx * 0.3, y, z0 - sz), (-sx * 0.3, y, z0 - sz - 0.06), 0.05, 0.04, 10))
        m.add("antenna", "body", WHITE, lib.frustum((-sx * 0.3, y, z0 - sz - 0.06), (-sx * 0.3, y, z0 - sz - 0.16), 0.04, 0.04, 10))


def build_bluebird(fid, cells, pitch, cs):
    m = Model(fid)
    array(m, cells, pitch)
    controlsat(m, *cs)
    return palette(m, {**COMMON_FOLDS})
