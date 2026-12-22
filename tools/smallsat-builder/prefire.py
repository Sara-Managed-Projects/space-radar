"""PREFIRE-1 and PREFIRE-2 (Polar Radiant Energy in the Far-InfraRed Experiment; NASA/JPL with the University of Wisconsin-Madison, buses by Blue Canyon
Technologies; smallsat batch, 22 Dec 2026): two identical 6U CubeSats launched on two Electron rockets in 2024 (PREFIRE-2 on 25 May, NORAD 59881;
PREFIRE-1 on 5 June, NORAD 59965), each carrying one TIRS thermal-infrared spectrometer. On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT PREFIRE (written down before building, read off JPL's photograph of a flight unit and JPL's two illustrations):
  1. a 6U box (one of its big faces as wide as two units) with a bare aluminium frame and plain silver-white faces, no cells on the body;
  2. two wings at ONE END of the box, each of two big panels as long as the box and as wide as its big face (they stow on the two big faces), hinged on
     the end face's long edges and swung out sideways, so the craft is a 'T' (the illustrations show a shallow V) with the box hanging off the middle;
  3. on each panel a 3 x 9 grid of tall, very dark (purple-black) cells with small gold tabs along the panel edges; the backs pale grey;
  4. at the wing end, the bus's end face: orange Kapton flex harness, connectors and the hinge blocks; at the far end the TIRS aperture.
References, looked at only (nothing traced, nothing shipped):
  - PIA26186 'PREFIRE CubeSat Image' (NASA/JPL-Caltech, photograph at Blue Canyon Technologies, 2024; NASA imagery, public domain in the US):
    https://photojournal.jpl.nasa.gov/catalog/PIA26186 -- one flight unit on a table, wings open, two aluminium handling frames on its end (ground equipment,
    not drawn). Panel layout (2 per wing, 3 x 9 cells), cell colour, gold tabs, the orange Kapton at the hinge end.
  - PIA25778 'PREFIRE Satellite Illustration' (NASA/JPL-Caltech, 2023, public domain): https://photojournal.jpl.nasa.gov/catalog/PIA25778 -- both craft in
    orbit, wings at one end of the box, pale panel backs.
  - PIA26185 (NASA/JPL-Caltech, 2024, public domain): artist's concept of one craft in orbit, same layout.
Sizes: the body is the CubeSat Design Specification rev. 14.1 (cubesat.org, 2022-02-09) 6U envelope, 100 x 226.3 x 366 mm, for 'two 6U CubeSats' (NASA
Small Satellite Missions blog, 'NASA's PREFIRE payload has deployed', 2024-05-25, https://www.nasa.gov/blogs/smallsatellites/2024/05/25/nasas-prefire-payload-has-deployed/,
read 2026-12-22). The panels are the size of the big face they stow on (0.366 x 0.2263 m), which the photograph's 3 x 9 cell grid and its panel-to-end-face
proportions agree with: span 1.56 m. GCAT (planet4589.org, read 2026-12-22) gives 10 kg, 0.3 x 0.2 m, but 'Box+sail' with a 12.7 m span: that row is ACS3's,
copied (PREFIRE has no sail); not used.
WHAT IS OURS: the wings' angle (straight out, 90 degrees from the box; the illustrations show a shallow V, which may be a pose), which end is the Earth end
(TIRS aperture on +Z, the wing end -Z), the aperture's size and the small fittings (a star-tracker baffle, two patch antennas, hinge blocks), the harness shapes.
Metres, the app's axes: TIRS aperture (Earth end) +Z, wings out of the -Z end along +/-X, cells facing -Z (the panels lie across the long axis, so they
cannot face +Y without lying along it, which the photograph rules out). One model fits both craft: they are identical.
"""
import math
import os
import sys

import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "prefire"

ALU = "#C3C7CC"        # bare aluminium frame and rails
SKIN = "#DADDE0"       # the silver-white faces
DARK = "#1C1E23"       # aperture, baffles, connectors
CELL = "#33295A"       # the purple-black cells
BOARD = "#7A7D86"      # the silver lines between cells (the photograph shows them bright)
BACK = "#B9BCC2"       # the panels' pale backs
GOLD = "#C9A24A"       # cell tabs, hinge pins
KAPTON = "#C9772F"     # the orange flex harness at the wing end
PATCH = "#D8D1BC"      # patch antenna radomes

BX, BY, BZ = 0.100, 0.2263, 0.366   # CDS 6U
PL, PW, PT = 0.366, 0.2263, 0.008   # one panel: along the span, across (along Y), thick
GAP = 0.006
RW = 0.0085


