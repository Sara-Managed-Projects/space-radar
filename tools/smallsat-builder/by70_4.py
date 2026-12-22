"""BY70-4 (Bayi-04, 'Harbin' satellite; smallsat batch, 22 Dec 2026): a ~19 kg science-education microsatellite built by the LilacSat team of
Harbin Institute of Technology with HIT Affiliated Middle School, bus BY04, launched 25 Aug 2026 on a Long March 6C from Taiyuan (NORAD 100469,
2026-195E; GCAT S100469), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT BY70-4 (written down before building, read off the team's CAD views shown on slides at a talk, photographed and posted by BG7ZDQ):
  1. a small squat box (wider than deep, lower than wide) with olive-gold side walls and two flat wings hinged at the front vertical edges,
     each about as tall as the box and a little narrower than the box is wide, green boards on the front, black cells on the back with a
     strip of cells on the outer edge;
  2. on top, an open bay: a framed display screen standing upright at the back of the bay (the 'science display' shown with a picture on it),
     a yellow camera unit, orange patch antennas and a white box;
  3. on the front, low down, a white camera module with a blue lens and a short yellow boom sticking out sideways (the camera that looks at
     the screen), and round lens ports on the side walls;
  4. stub antennas and feet under the box.
Pictures, looked at only (nothing traced or shipped): three photographs of HIT's slides (CAD views of BY70-4 stowed, deployed from the front,
and deployed from behind-below), posted by BG7ZDQ in 'CZ-6C launches JAMX01 + BY70-4: 2026-08-25 03:30UTC', Libre Space Community forum,
https://community.libre.space/t/cz-6c-launches-jamx01-by70-4-2026-08-25-03-30utc/15173 (no licence stated; the slides are HIT's; all rights
reserved). The slides' false CAD colours are kept only where they are plausible flight colours (green boards, black cells, white module).
Sizes and facts: GCAT satcat100k.tsv (J. McDowell, read 22 Dec 2026): 19 kg, length 0.2 m, diameter 0.3 m, span 1.0 m, 'Box + 2 pan',
bus BY04; HIT news 2026-08-26, https://en.hit.edu.cn/2026/0826/c11954a243263/page.htm (read 22 Dec 2026): 18.7 kg class, solar panels deployed
normally, a science display screen, a high-definition camera, a micro camera and a polarisation camera; the forum post's mission sheet: UHF
437.443 MHz telemetry and an X-band link.
WHAT IS OURS: the box at 0.30 x 0.24 x 0.20 m (GCAT's diameter and length, the depth from the CAD's proportions); the wings at 0.34 x 0.20 m so
the span is GCAT's 1.0 m; which CAD face is which axis (the bay with the screen taken as the anti-Earth face -Z, the front with the camera
module as -Y, the cells +Y as the app wants); the cell counts; every small part's size; the X-band patch and the two UHF whips (the CAD's stubs).
Metres, the app's axes: Earth face +Z, wings out of +/-X, cells +Y.
"""
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402
import cn_kit as K  # noqa: E402

FILE = "by70-4"
KIND = "built-from-dimensions"

BX, BY, BZ = 0.30, 0.24, 0.20
WP, WL = 0.34, 0.20     # wing: out along X, along Z
OLIVE = "#A69548"       # side walls
GREEN = "#2F8A45"       # wing boards
CELL = "#15181F"
SUB = "#30343B"
WHITE = "#E2E4E6"
BLUE = "#2C5DA8"
DARK = "#1E2026"
ALU = "#B7BCC3"
YELLOW = "#D9B52C"
ORANGE = "#D07A2A"
SCREEN = "#2A4C78"


