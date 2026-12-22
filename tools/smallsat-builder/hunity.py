"""HUNITY (NMHH-1; smallsat batch 10, brief 6, 22 Dec 2026): the 3P PocketQube of the Budapest University of Technology and Economics (BME, Hungary),
launched 28 Nov 2025 on Alba Orbital's Flight 10 (GCAT 'PocketQube 3P', 'Box+3 pan'), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT HUNITY (written down before building, read off BME's CAD view and the flight-unit photographs):
  1. a 5 x 5 x 17.8 cm PocketQube stick of dark-blue printed-circuit-board walls on a wider PocketQube backplate, silver hinge clips along its long edges;
  2. two deployed solar wings of two hinged board panels each, black cells four along a panel; one wing opens level with the top face, the other level
     with the bottom face, on the opposite side, so the craft reads as a stepped 'Z' from the end;
  3. a third panel that carries no cells: the experiment boards (green, purple, gold, purple, red, side by side) on a long board that stands up at an
     angle from the top face's other long edge;
  4. thin UHF wire antennas splayed out of the backplate end.
Pictures, looked at only (nothing traced, nothing shipped): BME's HUNITY page (gnd.bme.hu/hunity, read 22 Dec 2026): the 3D model ('hunity3d.png',
deployed, blue boards) and the gallery photographs 'hunity_mass_measurement.jpg' (the flight unit stowed on a scale: the board panel with its five
coloured experiment boards on top, cell panels beneath, silver hinge clips) and 'hunity_on_shaking_bench.jpg'; Alba Orbital's 'BME HUNITY' page
render ('HUNITY.png', the same deployed shape in green). All BME / Alba Orbital, all rights reserved.
Sizes: 178 x 50 x 50 mm is Alba Orbital's page and BME's '5x5x15 cm' 3P (read 22 Dec 2026); 0.75 kg and a 0.4 m span are GCAT (J. McDowell, read 22 Dec
2026); the 868 g on the scale in BME's photograph is the flight unit's mass.
WHAT IS OURS: the panels' width (each 50 mm, one PocketQube face; two per wing as the CAD shows), the board panel's 55-degree angle, the cell count (four a
panel, from the stowed photograph's side), the backplate's 70 mm width and 1.6 mm board, the antennas' count (four), length (0.165 m, a quarter wave at the
437 MHz downlink) and splay, every small part's size.
Metres, the app's axes: the long axis Z (the backplate end -Z, the antennas there; the other end +Z), wings out of +/-X in the X-Z plane, cells +Y.
FITS: HUNITY (66670) only. Does NOT fit BME's earlier PocketQubes (SMOG-P, ATL-1, SMOG-1, MRC-100: 1P to 3P, body-mounted cells, other antennas).
"""
import math
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "hunity"

PCB = "#23408E"        # dark-blue boards
CELL = "#141519"       # black cells
CLIP = "#B9BDC2"       # silver hinge clips
WIRE = "#C8CCD0"
COLS = ["#2E7D5B", "#6A3C8C", "#C4A65A", "#5E3A86", "#B8352E"]  # the five experiment boards
BACK = "#2A3442"       # backplate
CHIP = "#202226"

BX, BY, BZ = 0.050, 0.050, 0.178
PW, PT = 0.050, 0.0016          # panel width, board thickness
GAP = 0.003


def body(m):
    m.add("walls", "body", PCB, lib.box((0, 0, 0), (BX, BY, BZ), faces="xXzZ"))
    # the top face: board with four cells (flush)
    cells, gaps = lib.tiled_face(V(0, BY / 2, 0), V(0, 0, 1), V(1, 0, 0), BZ, BX, (4, 1), 0.004, border=0.005)
    m.add("top-cells", "solar-panel", CELL, cells)
    m.add("top-board", "body", PCB, gaps)
    # the backplate (bottom, -Y): wider than the stick, 1.6 mm board plus the stick's own bottom face
    m.add("backplate", "body", BACK, lib.box((0, -BY / 2 - 0.0008, 0), (0.070, 0.0016, BZ)))
    # chips and connectors on the walls, 4 mm proud
    parts = [lib.box((s * (BX / 2 + 0.002), 0.004, z), (0.004, 0.014, 0.012)) for s in (-1, 1) for z in (-0.05, 0.02, 0.06)]
    parts += [lib.box((0, 0.006, BZ / 2 + 0.002), (0.018, 0.014, 0.004)), lib.box((0.012, -0.012, -BZ / 2 - 0.002), (0.010, 0.010, 0.004))]
    m.add("chips", "body", CHIP, lib.merge(parts))
    # hinge clips along the long edges (the silver brackets of the photographs)
    clips = []
    for x, y in ((-BX / 2, BY / 2), (BX / 2, BY / 2), (BX / 2, -BY / 2)):
        for z in (-0.07, 0.0, 0.07):
            clips.append(lib.box((x, y, z), (0.010, 0.010, 0.016)))  # every face 5 mm off the edge's two planes
    m.add("clips", "body", CLIP, lib.merge(clips))


