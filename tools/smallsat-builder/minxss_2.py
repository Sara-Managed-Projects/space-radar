"""MinXSS-2 (Miniature X-ray Solar Spectrometer 2; University of Colorado Boulder, LASP; smallsat batch, 22 Dec 2026): a 3U CubeSat launched on 3 Dec 2018
on SpaceX's SSO-A (Falcon 9), NORAD 43758, that measured the Sun's soft X-rays. On the part library of tools/stage-builder/lib.py.

WHAT MAKES IT MinXSS (written down before building, read off the team's photographs of the flight units and LASP's block diagram):
  1. a 3U box whose sun face carries a column of five body-mounted cells on green circuit board and, at one end, a silver aperture plate with the
     instruments' small openings (the X123 spectrometer's pinhole, the XP photometer, the four-quadrant SPS sun sensor);
  2. two deployed panels, each one unit wide and as long as the box, hinged on the sun face's long edges and opened flat beside it, so the three
     columns of cells make one sun-facing sheet (7 + 5 + 7 cells), each cell in a green board frame with silver interconnect tabs;
  3. grey corner rails standing between the columns; the other faces covered in silver-coated Teflon tape;
  4. a yellow tape-measure UHF antenna standing straight out of the instrument end along the long axis.
References, looked at only (nothing traced, nothing shipped):
  - Fig. 1 'MinXSS-2 spacecraft' of J. P. Mason et al., 'MinXSS-2 CubeSat mission overview: Improvements from the successful MinXSS-1 mission',
    Advances in Space Research 2020 (arXiv:1905.01345, https://arxiv.org/abs/1905.01345; arXiv's non-exclusive licence; credit the MinXSS team, CU/LASP):
    the MinXSS-2 flight unit's sun face, panels open: five body cells, seven per panel, the aperture plate under its remove-before-flight cover.
  - 'MinXSS_Flight_Model_1.jpg' (Wikimedia Commons, by the MinXSS team; licence as stated on Commons: CC BY-SA 4.0), MinXSS-1's sun face, panels open,
    aperture plate and the yellow tape antenna leaving the top: https://commons.wikimedia.org/wiki/File:MinXSS_Flight_Model_1.jpg
  - Figure 1 'MinXSS mechanical block diagram' on LASP's 'Intro to MinXSS instruments' page (https://lasp.colorado.edu/minxss/data/intro-to-minxss-instruments/,
    CU/LASP, all rights reserved): stowed and deployed CAD, the instrument end, the antenna along the long axis out of that end, the ADCS at the other end.
Sizes: 34 x 10 x 10 cm stowed, 3.5 kg: LASP's page above (read 2026-12-22); the 3U rails and envelope (100 x 100 x 340.5 mm, 8.5 mm rails) are the CubeSat
Design Specification rev. 14.1 (cubesat.org). GCAT (planet4589.org, read 2026-12-22): 3.52 kg, 0.3 x 0.1 m, span 0.8 m, 'Box+2 pan+ant'.
WHAT IS OURS: the antenna's length (0.46 m: GCAT's 0.8 m overall less the body; LASP gives no figure), the aperture plate's length (0.085 m, read off the
photographs) and the openings' sizes, the copper heat-strap block on the anti-sun face (the paper says one is bolted there; its size is ours), the cell size
(the free length divided evenly).
Metres, the app's axes: the instrument end and antenna +Z, the panels out of the +/-X edges, cells +Y (toward the Sun in flight).
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(HERE, "..", "stage-builder"))
import lib  # noqa: E402
from lib import V, Model  # noqa: E402

FILE = "minxss-2"

RAIL = "#8E9298"       # the grey rails
TEFLON = "#CDD1D6"     # silver-coated Teflon tape on the other faces
PCB = "#2F9A4A"        # the green boards round the cells
CELL = "#161B2E"       # cells
BACK = "#2B6E3B"       # the panels' backs (darker board)
PLATE = "#D6D9DD"      # the aperture plate
DARK = "#1B1D22"       # openings
SPS = "#6B3A8C"        # the SPS quad sensor's violet glass
TAB = "#C7CBD0"        # silver interconnect tabs
TAPE = "#D8B330"       # the yellow tape-measure antenna
COPPER = "#B87333"

BX, BY, BZ = 0.100, 0.100, 0.3405
RW = 0.0085
PW = 0.098             # one panel across
PT = 0.004
GAP = 0.004
PLATE_L = 0.085
ANT_L = 0.46


def body(m):
    m.add("core", "body", TEFLON, lib.box((0, 0, 0), (BX - 2 * RW + 0.004, BY - 2 * RW + 0.004, BZ - 0.002), faces="xXy"))
    rails = [lib.box((sx * (BX / 2 - RW / 2), sy * (BY / 2 - RW / 2), 0), (RW, RW, BZ)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rails", "body", RAIL, lib.merge(rails))
    for s in (-1, 1):
        m.add("end-plate", "body", RAIL, lib.box((0, 0, s * (BZ / 2 - 0.002)), (BX - 0.02, BY - 0.02, 0.006)))
    # the sun face (+Y), one flush face 1 mm inside the rails' outer face: the aperture plate at the +Z end, five cells on the rest
    y = BY / 2 - 0.001
    w = BX - 2 * RW
    zc = -BZ / 2 + (BZ - PLATE_L) / 2
    cells, board = lib.tiled_face((0, y, zc), (0, 0, 1), (1, 0, 0), BZ - PLATE_L - 0.004, w, (5, 1), 0.006, border=0.004)
    m.add("sun-cells", "solar-panel", CELL, cells)
    m.add("sun-board", "body", PCB, board)
    m.add("sun-under", "body", TEFLON, lib.box((0, y - 0.002, zc), (w, 0.004, BZ - PLATE_L - 0.004), faces="xXyzZ"))
    zp = BZ / 2 - PLATE_L / 2 - 0.002
    m.add("aperture-plate", "body", PLATE, lib.box((0, y - 0.002, zp), (w, 0.004, PLATE_L)))
    # the openings: X123 pinhole, XP, a few screw holes, the SPS quad sensor in its black frame (each 2 mm proud of the plate)
    yo = y + 0.001
    holes = [lib.frustum((dx, y - 0.001, zp + dz), (dx, y + 0.004, zp + dz), r, r, 12) for dx, dz, r in ((-0.022, 0.025, 0.004), (0.0, 0.025, 0.003), (0.022, 0.025, 0.0035))]
    holes.append(lib.box((0, yo + 0.002, zp - 0.012), (0.026, 0.004, 0.026)))
    m.add("openings", "body", DARK, lib.merge(holes))
    m.add("sps-glass", "body", SPS, lib.box((0, yo + 0.006, zp - 0.012), (0.014, 0.004, 0.014)))
    screws = [lib.frustum((dx, y - 0.001, zp + dz), (dx, y + 0.004, zp + dz), 0.0025, 0.0025, 8) for dx in (-0.03, 0.03) for dz in (-0.03, 0.035)]
    m.add("screws", "body", TAB, lib.merge(screws))
    # the anti-sun face (-Y): the copper block of the radio's heat strap
    m.add("copper", "body", COPPER, lib.box((0, -BY / 2 - 0.002, 0.03), (0.04, 0.008, 0.03)))


def panels(m):
    """Two panels hinged on the sun face's long edges, opened flat beside it; cells +Y, 7 cells each on green board, silver tabs."""
    y = BY / 2 - PT / 2
    for s in (-1, 1):
        xc = s * (BX / 2 + GAP + PW / 2)
        c = V(xc, y, 0)
        for role, col, mesh in lib.cell_panel(c, (0, 0, 1), (1, 0, 0), BZ, PW, (7, 1), 0.007, PCB, cell_col=CELL, thick=PT, back_col=BACK, border=0.005, flush=True):
            m.add("panel", role, col, mesh)
        tabs = []
        pitch = (BZ - 0.01) / 7
        for i in range(8):
            z = -BZ / 2 + 0.005 + i * pitch
            for dx in (-0.025, 0.0, 0.025):
                tabs.append(lib.box((xc + dx, BY / 2 + 0.0025, z), (0.009, 0.005, 0.005)))  # 5 mm proud of the cells
        m.add("tabs", "body", TAB, lib.merge(tabs))
        hinges = [lib.box((s * (BX / 2 + GAP / 2), y, z), (GAP + 0.006, PT + 0.012, 0.02)) for z in (-0.1, 0.1)]
        m.add("hinges", "body", RAIL, lib.merge(hinges))


def antenna(m):
    """The yellow tape-measure antenna, straight out of the instrument end along +Z from a small block near the sun face."""
    z = BZ / 2 + 0.001
    m.add("ant-block", "body", DARK, lib.box((0, 0.02, z + 0.006), (0.03, 0.012, 0.012)))
    m.add("tape", "body", TAPE, lib.box((0, 0.02, z + 0.012 + ANT_L / 2), (0.012, 0.0015, ANT_L)))


def build():
    m = Model("minxss-2")
    body(m)
    panels(m)
    antenna(m)
    return m
