"""GNOMES (PlanetiQ's GNSS radio-occultation weather microsatellites, first generation: GNOMES-1 to -5, 2020-2024, built by Blue Canyon
Technologies on its XSat/XB microsat bus, 30 to 41 kg), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT GNOMES (written down before building, read off the operator's flight photograph and video frame; re-cited 23 Dec 2026):
  1. a squat box of bare, polished aluminium, wider than it is tall, with an orange (Kapton-taped) top face carrying the grey ring of
     an 8-inch Lightband separation system;
  2. at the two narrow ends, two tall upright Pyxis radio-occultation antenna boards, parallel to the end faces, longer than the box is
     tall and standing up past the ring face: copper boards with a 2 x 8 grid of pale patch elements on their outer faces (fore and
     aft, looking along the track to the limb) and a cream ribbed frame on their backs;
  3. ONE large single solar panel, bigger than the box, hinged on the top back edge and leaning up and back, its cells in strings
     around a grey bare strip with two hold-down bolts;
  4. small parts on the front face: two red-wrapped sensor boxes, a round green GPS (orbit) patch, a dark 2 x 2 window, blue sun
     sensors; a pink box at the top of one end, a yellow cylinder under the panel's hinge, teal hinge knuckles.
References, looked at only (nothing traced or shipped): PlanetiQ's photograph of a flight unit hanging
from its lifting fixture over the Lightband, panels stowed (planetiq.com/wp-content/uploads/2025/09/rsz_2planetiq_satellite.jpg); a
PlanetiQ video frame of a GNOMES drifting away after deployment with its dark solar panel open (planetiq.com, poster-image.jpg).
Sizes: no published dimensions. 30 kg and 'Box + 2 pan', 0.3 x 0.3 m, span 0.6 m (GCAT, McDowell); 40 kg at launch, an 8-inch
Lightband and a single solar panel plus 'science antennas' that deploy (PlanetiQ's GNOMES-3 orbital-debris assessment at the FCC,
read through a search summary only: fcc.report blocks direct fetches); a 130-watt array (Redwire's contract release, rdw.com, 2021). The box (0.44 x 0.30
x 0.28 m) and the antenna boards' length (0.42 m) are measured off the flight photograph against the Lightband taken as 0.28 m across.
WHAT IS OURS: the box's depth (0.30 m, GCAT's 0.3 m), the solar panel's size (0.70 x 0.62 m, about 0.43 m2 = 130 W at
about 300 W/m2) and its 40 degree lean, the antenna boards' width (0.13 m) and their 2 x 8 patch grid, the panel's bare strip and the small parts' colours (first read off
an operator render this project no longer cites, and kept as ours: the flight photograph shows the boards edge-on) and which way each sits
across the end, the cell count, every small part's size and place, and the Earth direction (the ring face taken as the zenith face).
Metres, the app's axes: the box's long axis is X with the antenna boards on the +/-X ends (their patches face +/-X), the ring face on
-Z (the zenith), the Earth face (X- and S-band patches) on +Z, the solar panel's cells face +Y, tilted 40 degrees toward -Z.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "gnomes"

ALU = "#C6CBD1"         # bare polished aluminium skin
ALU_D = "#7E8590"       # panel seams, fasteners, ring hardware
KAPTON = "#D08A2C"      # the orange top face
RING = "#A9AEB5"        # the Lightband ring
COPPER = "#B5622F"      # the antenna boards
PATCH = "#E0A867"       # the patch elements
FRAME = "#CFC6A0"       # the cream fibreglass backs and brackets
CELL = "#2E3A66"
SUB = RING            # the solar panel's bare strip and edge (shares the ring's grey: colour budget)
RED = "#B8282A"
GREEN = "#2F8F4E"
NAVY = "#1F2A6B"
DARK = "#23262D"
YELLOW = "#E3C32E"
TEAL = ALU_D            # the render's teal hinge knuckles, drawn in the hardware grey (colour budget)
PINK = "#D39AC0"

BX, BY, BZ = 0.44, 0.30, 0.28
AW, AL, AT = 0.13, 0.42, 0.022       # antenna board: width (Y), length (Z), thickness (X)
SPX, SPW = 0.70, 0.62                 # solar panel: along X, along its lean
LEAN = math.radians(40)


def body(m):
    m.add("skin", "body", ALU, lib.box((0, 0, 0), (BX, BY, BZ), faces="xXyYZ"))
    m.add("top", "body", KAPTON, lib.box((0, 0, -BZ / 2 + 0.001), (BX, BY, 0.002), faces="z"))
    # panel seams and corner rails, as the photograph's riveted skin shows
    R = np.eye(3)
    rails = []
    for x in (-BX / 2, BX / 2):
        for y in (-BY / 2, BY / 2):
            rails.append(lib.box((x, y, 0), (0.012, 0.012, BZ + 0.008)))   # ends 4 mm proud of the top and Earth faces (no coplanar end caps)
    # seams stop 4 mm short of the face's edges, so their end faces do not lie in the neighbouring faces' planes
    seams = [lib.seams_on_face((0, BY / 2, 0), (0, 1, 0), (1, 0, 0), BX, BZ - 0.008, 3, 1, width=0.004, lift=0.0008),
             lib.seams_on_face((0, -BY / 2, 0), (0, -1, 0), (-1, 0, 0), BX, BZ - 0.008, 3, 1, width=0.004, lift=0.0008),
             lib.seams_on_face((0, 0, BZ / 2), (0, 0, 1), (1, 0, 0), BX - 0.008, BY - 0.008, 2, 2, width=0.004, lift=0.0008)]
    m.add("rails", "body", ALU_D, lib.merge(rails + seams))


def ring(m):
    """The 8-inch Lightband on the -Z face: a grey ring with an orange floor and a dozen dark spring/latch blocks round it."""
    z = -BZ / 2
    c = V(0.0, 0.0, z)
    m.add("lightband", "body", RING, lib.merge([lib.frustum(c, c + V(0, 0, -0.03), 0.14, 0.135, 28, caps=False),
                                                lib.frustum(c + V(0, 0, -0.03), c + V(0, 0, -0.036), 0.138, 0.138, 28, caps=False),
                                                lib.disc(c + V(0, 0, -0.036), (0, 0, -1), 0.138, 28, r_in=0.112),
                                                lib.frustum(c + V(0, 0, -0.036), c + V(0, 0, -0.006), 0.112, 0.112, 28, caps=False)]))
    m.add("lightband-floor", "body", KAPTON, lib.disc(c + V(0, 0, -0.004), (0, 0, -1), 0.112, 28))
    blocks = []
    for k in range(12):
        a = 2 * math.pi * (k + 0.5) / 12
        d = V(math.cos(a), math.sin(a), 0)
        Rm = np.column_stack([d, V(-math.sin(a), math.cos(a), 0), V(0, 0, 1)])
        blocks.append(lib.box(c + d * 0.146 + V(0, 0, -0.015), (0.018, 0.026, 0.024), Rm))
    m.add("lightband-blocks", "body", DARK, lib.merge(blocks))


def antennas(m):
    """The two Pyxis RO antenna boards on the +/-X ends, standing up past the ring face; patches outward, a ribbed cream frame inward."""
    for sx, yoff in ((-1, 0.07), (1, -0.07)):
        xc = sx * (BX / 2 + 0.03 + AT / 2)
        zc = BZ / 2 - 0.01 - AL / 2       # from just above the Earth face up past the ring face
        c = V(xc, yoff, zc)
        n = V(sx, 0, 0)
        m.add("ro-board", "body", COPPER, lib.box(c, (AT, AW, AL)))
        # 2 x 8 patch elements on the outer face
        pw, pl = 0.048, 0.04
        patches = []
        for i in (-0.5, 0.5):
            for j in range(8):
                p = c + n * (AT / 2 + 0.002) + V(0, i * (pw + 0.012), -AL / 2 + 0.03 + j * (AL - 0.06) / 7)
                patches.append(lib.box(p, (0.004, pw, pl)))
        m.add("ro-patches", "body", PATCH, lib.merge(patches))
        # the cream back frame with ribs (3 x 8 cells), between the board and the end face
        back = c - n * (AT / 2 + 0.004)
        ribs = []
        for j in range(9):
            ribs.append(lib.box(back + V(0, 0, -AL / 2 + j * AL / 8), (0.008, AW, 0.007)))
        for i in range(4):
            ribs.append(lib.box(back + V(0, -AW / 2 + i * AW / 3, 0), (0.008, 0.007, AL)))
        m.add("ro-frame", "body", FRAME, lib.merge(ribs))
        # stand-off brackets to the end face (two, near the Earth end and the ring end) and teal hinge knuckles
        br, kn = [], []
        for dz in (BZ / 2 - 0.04, -BZ / 2 + 0.04):
            p0 = V(sx * BX / 2, yoff, dz)
            br.append(lib.box(p0 + V(sx * 0.016, 0, 0), (0.032, 0.05, 0.03)))
            kn.append(lib.rod(p0 + V(sx * 0.03, -0.035, 0), p0 + V(sx * 0.03, 0.035, 0), 0.006, 8))
        m.add("ro-brackets", "body", FRAME, lib.merge(br))
        m.add("hinge-knuckles", "body", TEAL, lib.merge(kn))


def solar(m):
    """One large panel hinged on the -Y/-Z edge, leaning up and back by 40 degrees, cells facing front-and-up."""
    w = V(0, -math.sin(LEAN), -math.cos(LEAN))     # from the hinge out along the panel
    n = V(0, math.cos(LEAN), -math.sin(LEAN))      # the cells' side
    u = V(1, 0, 0)
    hinge = V(-0.17, -BY / 2 + 0.01, -BZ / 2 - 0.012)
    c = hinge + w * (SPW / 2 + 0.02)
    # u x v must be n: v = n x u
    v = np.cross(n, u)
    for role, col, mesh in lib.cell_panel(c, u, v, SPX, SPW, (10, 8), 0.006, SUB, cell_col=CELL, thick=0.014, back_col=RING, border=0.018, flush=True):
        m.add("solar", role, col, mesh)
    # the bare strip with two hold-down bolts, across the middle, and a small window off it (as the render shows)
    # the bare strip with two hold-down bolts, across the middle, and a small window off it (as the render shows): plates standing 12 mm proud of the cells
    # (a sheet 5.5 mm over the cells broke up on the runner's sheet into a ghost pattern)
    top = 0.014 / 2 + 0.012
    m.add("solar-strip", "body", SUB, lib.merge([lib.box(c + n * (top - 0.006) + u * 0.03, (0.14, SPW * 0.78, 0.012), np.column_stack([u, v, n]), faces="xXyYZ"),
                                                 lib.box(c + n * (top - 0.006) + u * 0.12 + v * 0.06, (0.10, 0.10, 0.012), np.column_stack([u, v, n]), faces="xXyYZ")]))
    m.add("solar-bolts", "body", ALU_D, lib.merge([lib.frustum(c + n * top + u * 0.03 + v * dv, c + n * (top + 0.012) + u * 0.03 + v * dv, 0.012, 0.01, 12)
                                                   for dv in (-0.12, 0.12)]))
    # hinge arms from the body edge to the panel
    arms = [lib.rod(V(x, -BY / 2 + 0.005, -BZ / 2 + 0.01), V(x, hinge[1], hinge[2]) + w * 0.03, 0.008, 6) for x in (-0.19, 0.15)]
    m.add("solar-hinge", "body", ALU_D, lib.merge(arms))
    m.add("solar-knuckles", "body", TEAL, lib.merge([lib.rod(V(x - 0.03, hinge[1], hinge[2]), V(x + 0.03, hinge[1], hinge[2]), 0.009, 8) for x in (-0.19, 0.15)]))


def details(m):
    y = BY / 2
    # front (+Y): two red-wrapped sensor boxes and the round GPS patch (photograph), the dark 2 x 2 window, placard and sun sensors (render)
    m.add("red-boxes", "body", RED, lib.merge([lib.box((x, y + 0.016, -0.06), (0.055, 0.032, 0.05), faces="xXYzZ") for x in (0.07, 0.15)]))
    m.add("gps-patch", "body", GREEN, lib.frustum((0.10, y, 0.0), (0.10, y + 0.006, 0.0), 0.022, 0.022, 18))
    m.add("gps-element", "body", FRAME, lib.box((0.10, y + 0.012, 0.0), (0.022, 0.012, 0.022), faces="xXYzZ"))
    # window panes and placard: plates standing 12 mm proud of the skin (4 mm broke up on the runner's sheet), no back face
    m.add("window", "body", DARK, lib.merge([lib.box((0.0 + dx, y + 0.006, 0.02 + dz), (0.045, 0.012, 0.045), faces="xXYzZ") for dx in (-0.026, 0.026) for dz in (-0.026, 0.026)]))
    m.add("placard", "body", FRAME, lib.box((-0.11, y + 0.006, 0.0), (0.07, 0.012, 0.05), faces="xXYzZ"))
    sens = [lib.box((x, y + 0.009, z), (0.032, 0.018, 0.032)) for x, z in ((-0.12, 0.09), (0.18, 0.06))]
    sens += [lib.box((sx * (BX / 2 + 0.009), -0.12 * sx, 0.08), (0.018, 0.03, 0.03)) for sx in (-1, 1)]
    m.add("sun-sensors", "body", NAVY, lib.merge(sens))
    m.add("sensor-lenses", "body", DARK, lib.merge([lib.frustum((x, y + 0.018, z), (x, y + 0.030, z), 0.008, 0.008, 10) for x, z in ((-0.12, 0.09), (0.18, 0.06))]))   # lenses stand 12 mm proud
    # the pink box at the top of the -X end, the yellow cylinder on the back under the hinge (ion thruster, our reading)
    m.add("pink-box", "body", PINK, lib.box((-BX / 2 + 0.05, -0.06, -BZ / 2 - 0.03), (0.07, 0.07, 0.06)))
    m.add("pink-lens", "body", DARK, lib.box((-BX / 2 + 0.05, -0.06, -BZ / 2 - 0.066), (0.05, 0.05, 0.012), faces="xXyYz"))   # 12 mm proud of the box
    # the cylinder's end is open: a yellow rim (annulus) and the dark face (disc) share the end plane without overlapping
    m.add("thruster", "body", YELLOW, lib.merge([lib.frustum((-0.16, -BY / 2, -0.02), (-0.16, -BY / 2 - 0.05, -0.02), 0.03, 0.03, 18, open_top=True),
                                                 lib.disc((-0.16, -BY / 2 - 0.05, -0.02), (0, -1, 0), 0.03, 18, r_in=0.022)]))
    m.add("thruster-face", "body", DARK, lib.disc((-0.16, -BY / 2 - 0.05, -0.02), (0, -1, 0), 0.022, 18))
    # Earth face (+Z): the X- and S-band patch antennas and a connector plate
    ez = BZ / 2
    m.add("xs-patches", "body", FRAME, lib.merge([lib.box((x, 0.04, ez + 0.006), (0.06, 0.06, 0.012)) for x in (-0.08, 0.08)]))
    m.add("xs-radomes", "body", ALU_D, lib.merge([lib.frustum((x, 0.04, ez + 0.012), (x, 0.04, ez + 0.024), 0.02, 0.016, 12) for x in (-0.08, 0.08)]))
    m.add("connector-plate", "body", ALU_D, lib.box((0.12, -0.08, ez + 0.006), (0.1, 0.07, 0.012)))


def build():
    m = Model("gnomes")
    body(m)
    ring(m)
    antennas(m)
    solar(m)
    details(m)
    return m
