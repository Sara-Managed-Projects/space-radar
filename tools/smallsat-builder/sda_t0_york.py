"""SDA Tranche 0 Transport Layer, York Space Systems (catalogue: CHECKMATE 1-8 and 10, 2023-050 and 2023-133; smallsat batch, 21 Dec 2026): the nine York-built Transport
Layer satellites that flew for the Space Development Agency (five A-class optical mesh nodes and three B-class with Link 16 on 2 Apr 2023, one more B-class on 2 Sep 2023;
the tenth, an A-class, stayed on the ground as SDA's testbed), on York's S-CLASS bus. On the part library of tools/stage-builder/lib.py.

ILLUSTRATIVE: no deployed picture of the T0 craft itself has been published that we found, so this is an honest form from the bus family's published numbers and York's own
pictures of the S-CLASS bus and of a stowed T0 unit; it is not photo-matched.
WHAT MAKES IT A YORK S-CLASS T0 SATELLITE (read off York's pictures before building):
  1. a square-section upright box, 24 in (0.61 m) across, its lower (bus) section a black frame with a grey centre plate on the faces and two angled star trackers
     (York's S-CLASS / LX-CLASS comparison render; York's platform close-up photograph shows a star tracker in red anodised metal);
  2. an upper payload section wrapped in silver foil with braided white harness, and a laser terminal on a bracket with a round aperture (York's on-orbit camera frame of a T0 unit, Sep 2024);
  3. two single solar panels, each stowed flat against a side face, gold/copper frame, a dark grid of cells (York's 'final delivery' photograph of a stowed T0 unit;
     the black panel face with a gold-brown frame in York's Falcon 9 deployment camera frame of 2 Apr 2023);
  4. a launch interface plate and ring at the bottom end.
Sizes: the 24 x 24 in stowed cross-section is York's platform page (S-CLASS: 'stowed minimum volume 24" x 24" x LV-dependent', 85 kg+ payload, 500 W peak); body length 1.0 m, span
2.0 m and mass 300 kg are GCAT (McDowell, 2026-12-20). SDA (via its Tranche 0 performers chart) gives two optical terminals per Transport satellite; York's terminals were Tesat's.
WHAT IS OURS: the split between bus and payload sections, the terminals' shape and places, the antennas on the top end, the panel's cell grid, the yoke, and the colours of the
payload foil (the camera frame is filtered pink; we draw it silver).
Metres, the app's axes for a satellite: the long axis is Z with the payload end (terminals, Link 16 and S-band antennas) on +Z as the Earth end, the wings out of the +/-X faces,
cells facing +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "sda-t0-york"

FRAME = "#1F2125"      # black anodised frame and side panels
PLATE = "#8D9399"      # grey centre plates of the bus faces
FOIL = "#C8CCD2"       # silver MLI on the payload section
DECK = "#6E747B"
SILVER = "#B5BBC3"
DARK = "#121417"       # apertures, baffles
RED = "#A8322E"        # the star trackers' anodised hoods
GOLD = "#B98A45"       # the panels' frame
CELL = "#1A2340"
BACK = "#3A3D44"
WHITE = "#E8EAEC"      # harness braid, antenna radomes
PCB = "#5D6B3E"        # the interface board at the bottom end

S, BZ = 0.61, 1.00
ZS = 0.0               # bus below, payload above
PX, PZ = 0.65, 0.90    # one panel: along X, along Z
ZW = -0.04             # panel centre line


def bus(m):
    z0, z1 = -BZ / 2, ZS
    h, zc = z1 - z0, (z0 + z1) / 2
    m.add("bus-walls", "body", FRAME, lib.box((0, 0, zc), (S - 0.01, S - 0.01, h)))
    # grey centre plates on the four faces (on the +/-X faces they sit behind the panel hinges)
    plates = []
    for n in ((1, 0, 0), (-1, 0, 0), (0, 1, 0), (0, -1, 0)):
        n = V(*n)
        R = np.column_stack([np.cross(V(0, 0, 1), n), V(0, 0, 1), n])
        plates.append(lib.box(n * (S / 2 - 0.002) + V(0, 0, zc - 0.03), (0.3, h - 0.12, 0.01), R))
    m.add("bus-plates", "body", PLATE, lib.merge(plates))
    # the frame: corner posts and edge rails standing proud
    posts = [lib.box((sx * S / 2, sy * S / 2, 0), (0.035, 0.035, BZ)) for sx in (-1, 1) for sy in (-1, 1)]
    rails = [lib.box((0, sy * S / 2, z), (S, 0.03, 0.03)) for sy in (-1, 1) for z in (z0 + 0.015, z1, BZ / 2 - 0.015)]
    rails += [lib.box((sx * S / 2, 0, z), (0.03, S, 0.03)) for sx in (-1, 1) for z in (z0 + 0.015, z1, BZ / 2 - 0.015)]
    m.add("frame", "body", FRAME, lib.merge(posts + rails))
    # two star trackers on the -Y face, angled down and out, with red hoods
    trk, hood = [], []
    for sx in (-1, 1):
        p = V(sx * 0.2, -S / 2 - 0.01, z0 + 0.17)
        d = V(sx * 0.45, -0.75, -0.45)
        d = d / np.linalg.norm(d)
        trk.append(lib.box(p + V(0, 0.0, 0), (0.08, 0.04, 0.08)))
        trk.append(lib.frustum(p, p + d * 0.07, 0.03, 0.03, 12))
        hood.append(lib.frustum(p + d * 0.07, p + d * 0.13, 0.034, 0.042, 12))
    m.add("trackers", "body", SILVER, lib.merge(trk))
    m.add("tracker-hoods", "body", RED, lib.merge(hood))
    # the bottom end: interface board, separation ring, a thruster
    m.add("board", "body", PCB, lib.box((0, 0, z0 - 0.012), (S - 0.04, S - 0.04, 0.024)))
    m.add("sep-ring", "body", SILVER, lib.frustum((0, 0, z0 - 0.024), (0, 0, z0 - 0.05), 0.17, 0.17, 24))
    m.add("thruster", "body", DARK, lib.frustum((0.2, 0.2, z0 - 0.024), (0.2, 0.2, z0 - 0.07), 0.018, 0.03, 12))


def payload(m):
    z0, z1 = ZS, BZ / 2
    h, zc = z1 - z0, (z0 + z1) / 2
    m.add("payload-foil", "foil", FOIL, lib.box((0, 0, zc), (S - 0.03, S - 0.03, h - 0.02), crinkle=0.008, seed=17, div=0.06))
    # white braided harness running up the +Y face
    m.add("harness", "body", WHITE, lib.merge([lib.rod((0.12, S / 2 - 0.002, z0 + 0.03), (0.06, S / 2 - 0.002, z1 - 0.03), 0.012, 6),
                                                lib.rod((0.16, S / 2 - 0.002, z0 + 0.03), (0.1, S / 2 - 0.002, z1 - 0.03), 0.009, 6)]))
    zt = BZ / 2
    m.add("top-deck", "body", DECK, lib.box((0, 0, zt + 0.006), (S - 0.02, S - 0.02, 0.012)))
    # two laser terminals: a silver housing with a square front plate and a round aperture, on two corners, looking out over +Y and -Y
    for sx, sy in ((1, 1), (-1, -1)):
        base = V(sx * 0.15, sy * 0.13, zt + 0.012)
        out = V(0, sy, 0)
        Rm = np.column_stack([V(1, 0, 0), V(0, 1, 0), V(0, 0, 1)])
        m.add("oct-body", "body", SILVER, lib.merge([lib.box(base + V(0, 0, 0.09), (0.15, 0.16, 0.18), Rm),
                                                     lib.box(base + out * 0.085 + V(0, 0, 0.11), (0.15, 0.012, 0.15))]))
        m.add("oct-foil", "foil", FOIL, lib.frustum(base + V(0, 0, 0.18), base + V(0, 0, 0.24), 0.065, 0.06, 16))
        # a short dark lens barrel from inside the front plate to 4 mm proud of it (a disc 1 mm over the plate fought it)
        m.add("oct-aperture", "body", DARK, lib.frustum(base + out * 0.086 + V(0, 0, 0.11), base + out * 0.095 + V(0, 0, 0.11), 0.045, 0.045, 18))
    # Link 16 (B-class) and S-band: a white blade antenna and two white patches; a GPS puck
    m.add("radomes", "body", WHITE, lib.merge([lib.box((-0.15, 0.17, zt + 0.07), (0.1, 0.012, 0.12)),
                                                lib.box((0.17, -0.16, zt + 0.018), (0.09, 0.09, 0.012)),
                                                # the GPS puck, drawn top down without its foot (that sat on the deck under the terminal's foot)
                                                lib.frustum((-0.17, -0.18, zt + 0.03), (-0.17, -0.18, zt + 0.012), 0.03, 0.035, 12, open_top=True)]))


def wings(m):
    """One panel a side, hinged off the +/-X face on a short yoke; cells face +Y."""
    for sgn in (-1, 1):
        x0 = sgn * S / 2
        root = x0 + sgn * 0.06
        m.add("yoke", "body", SILVER, lib.merge([lib.rod((x0, 0, ZW + dz), (root, 0, ZW + dz), 0.011, 6) for dz in (-0.3, 0.3)] +
                                                 [lib.box((root, 0, ZW + dz), (0.03, 0.04, 0.06)) for dz in (-0.3, 0.3)]))
        c = V(root + sgn * PX / 2, 0, ZW)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PZ, PX, (10, 5), 0.008, GOLD, cell_col=CELL, thick=0.025, back_col=BACK, border=0.025, flush=True):
            m.add("panel", role, col, mesh)
        m.add("pads", "body", GOLD, lib.merge([lib.box(c + V(sgn * dx, 0.018, dz), (0.05, 0.006, 0.05)) for dx, dz in ((-0.2, 0.3), (0.2, -0.3), (0.0, 0.0))]))


def build():
    m = Model("sda_t0_york")
    bus(m)
    payload(m)
    wings(m)
    return m