def wing(m, side, y):
    """Two hinged panels out of the side `side` (+1/-1 in X), in the plane y (cells +Y)."""
    for k in range(2):
        xc = side * (BX / 2 + GAP + PW / 2 + k * (PW + GAP))
        for role, col, mesh in lib.cell_panel((xc, y, 0), (0, 0, 1), (1, 0, 0), BZ - 0.004, PW, (4, 1), 0.003, PCB, cell_col=CELL, thick=PT, back_col=PCB,
                                              border=0.004, flush=True):
            m.add("panel", role, col, mesh)
        xh = side * (BX / 2 + GAP + PW + GAP / 2)
        m.add("panel-hinge", "body", CLIP, lib.merge([lib.box((xh, y, z), (0.008, 0.010, 0.012)) for z in (-0.06, 0.06)]))


def board_panel(m):
    """The experiment board: hinged at the top face's +X edge, standing out at 55 degrees above level; five coloured boards on its upper face."""
    a = math.radians(55)
    d = V(math.cos(a), math.sin(a), 0)          # across the panel, away from the hinge
    nrm = V(-math.sin(a), math.cos(a), 0)       # the panel's upper face
    root = V(BX / 2 + 0.002, BY / 2 + 0.002, 0)
    c = root + d * (PW / 2 + 0.003)
    import numpy as np
    R = np.column_stack([V(0, 0, 1), d, nrm])
    m.add("board", "body", PCB, lib.box(c, (BZ - 0.004, PW, PT), R, faces="xXyYz"))
    # its upper face cut into five boards and the blue between them (flush)
    w = (BZ - 0.004 - 0.006 * 6) / 5
    pieces, gaps = [], []
    z = -(BZ - 0.004) / 2
    zs = [z, z + 0.006]
    for i in range(5):
        zs += [zs[-1] + w, zs[-1] + w + 0.006]
    for i in range(len(zs) - 1):
        z0, z1 = zs[i], zs[i + 1]
        q = lib.grid(c + nrm * (PT / 2) + V(0, 0, (z0 + z1) / 2), V(0, 0, 1), d, z1 - z0, PW - 0.004)
        if i % 2 == 1:
            m.add("exp-board", "body", COLS[i // 2], q)
        else:
            gaps.append(q)
    m.add("board-gaps", "body", PCB, lib.merge(gaps))
    # chips on the boards (4 mm proud) and a copper block at the far end, as the photograph shows
    chips = [lib.box(c + nrm * (PT / 2 + 0.004) + V(0, 0, -0.07 + 0.035 * i) + d * 0.006 * (1 if i % 2 else -1), (0.012, 0.010, 0.004), R) for i in range(5)]
    m.add("exp-chips", "body", CHIP, lib.merge(chips))
    m.add("board-hinge", "body", CLIP, lib.merge([lib.box(root + V(0, 0, z), (0.008, 0.008, 0.014)) for z in (-0.05, 0.05)]))


def antennas(m):
    """Four thin wires splayed out of the backplate end (-Z)."""
    z0 = -BZ / 2 - 0.002
    rods = []
    for k in range(4):
        az = math.radians(45 + 90 * k)
        d = lib.unit(V(math.cos(az), math.sin(az), -0.55))
        p = V(0.018 * math.cos(az), 0.018 * math.sin(az), z0)
        rods.append(lib.rod(p, p + d * 0.165, 0.0009, 4))
    m.add("uhf-wires", "body", WIRE, lib.merge(rods))
    m.add("wire-roots", "body", CHIP, lib.merge([lib.frustum(V(0.018 * math.cos(math.radians(45 + 90 * k)), 0.018 * math.sin(math.radians(45 + 90 * k)), z0 + 0.002),
                                                             V(0.018 * math.cos(math.radians(45 + 90 * k)), 0.018 * math.sin(math.radians(45 + 90 * k)), z0 - 0.004), 0.003, 0.003, 8) for k in range(4)]))


def build():
    m = Model("hunity")
    body(m)
    wing(m, -1, BY / 2 - PT / 2)      # level with the top face (its cells 0 mm off the top face's plane but beside it, never over it)
    wing(m, 1, -BY / 2 + 0.009)   # level with the bottom, above the backplate's edge
    board_panel(m)
    antennas(m)
    return m