def body(m):
    size = (BX, BY, BZ)
    K.plain_faces(m, size, "xXy", OLIVE, "walls")
    K.plain_faces(m, size, "Zz", ALU, "decks")
    K.cells_on(m, size, "Y", 0.045, 0.012, cell=CELL, board=SUB)
    K.rails(m, size, 0.012, ALU, axis=2)
    # round lens ports on the side walls
    for s in (-1, 1):
        K.camera(m, (s * BX / 2, -0.03, 0.02), (s, 0, 0), 0.022, 0.014, body_col=ALU, glass=DARK, label="port")
    # the front: a white camera module low down, a blue lens, a yellow boom out sideways with a small camera
    m.add("cam-module", "body", WHITE, lib.box((0.05, -BY / 2 - 0.012, 0.045), (0.14, 0.024, 0.075)))
    K.camera(m, (0.09, -BY / 2 - 0.024, 0.045), (0, -1, 0), 0.022, 0.02, body_col=DARK, glass=BLUE, label="hd-cam")
    m.add("boom", "body", YELLOW, lib.rod((BX / 2 - 0.02, -BY / 2 - 0.02, 0.07), (BX / 2 + 0.07, -BY / 2 - 0.05, 0.07), 0.007, 8))
    m.add("boom-cam", "body", DARK, lib.box((BX / 2 + 0.08, -BY / 2 - 0.054, 0.07), (0.02, 0.02, 0.02)))


def bay(m):
    """The anti-Earth face (-Z): the display in its frame standing at the back, a yellow camera, orange patches, a white box."""
    z = -BZ / 2
    # the screen faces the front (-Y), framed, standing 0.11 m up from the deck at the back of the bay
    fy = BY / 2 - 0.04
    m.add("screen-frame", "body", DARK, lib.box((0, fy, z - 0.06), (0.22, 0.02, 0.12)))
    m.add("screen", "body", SCREEN, lib.box((0, fy - 0.012, z - 0.06), (0.18, 0.004, 0.09)))
    m.add("micro-cam", "body", YELLOW, lib.box((0.02, -0.04, z - 0.025), (0.06, 0.05, 0.05)))
    K.camera(m, (0.02, -0.065, z - 0.025), (0, -1, 0), 0.012, 0.012, body_col=DARK, glass=BLUE, label="micro-lens")
    K.patch(m, (-0.09, -0.06, z), (0, 0, -1), 0.05, t=0.008, col=ORANGE)
    K.patch(m, (0.11, 0.02, z), (0, 0, -1), 0.045, t=0.008, col=ORANGE)
    m.add("box", "body", WHITE, lib.box((-0.1, 0.02, z - 0.02), (0.06, 0.05, 0.04)))


def earth_face(m):
    z = BZ / 2
    K.camera(m, (-0.07, 0.03, z), (0, 0, 1), 0.026, 0.035, body_col=DARK, glass=BLUE, label="pol-cam")
    K.patch(m, (0.06, 0.04, z), (0, 0, 1), 0.045, col=WHITE, label="x-patch")
    for x in (-0.12, 0.12):
        K.whip(m, (x, -0.08, z), (0, -0.4, 1), 0.17)
    feet = [lib.box((sx * (BX / 2 - 0.03), sy * (BY / 2 - 0.03), z + 0.008), (0.02, 0.02, 0.016)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("feet", "body", ALU, lib.merge(feet))


def wings(m):
    """Hinged at the front vertical edges, in the plane of the front face, green boards in front (-Y), cells behind (+Y)."""
    y = -BY / 2 + 0.006
    for s in (-1, 1):
        K.wing(m, s, BX / 2, y, 0.0, WP, WL, (4, 7), yoke=0.004, cell=CELL, frame=SUB, back=GREEN, thick=0.008, border=0.008, gap=0.004)
        m.add("hinge", "body", ALU, lib.merge([lib.box((s * (BX / 2 + 0.006), y, dz), (0.016, 0.016, 0.03)) for dz in (-0.06, 0.06)]))


def build():
    m = Model("by70-4")
    body(m)
    bay(m)
    earth_face(m)
    wings(m)
    return m