def body(m):
    # the frame inside the faces, four long rails at the corners and the two end plates
    m.add("core", "body", ALU, lib.box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.004)))
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", ALU, lib.merge(rails))
    # the side skins: one flush face each between the rails (2 mm proud of the core, inside the rails' outer faces)
    skins = []
    for s in (-1, 1):
        skins.append(lib.box((s * (BX / 2 - 0.003), 0, 0), (0.004, BY - 2 * RW, BZ - 0.03), faces="X" if s > 0 else "x"))
        skins.append(lib.box((0, s * (BY / 2 - 0.003), 0), (BX - 2 * RW, 0.004, BZ - 0.03), faces="Y" if s > 0 else "y"))
    m.add("skins", "body", SKIN, lib.merge(skins))
    # seams: thin aluminium ribs across the big faces every unit, standing 2 mm proud of the skin
    ribs = []
    for s in (-1, 1):
        for z in (-BZ / 6, BZ / 6):
            ribs.append(lib.box((s * (BX / 2 + 0.001), 0, z), (0.004, BY - 2 * RW, 0.006)))
        ribs.append(lib.box((0, s * (BY / 2 + 0.001), 0), (BX - 2 * RW, 0.004, 0.006)))
    m.add("ribs", "body", ALU, lib.merge(ribs))
    # end plates
    for s in (-1, 1):
        m.add("end-plate", "body", ALU, lib.box((0, 0, s * (BZ / 2 + 0.002)), (BX, BY, 0.004)))


def tirs(m):
    """The Earth end (+Z): the TIRS aperture, a dark square baffle, a radiator plate and a patch antenna."""
    z = BZ / 2 + 0.004
    m.add("tirs-collar", "body", ALU, lib.box((0, -0.035, z + 0.012), (0.07, 0.07, 0.024)))
    m.add("tirs-mouth", "body", DARK, lib.box((0, -0.035, z + 0.028), (0.05, 0.05, 0.004)))
    m.add("radiator", "body", SKIN, lib.box((0, 0.06, z + 0.003), (0.08, 0.08, 0.006)))
    m.add("patch-sband", "body", PATCH, lib.box((0, 0.06, z + 0.009), (0.045, 0.045, 0.006)))


def bus_end(m):
    """The wing end (-Z): the bus's end face with the orange Kapton flex, connectors, and a star-tracker baffle on the -Y face near it."""
    z = -BZ / 2 - 0.004
    flex = [lib.box((0, y, z - 0.003), (0.05, 0.03, 0.006)) for y in (-0.06, 0.02)]
    flex.append(lib.box((0.025, -0.02, z - 0.003), (0.012, 0.12, 0.006)))
    m.add("kapton", "body", KAPTON, lib.merge(flex))
    conn = [lib.box((-0.036, y, z - 0.008), (0.02, 0.03, 0.016)) for y in (-0.07, -0.01, 0.05)]
    m.add("connectors", "body", DARK, lib.merge(conn))
    # star tracker: a short black baffle on the -Y face near the bus end, looking out sideways
    a = V(0.0, -BY / 2 - 0.002, -BZ / 2 + 0.07)
    m.add("st-body", "body", ALU, lib.box(a + V(0, -0.012, 0), (0.05, 0.024, 0.05)))
    m.add("st-baffle", "body", DARK, lib.frustum(a + V(0, -0.024, 0), a + V(0, -0.06, 0), 0.018, 0.026, 16, caps=False))
    m.add("st-eye", "body", DARK, lib.disc(a + V(0, -0.04, 0), (0, -1, 0), 0.02, 14))
    # a GPS patch on the +Y face near the bus end
    m.add("patch-gps", "body", PATCH, lib.box((0, BY / 2 + 0.003, -BZ / 2 + 0.06), (0.04, 0.006, 0.04)))


def wings(m):
    """Two wings of two panels, hinged on the -Z end face's long edges (along Y), swung out along +/-X; cells -Z, pale backs +Z."""
    zc = -BZ / 2 - PT / 2 - 0.004
    for s in (-1, 1):
        tabs, hinges = [], []
        for k in range(2):
            xc = s * (BX / 2 + GAP + PL / 2 + k * (PL + GAP))
            c = V(xc, 0, zc)
            # u = X (span), v = Y so that u x v = +Z; we want cells on -Z: u = Y, v = X gives n = -Z
            for role, col, mesh in lib.cell_panel(c, (0, 1, 0), (1, 0, 0), PW, PL, (3, 9), 0.003, BOARD, cell_col=CELL, thick=PT, back_col=BACK, border=0.006, flush=True):
                m.add("panel", role, col, mesh)
            # gold tabs along the two long edges of the cell face
            for i in range(10):
                x = xc - PL / 2 + 0.012 + i * (PL - 0.024) / 9
                for y in (-PW / 2 + 0.003, PW / 2 - 0.003):
                    tabs.append(lib.box((x, y, zc - PT / 2 - 0.0025), (0.008, 0.004, 0.005)))  # 5 mm proud
            xh = s * (BX / 2 + GAP / 2 + k * (PL + GAP))
            for y in (-PW * 0.33, PW * 0.33):
                hinges.append(lib.box((xh, y, zc), (GAP + 0.012, 0.024, PT + 0.018)))  # 5 mm proud of both faces
        m.add("tabs", "body", GOLD, lib.merge(tabs))
        m.add("hinges", "body", DARK, lib.merge(hinges))


def build():
    m = Model("prefire")
    body(m)
    tirs(m)
    bus_end(m)
    wings(m)
    return m
