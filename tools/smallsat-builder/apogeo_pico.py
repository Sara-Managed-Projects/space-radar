"""Apogeo Space PiCo (smallsat batch 10, brief 6, 22 Dec 2026): the Italian 0.3U IoT picosatellites (PiCo-IoT, ASI Alcor programme; GCAT 'Cubesat 0.3U',
PICO-01A003 = 58326 and PICO-02A021 = 60538 and their sisters), on the part library of tools/stage-builder/lib.py.

WHAT MAKES IT AN APOGEO PICO (written down before building, read off the maker's pictures):
  1. a flat slab, a tenth of a CubeSat unit thick in the other two directions (10 x 10 x 3 cm), in a black anodised machined frame with square corner posts;
  2. two square solar panels that unfold from the slab's two opposite edges into one flat 30 x 10 cm strip: gold printed-circuit boards each carrying two
     big black clipped-corner cells, with pale blue tabs at the corners;
  3. a long thin tape dipole standing straight out of the slab's two other edges (the ASI render), a white square GNSS patch on a narrow side.
Pictures, looked at only (nothing traced, nothing shipped): Apogeo Space's '0.3U PICO' product page (apogeo.space/products/0-3u-pico, read 22 Dec 2026):
the two photographs of the bare black 0.3U frame ('0-3u-satellite.jpg', '0-3u-satellite1.jpg') and the photograph of an unfolded panel beside a satellite
('Apogeo-foto-sito-web1.jpg', gold board, two black cells, blue tabs, a Taoglas patch on the side); the ASI PiCo-IoT page's render of three PiCo craft
in orbit with their dipoles (asi.it, 'PICO-IOT-1.png'). All Apogeo Space / ASI, all rights reserved.
Sizes: '10x10x3 (folded), 30x10x3 (unfolded)' and a 0.2 kg payload are the product page's specification table (read 22 Dec 2026); GCAT (J. McDowell,
read 22 Dec 2026) gives 0.5 kg, 0.03 m long, 0.1 m across, 'Cubesat 0.3U'.
WHAT IS OURS: which face carries cells (both broad faces, as the panel photograph's board does; the slab's own faces are not shown in flight trim), the
dipole's length (two 0.17 m tapes, a quarter wave at the 435 MHz UHF band; the render crops them), the tape's side, the patch's place and size.
Metres, the app's axes: the slab's broad faces (cells) face +/-Y, the panels unfold out of the +/-X edges into the X-Z plane (cells +Y), the dipole runs
along Z (Earth end +Z).
FITS: every Apogeo 0.3U PiCo (the PICO-01x and PICO-02x series, 2023-2024 launches), including 58326 and 60538. Does NOT fit Apogeo's FEES (a 1U-class
demonstrator of 2021) or their 1U-16U platforms.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "apogeo-pico"

BLACK = "#1C1E22"      # anodised frame
BOARD = "#C29A4C"      # gold PCB
CELL = "#15171E"       # black cells
TAB = "#7FB6D6"        # pale blue corner tabs
TAPE = "#C9CDD2"       # tape dipole
WHITE = "#E4E5E2"      # GNSS patch
STEEL = "#8D939B"

BX, BY, BZ = 0.100, 0.030, 0.100   # the slab: X, thickness, Z
POST = 0.007                       # corner post
PW = 0.100                         # one panel, out along X
PT = 0.0016                        # panel board


def slab(m):
    # the frame core: its four thin faces black; the broad faces are boards cut into cells (flush); the corner posts stand 4 mm proud of them
    m.add("core", "body", BLACK, lib.box((0, 0, 0), (BX, BY, BZ), faces="xXzZ"))
    posts = [lib.box((sx * (BX / 2 - POST / 2), 0, sz * (BZ / 2 - POST / 2)), (POST + 0.001, BY + 0.008, POST + 0.001)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("posts", "body", BLACK, lib.merge(posts))
    for s in (-1, 1):
        # a broad face: board, two cells (u x v points out of the face)
        u, v, su, sv, n = (V(0, 0, 1), V(1, 0, 0), BZ, BX, (1, 2)) if s > 0 else (V(1, 0, 0), V(0, 0, 1), BX, BZ, (2, 1))
        cells, gaps = lib.tiled_face(V(0, s * BY / 2, 0), u, v, su, sv, n, 0.004, border=0.010)
        m.add("face-cells", "solar-panel", CELL, cells)
        m.add("face-board", "body", BOARD, gaps)
    # the GNSS patch on the -X narrow face, 5 mm proud
    m.add("gnss", "body", WHITE, lib.box((-BX / 2 - 0.0025, 0, 0.012), (0.005, 0.022, 0.025)))
    m.add("gnss-dot", "body", BLACK, lib.frustum((-BX / 2 - 0.005, 0, 0.012), (-BX / 2 - 0.0095, 0, 0.012), 0.004, 0.004, 10))


def panels(m):
    """Two panels hinged at the +Y edges of the +/-X sides, swung out flat: in the plane just above the +Y face, cells up (+Y)."""
    y = BY / 2 - PT / 2 + 0.0055   # their top face 5.5 mm above the slab's face plane, clear of it
    for s in (-1, 1):
        xc = s * (BX / 2 + 0.003 + PW / 2)
        for role, col, mesh in lib.cell_panel((xc, y, 0), (0, 0, 1), (1, 0, 0), BZ, PW, (1, 2), 0.004, BOARD, cell_col=CELL, thick=PT, back_col=BOARD,
                                              border=0.007, flush=True):
            m.add("panel", role, col, mesh)
        tabs = []
        for dz in (-1, 1):
            for dx in (-1, 1):
                q = V(xc + dx * (PW / 2 - 0.009), y + PT / 2, dz * (BZ / 2 - 0.009))
                tabs.append(lib.box(q + V(0, 0.004, 0), (0.010, 0.004, 0.010)))  # 2 mm off the board: its underside 3.6 mm from the board's back
        m.add("tabs", "body", TAB, lib.merge(tabs))
        # the hinge: a short barrel along Z at the slab's edge
        m.add("hinge", "body", STEEL, lib.merge([lib.rod((s * (BX / 2 + 0.002), BY / 2 + 0.003, z - 0.012), (s * (BX / 2 + 0.002), BY / 2 + 0.003, z + 0.012), 0.0025, 6)
                                                 for z in (-0.03, 0.03)]))


def dipole(m):
    """Two tape elements out of the +/-Z edges near the -X corner, as the render shows (one up, one down)."""
    x = -BX / 2 + 0.018
    for s in (-1, 1):
        z0 = s * (BZ / 2 + 0.003)
        m.add("tape-root", "body", STEEL, lib.box((x, 0, z0 + s * 0.003), (0.012, 0.008, 0.006)))
        m.add("tape", "body", TAPE, lib.box((x, 0, z0 + s * (0.006 + 0.085)), (0.006, 0.0008, 0.17)))


def build():
    m = Model("apogeo-pico")
    slab(m)
    panels(m)
    dipole(m)
    return m
