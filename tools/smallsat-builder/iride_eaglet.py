"""IRIDE Eaglet II (smallsat batch, 21 Dec 2026): the 24 multispectral + AIS microsatellites OHB Italia built on its Eaglet II platform for Italy's IRIDE constellation (ASI / ESA),
on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT EAGLET II (written down before building, and read off the pictures):
  1. a tall 16U-class box (2 x 2 x 4 units) with silver aluminium corner rails and end frames, two opposite long faces in black crinkled foil (the faces the wings lie on at launch)
     and two in bare silver plate carrying star trackers, a blue round sensor and small black boxes;
  2. two wings, each two long panels in a row, hinged at the top edges of the foil faces and opened flat at right angles to the body, cells facing the top end;
     black cells in a 5-wide grid with copper-coloured traces and edges, silver hinge brackets at the root and between the panels;
  3. on the top end the imager's round lid: a short silver drum with a dark aperture ring (flown under a blue cover in the cleanroom photographs);
  4. on the bottom end the dark separation ring of the dispenser interface;
  5. four long thin AIS rods standing out from the lower half of the body, and one dark flap opened sideways at the bottom.
Pictures looked at only (none shipped, nothing traced): ESA's 'Italy's IRIDE programme prepares Eaglet II satellites' (photograph credit OHB, eight flight units stowed in their
transport frames, 2025-09), ESA's cleanroom picture on 'Italy's IRIDE completes Eaglet II constellation' (eight units on their boxes, 2026-10), ESA's video poster 'Italy's IRIDE Eaglet II
satellites with multispectral sensors' (OHB's render of the deployed craft over Earth, 2026-03) and the render on Gunter's Space Page (deployed, from above).
Sizes: 25 kg, length 0.6 m, diameter 0.3 m, span 2.0 m are GCAT (McDowell, 2026-12-20, maker OHBI, bus Eaglet, shape 'Box+2 pan'); 25 kg and 'the size of a domestic microwave oven'
are ESA's; the body 0.226 x 0.226 x 0.454 m is the 16U (2 x 2 x 4 U) volume of the class, which the photographs bear out (the long face is twice its width) and which with two
panels of the body's length a side gives 2 x 0.908 + 0.226 = 2.04 m, GCAT's span. WHAT IS OURS: the cell count (5 x 9 per panel, from the stowed photographs), the traces' pattern,
the wing gap and hinge blocks, the imager drum's diameter (0.17 m) and height, the separation ring's size, the rods' count (four, from OHB's render), their 0.75 m length and their
angles, the flap's size and place (its purpose is not published), the placing of the small boxes and the foil's wrinkles.
Metres, the app's axes for a satellite: the long axis is Z with the imager's end on +Z (Earth), the wings come out of the +/-X faces at the +Z end and lie in the X-Y plane;
because they open about the top edges with the stowed outer face turning up, the cells face +Z (the renders show them on the imager's side), not +Y as on most wings.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "iride-eaglet"

SILVER = "#C9CDD2"   # the aluminium rails, end plates and hinges
PLATE = "#A7ACB3"    # the bare side plates, a shade darker
FOIL = "#2C2E33"     # black crinkled foil on the +/-X faces
CELL = "#141A2A"
GAPC = "#2E2A2A"     # the board between the cells
COPPER = "#B8692F"   # the panels' traces and edges
BACK = "#3A3C41"     # panel backs and the flap
WHITE = "#E4E6E8"    # star trackers
BLUE = "#2F5FB0"
DARK = "#1B1D21"
ROD = "#8E949C"
RING = "#62676E"

BX, BY, BZ = 0.226, 0.226, 0.454   # 16U: 2 x 2 x 4 units
PL, PW, GAP = 0.448, 0.214, 0.006  # one panel: along X, across Y
ZT, ZB = BZ / 2, -BZ / 2


def body(m):
    # black foil on the two wing faces (+/-X), bare plates on +/-Y; each fills only the two bays between the corner rails, the end frames and the
    # middle frame, so that no rail face lies over (within 3 mm of) a foil or plate face: depth fights
    r = 0.008
    bw, bz = BX - 4 * r, ZT - 2 * r - 0.004       # bay width (between the corner rails), bay length (middle frame to end frame)
    for i, zc in enumerate((0.004 + bz / 2, -0.004 - bz / 2)):
        m.add("foil", "foil", FOIL, lib.box((0, 0, zc), (BX - 0.004, bw, bz), crinkle=0.005, seed=5 + i, div=0.028, faces="xX"))
        m.add("side-plates", "body", PLATE, lib.box((0, 0, zc), (bw, BY - 0.002, bz), faces="yY"))
    # corner rails and the two end frames
    rails = [lib.box((sx * (BX / 2 - r), sy * (BY / 2 - r), 0), (2 * r, 2 * r, BZ)) for sx in (-1, 1) for sy in (-1, 1)]
    for z in (ZT - r, ZB + r, 0.0):
        h = 2 * r if z != 0.0 else 0.008
        rails += [lib.box((0, s * (BY / 2 - r), z), (BX, 2 * r, h)) for s in (-1, 1)]
        rails += [lib.box((s * (BX / 2 - r), 0, z), (2 * r, BY, h)) for s in (-1, 1)]
    m.add("rails", "body", SILVER, lib.merge(rails))
    # seams on the side plates (the photographs show them split in panels): strips standing 4 mm out of the plate, no face on the plate's plane
    seams = []
    for s in (-1, 1):
        for z in (-0.11, 0.11):
            seams.append(lib.box((0, s * (BY / 2 + 0.001), z), (bw - 0.004, 0.004, 0.004), faces="xXzZ" + ("Y" if s > 0 else "y")))
    m.add("seams", "body", RING, lib.merge(seams))
    # top and bottom plates
    m.add("end-plates", "body", SILVER, lib.box((0, 0, 0), (BX, BY, BZ + 0.004), faces="zZ"))


def imager(m):
    """The imager's lid on +Z: a short silver drum with a dark aperture ring and a black mouth."""
    z0 = ZT + 0.002
    # the drum's top is one plane cut into a silver rim, the dark ring and the mouth (no disc lies over a cap)
    zt = z0 + 0.04
    m.add("imager-drum", "body", SILVER, lib.merge([lib.frustum((0, 0, z0), (0, 0, zt), 0.085, 0.085, 28, open_top=True),
                                                    lib.disc((0, 0, zt), (0, 0, 1), 0.085, 28, r_in=0.08)]))
    m.add("imager-ring", "body", DARK, lib.disc((0, 0, zt), (0, 0, 1), 0.08, 28, r_in=0.05))
    m.add("imager-mouth", "body", "#0C0D10", lib.disc((0, 0, zt), (0, 0, 1), 0.05, 28))
    # a raised flange around the drum and four bolt lugs
    lugs = [lib.box((0.095 * math.cos(a), 0.095 * math.sin(a), z0 + 0.006), (0.02, 0.02, 0.012), lib.rot((0, 0, 1), math.degrees(a)))
            for a in (math.pi / 4, 3 * math.pi / 4, 5 * math.pi / 4, 7 * math.pi / 4)]
    m.add("imager-lugs", "body", PLATE, lib.merge(lugs))


