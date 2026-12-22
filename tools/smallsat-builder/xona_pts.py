"""Xona PTS-1 and PTS-2 (Pulsar Test Satellites; smallsat batch, 22 Dec 2026): the two LEO navigation (PNT) test satellites Xona Space
Systems built in-house at its Burlingame, California factory, launched 20 Oct 2026 on SpaceX's Bandwagon rideshare from Cape Canaveral
SLC-40 with four Aerospacelab-built Pulsar craft (NORAD 101137 PTS-1, 2026-237AC; 101126 PTS-2, 2026-237R), on the part library of
tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, NOT PHOTO-MATCHED. Xona has published no picture of the finished, deployed PTS craft that we could find: its factory
pages show the in-house satellite unfinished and from one side only. What that photograph shows is used (see below); everything else is a
form from GCAT's numbers.
NAME (for the label): 'a flat-panel LEO navigation test satellite with two solar wings'.
Pictures, looked at only (Xona Space Systems, all rights reserved; nothing traced, nothing shipped): the 'FCC AUTHORIZED' photograph on
xonaspace.com/news (framerusercontent.com image af3QwF7Iv9kWh25ZEFpRnIDV4.jpg, read 22 Dec 2026): the in-house craft on its handling
cart in the Burlingame factory, a flat rectangular structure with machined-aluminium bays, a stack of flat panels along one long face with
gold-coloured hinge/hold-down fittings, and a large round dished aluminium part on its broad face; and the Satellite Today photograph
'An Xona satellite ahead of the recent launch' (satellitetoday.com/wp-content/uploads/2026/10/Xona-satellite-copy.jpg, 23 Oct 2026):
an open structure with a ring of bolt holes and dark square plates, not used for the outer form.
Sizes and facts: GCAT satcat100k.tsv rows S101126 and S101137 (read 22 Dec 2026): 'Pulsar Test Sat 1/2', maker XONA, bus 'Pulsar T',
150 kg (flagged '?'), 140 kg dry, length 1.8 m, diameter 0.8 m, span 1.8 m, 'Box + panels'. Satellite Today, 23 Oct 2026 ('Xona Prepares
to Start Navigation Service in Beta...'): six Xona satellites on Bandwagon, four built by Aerospacelab, two built by Xona in-house.
WHAT IS OURS: nearly all of it: the flat body (0.80 x 0.90 x 0.26 m), the two wings of one panel each (0.46 m out, so the span is GCAT's
1.8 m, 0.86 m along Y), the round L-band antenna (0.46 m across) on the Earth face drawn after the round part of the factory photograph,
the separation ring on the anti-Earth face, the hinge fittings, the GNSS and S-band patches, the colours (machined aluminium, black
panels as photographed, dark cells).
Metres, the app's axes: the broad face with the round antenna is the Earth face (+Z), wings out of +/-X turned about X into the
X-Z plane so the cells face +Y (the app's convention, as head_1.py does).
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "xona-pts"
KIND = "illustrative"
NAME = "a flat-panel LEO navigation test satellite with two solar wings"

ALU = "#C3C8CE"       # machined aluminium
ALU_D = "#8F959D"
BLACK = "#1E2025"     # black closeout panels
GOLD = "#C59B45"      # hinge and hold-down fittings
CELL = "#1A2140"
FRAME = "#33373F"
WHITE = "#E4E4E0"

BX, BY, BZ = 0.80, 0.90, 0.26
PW = 0.46             # wing out from the body
PL = 0.86             # wing along Y


def body(m):
    # side walls machined aluminium, the two broad faces black closeout panels
    m.add("walls", "body", ALU, lib.box((0, 0, 0), (BX, BY, BZ), faces="xXyY"))
    m.add("broad", "body", BLACK, lib.box((0, 0, 0), (BX, BY, BZ), faces="zZ"))
    # an aluminium frame round the broad faces (4 mm proud)
    fr = []
    for z in (-BZ / 2 - 0.002, BZ / 2 + 0.002):
        for s in (-1, 1):
            fr.append(lib.box((s * (BX / 2 - 0.024), 0, z), (0.04, BY - 0.008, 0.008)))
            fr.append(lib.box((0, s * (BY / 2 - 0.024), z), (BX - 0.088, 0.04, 0.008)))
    m.add("frame", "body", ALU_D, lib.merge(fr))
    # raised ribs on the +/-X walls (the machined bays of the factory photograph)
    ribs = []
    for s in (-1, 1):
        for y in np.linspace(-0.3, 0.3, 4):
            ribs.append(lib.box((s * (BX / 2 + 0.005), y, 0), (0.01, 0.02, BZ - 0.03)))
    m.add("ribs", "body", ALU_D, lib.merge(ribs))


def earth_face(m):
    z = BZ / 2
    # the round L-band antenna: a shallow dish-like disc with a hub, after the round part in the factory photograph
    m.add("l-band", "body", ALU, lib.lathe(V(0, -0.05, z + 0.006), (0, 0, 1), [(0.0, 0.23), (0.02, 0.23), (0.035, 0.18), (0.04, 0.0)], seg=32))
    m.add("l-band-hub", "body", WHITE, lib.frustum((0, -0.05, z + 0.044), (0, -0.05, z + 0.06), 0.04, 0.03, 16))
    m.add("patches", "body", WHITE, lib.merge([lib.box((x, 0.36, z + 0.012), (0.07, 0.07, 0.012)) for x in (-0.28, 0.28)]))


def zenith(m):
    z = -BZ / 2
    m.add("sep-ring", "body", ALU_D, lib.frustum((0, 0, z - 0.004), (0, 0, z - 0.04), 0.19, 0.19, 28, caps=False))
    m.add("sep-ring-lip", "body", ALU, lib.disc((0, 0, z - 0.04), (0, 0, -1), 0.205, 28, r_in=0.17))
    m.add("gnss", "body", WHITE, lib.dome(V(0.3, 0.35, z - 0.004), 0.035, axis=(0, 0, -1), nlat=3, nlon=12, height=0.02))
    m.add("star-tracker", "body", BLACK, lib.frustum((-0.3, 0.33, z - 0.004), (-0.3, 0.33, z - 0.08), 0.035, 0.045, 12, caps=False))


def wings(m):
    """One panel per side, hinged to the +/-X walls, turned into the X-Z plane, cells +Y."""
    for s in (-1, 1):
        c = V(s * (BX / 2 + 0.05 + PW / 2), 0, 0)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (12, 7), 0.004, FRAME, cell_col=CELL, thick=0.02,
                                              back_col=FRAME, border=0.014, flush=True):
            m.add("panel", role, col, mesh)
        fit = [lib.box(V(s * (BX / 2 + 0.025), 0, dz), (0.05, 0.05, 0.05)) for dz in (-0.08, 0.08)]
        m.add("hinges", "body", GOLD, lib.merge(fit))


def build():
    m = Model("xona-pts")
    body(m)
    earth_face(m)
    zenith(m)
    wings(m)
    return m
