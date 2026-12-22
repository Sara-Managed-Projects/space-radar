"""SSOT / FASat-Charlie (smallsat batch, 22 Dec 2026): Chile's Earth-observation satellite (Sistema Satelital para la Observacion de la
Tierra), built by EADS Astrium on its AstroSat-100 version of the CNES Myriade bus with a NAOMI telescope, for the Fuerza Aerea de Chile
(NORAD 38011, 2011-076E, launched 17 Dec 2011 on Soyuz-ST-A / Fregat from Kourou with Pleiades 1A), on the part library of
tools/stage-builder/lib.py.

ILLUSTRATIVE FORM, PARTLY PHOTO-MATCHED. One photograph of the craft could be looked at: 'SSOT Chile.jpg' (Agencia Chilena del Espacio,
Wikimedia Commons, CC0, https://commons.wikimedia.org/wiki/File:SSOT_Chile.jpg), taken during integration: the box bus with a white side
panel (an orange square on it, gold foil at its upper corners, rows of fasteners) and, standing on top of it on gold-coloured struts,
the NAOMI telescope wrapped in black MLI. No picture of the deployed craft (its solar arrays) was found that may be looked at (Airbus's
SSOT page shows portfolio art of other craft only), so the arrays are drawn from the bus family, not from SSOT.
NAME (for the label): 'an AstroSat-100 Earth-imaging microsatellite'.
WHAT MAKES IT SSOT (what the photograph shows): a compact box bus about as wide as a person's shoulders, white side panels with fasteners
and a square orange patch, gold foil at the top; the black-wrapped NAOMI telescope standing on struts on the Earth side.
Sizes and facts: 116 kg, Myriade bus, maker Astrium, 'Box + Pan', 0.6 m long, 1.0 m across, 1.0 m span (the last three flagged '?'): GCAT
satcat.tsv row S38011 (read 22 Dec 2026). The NAOMI camera is under 20 kg (13 kg camera, 5.5 kg electronics) and a Korsch telescope:
SPIE 10566, 105660J, 'NAOMI instrument: a product line of compact and versatile cameras' (abstract page read 22 Dec 2026). Myriade is a
130-200 kg microsatellite range with up to 100 kg of payload: CNES 'Myriade en details' (cnes.fr, read 22 Dec 2026).
WHAT IS OURS: the bus at 0.60 x 0.60 x 0.55 m (scaled from the people in the photograph), the telescope's size (0.28 m across, 0.36 m
tall) and its struts, and ALL of the solar arrays: two single panels, 0.50 x 0.55 m, out of the +/-X faces (span 1.6 m, more than
GCAT's flagged 1.0 m). Colours: white panels and gold foil as photographed, dark-blue cells.
Metres, the app's axes: the telescope on the Earth face (+Z), wings out of +/-X, cells +Y.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "ssot"
KIND = "illustrative"
NAME = "an AstroSat-100 Earth-imaging microsatellite"

WHITE = "#E2E3E0"     # side panels
GOLD = "#C99B3D"      # foil
GOLD_D = "#B08A34"    # struts
ORANGE = "#D9782E"    # the square patch
BLACK = "#1B1C20"     # telescope MLI
DARK = "#2C2F35"
CELL = "#1B2550"
FRAME = "#3A3F48"
ALU = "#B4B8BD"

BX, BY, BZ = 0.60, 0.60, 0.55
PW, PL = 0.50, 0.55


def body(m):
    m.add("panels", "body", WHITE, lib.box((0, 0, 0), (BX, BY, BZ), faces="xXyY"))
    m.add("ends", "body", ALU, lib.box((0, 0, 0), (BX, BY, BZ), faces="Z"))
    # the anti-Earth face in gold foil, and gold foil wrapping the top 8 cm of the side panels (their own surfaces, 4 mm out)
    m.add("foil", "foil", GOLD, lib.box((0, 0, -BZ / 2 + 0.04), (BX + 0.008, BY + 0.008, 0.08 + 0.004), crinkle=0.004, seed=3, div=0.06,
                                         faces="xXyYz"))
    # the square orange patch on +Y and -Y (its own block, 4 mm proud)
    m.add("patch", "body", ORANGE, lib.merge([lib.box((0.04, s * (BY / 2 + 0.002), 0.06), (0.16, 0.008, 0.16)) for s in (-1, 1)]))
    # fastener rows (small heads 3 mm proud)
    heads = []
    for s in (-1, 1):
        for x in np.linspace(-0.24, 0.24, 7):
            for z in (-0.13, 0.22):
                heads.append(lib.frustum((x, s * BY / 2, z), (x, s * (BY / 2 + 0.005), z), 0.006, 0.006, 6))
    m.add("fasteners", "body", ALU, lib.merge(heads))


def telescope(m):
    z0 = BZ / 2
    m.add("platform", "body", DARK, lib.box((0, 0, z0 + 0.01), (0.42, 0.42, 0.02)))
    struts = []
    for k in range(6):
        a = math.radians(60 * k)
        b = math.radians(60 * k + 40)
        struts.append(lib.rod(V(0.19 * math.cos(a), 0.19 * math.sin(a), z0 + 0.02), V(0.15 * math.cos(b), 0.15 * math.sin(b), z0 + 0.12), 0.008, 6))
    m.add("struts", "body", GOLD_D, lib.merge(struts))
    m.add("naomi", "foil", BLACK, lib.lathe(V(0, 0, z0 + 0.1), (0, 0, 1), [(0, 0.0), (0.0, 0.15), (0.12, 0.15), (0.2, 0.14), (0.36, 0.14)], seg=20))
    m.add("naomi-mouth", "body", DARK, lib.frustum((0, 0, z0 + 0.46), (0, 0, z0 + 0.47), 0.14, 0.12, 20, caps=False))
    m.add("naomi-eye", "body", BLACK, lib.disc((0, 0, z0 + 0.44), (0, 0, 1), 0.12, 20))


def wings(m):
    for s in (-1, 1):
        xr = s * BX / 2
        m.add("hinge", "body", GOLD_D, lib.box((xr + s * 0.02, 0, -0.05), (0.04, 0.05, 0.08)))
        c = V(s * (BX / 2 + 0.05 + PW / 2), 0, -0.05)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), PL, PW, (10, 9), 0.004, FRAME, cell_col=CELL, thick=0.022,
                                              back_col=FRAME, border=0.014, flush=True):
            m.add("panel", role, col, mesh)
        m.add("yoke", "body", DARK, lib.rod(V(xr + s * 0.04, 0, -0.05), V(s * (BX / 2 + 0.05), 0, -0.05), 0.01, 6))


def antennas(m):
    # S-band patch caps on the anti-Earth face and a GPS patch, as small white parts
    caps = [lib.dome(V(x, y, -BZ / 2 - 0.004), 0.03, axis=(0, 0, -1), nlat=3, nlon=12, height=0.015) for x, y in ((0.18, 0.18), (-0.18, -0.18))]
    m.add("caps", "body", WHITE, lib.merge(caps))
    m.add("s-earth", "body", WHITE, lib.dome(V(0.24, -0.22, BZ / 2), 0.03, axis=(0, 0, 1), nlat=3, nlon=12, height=0.02))


def build():
    m = Model("ssot")
    body(m)
    telescope(m)
    wings(m)
    antennas(m)
    return m