def sep_ring(m):
    """The dispenser interface on -Z: a dark ring with a silver lip."""
    m.add("sep-ring", "body", RING, lib.frustum((0, 0, ZB - 0.002), (0, 0, ZB - 0.03), 0.1, 0.1, 28, open_top=True))  # the face below closes it
    m.add("sep-lip", "body", SILVER, lib.torus((0, 0, ZB - 0.03), (0, 0, 1), 0.1, 0.005, 28, 5))
    m.add("sep-face", "body", DARK, lib.disc((0, 0, ZB - 0.0305), (0, 0, -1), 0.098, 28))


def wings(m):
    """Two wings of two panels, opened flat from the top edges of the +/-X faces, cells up (+Z)."""
    z = ZT - 0.004
    hinges = []
    for sgn in (-1, 1):
        for k in range(2):
            xc = sgn * (BX / 2 + GAP + PL / 2 + k * (PL + GAP))
            c = V(xc, 0, z)
            # u = X (length), v = Y so that n = u x v = +Z
            for role, col, mesh in lib.cell_panel(c, (1, 0, 0), (0, 1, 0), PL, PW, (9, 5), 0.0035, GAPC, cell_col=CELL, thick=0.006, back_col=BACK, border=0.012, flush=True):
                m.add("panel", role, col, mesh)
            # the copper-coloured edge of the board, all round
            # it rises 5 mm from the cell face (bottom face left out; its sides start where the board's sides end, so none overlaps: depth fights)
            e, t, h = 0.006, 0.0055, 0.005
            edge = [lib.box(c + V(0, s * (PW / 2 - e / 2), t), (PL, e, h), faces="xXyYZ") for s in (-1, 1)] + [lib.box(c + V(s * (PL / 2 - e / 2), 0, t), (e, PW, h), faces="xXyYZ") for s in (-1, 1)]
            m.add("panel-edge", "body", COPPER, lib.merge(edge))
            # copper traces across the panel, as the stowed panels show (an L-shaped run and a cross run)
            tr = [lib.box(c + V(0.05 * sgn, 0.031, 0.005), (PL * 0.62, 0.004, 0.004), faces="xXyYZ"),
                  lib.box(c + V(-0.12 * sgn, -0.06, 0.005), (0.004, 0.08, 0.004), faces="xXyYZ")]
            m.add("traces", "body", COPPER, lib.merge(tr))
            xh = sgn * (BX / 2 + GAP / 2 + k * (PL + GAP))
            for y in (-0.07, 0.07):
                hinges.append(lib.box((xh, y, z), (0.026, 0.026, 0.024)))  # top 4 mm over the copper edge, sides 4 mm past its ends
    m.add("hinges", "body", SILVER, lib.merge(hinges))


def side_kit(m):
    """+Y: two star trackers near the top with white baffles, a blue round sensor, small black boxes. -Y: the rod fitting, a handle slot and boxes."""
    y = BY / 2
    st = []
    for x in (-0.05, 0.045):
        st.append(lib.box((x, y + 0.02, ZT - 0.05), (0.04, 0.04, 0.045)))
        st.append(lib.frustum((x, y + 0.03, ZT - 0.028), (x, y + 0.05, ZT + 0.015), 0.014, 0.019, 12, open_top=True))
    m.add("star-trackers", "body", WHITE, lib.merge(st))
    m.add("sensor", "body", BLUE, lib.frustum((0.0, y, 0.0), (0.0, y + 0.012, 0.0), 0.022, 0.02, 18))
    m.add("sensor-eye", "body", DARK, lib.frustum((0.0, y + 0.008, 0.0), (0.0, y + 0.016, 0.0), 0.01, 0.01, 12))  # 4 mm proud of the sensor's top
    boxes = [lib.box((0.06, y + 0.008, -0.12), (0.05, 0.016, 0.035)), lib.box((-0.06, y + 0.006, -0.15), (0.035, 0.012, 0.05)),
             lib.box((-0.07, -BY / 2 - 0.008, ZT - 0.06), (0.04, 0.016, 0.03)), lib.box((-0.07, -BY / 2 - 0.008, ZT - 0.1), (0.03, 0.016, 0.025)),
             lib.box((0.05, -BY / 2 - 0.003, 0.02), (0.06, 0.006, 0.01))]  # the handle slot
    m.add("boxes", "body", DARK, lib.merge(boxes))
    # connectors and red-capped test ports low on +Y (the photographs show red caps there)
    m.add("ports", "body", "#B83A2E", lib.merge([lib.frustum((x, y, ZB + 0.05), (x, y + 0.012, ZB + 0.05), 0.006, 0.006, 8) for x in (-0.03, 0.0, 0.03)]))


def rods(m):
    """Four AIS rods from a fitting low on the -Y face, two nearly level, two sloping toward -Z."""
    y = -BY / 2
    p0 = V(0.0, y - 0.012, -0.05)
    m.add("rod-fitting", "body", SILVER, lib.box(p0 + V(0, 0.004, 0), (0.06, 0.016, 0.03)))
    spec = ((180, 8), (0, -6), (200, -40), (-20, -44))  # azimuth in the X-Y plane about the fitting (0 = +X), elevation toward +Z, degrees
    out = []
    for az, el in spec:
        a, e = math.radians(az), math.radians(el)
        d = V(math.cos(a) * math.cos(e), -0.25 * abs(math.sin(a)) - 0.12, math.sin(e))
        d = d / np.linalg.norm(d)
        out.append(lib.rod(p0, p0 + d * 0.75, 0.0022, 5))
    m.add("ais-rods", "body", ROD, lib.merge(out))


def flap(m):
    """A dark flap opened sideways at the bottom of the body, hinged on the -X/-Y edge and standing out along -X (OHB's render shows it; its purpose is not published)."""
    x0, y0 = -BX / 2, -BY / 2 + 0.006
    c = V(x0 - 0.105, y0, ZB + 0.11)
    m.add("flap", "body", BACK, lib.box(c, (0.2, 0.008, 0.17)))
    m.add("flap-ribs", "body", RING, lib.merge([lib.box(c + V(dx, -0.006, 0), (0.008, 0.006, 0.15)) for dx in (-0.04, 0.03)] +
                                              [lib.box(c + V(-0.03, -0.006, 0.035), (0.05, 0.008, 0.03))]))
    m.add("flap-hinge", "body", SILVER, lib.rod((x0, y0, ZB + 0.03), (x0, y0, ZB + 0.19), 0.005, 6))


def build():
    m = Model("iride_eaglet")
    body(m)
    imager(m)
    sep_ring(m)
    wings(m)
    side_kit(m)
    rods(m)
    flap(m)
    return m
