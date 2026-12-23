"""HawkEye 360's Pathfinder cluster, Hawk-A, -B and -C (UTIAS Space Flight Laboratory's NEMO bus, launched December 2018): NORAD
43765, 43794, 43799.

Metres, the app's axes: the end with the three patch antennas toward the Earth (+Z), the body's 0.44 m along Z, the main cell face
toward +Y (the Sun), the boom out of the -X face.

PUBLISHED: McDowell's GCAT (CC BY 4.0) for Hawk A, B, C: maker UTIAS, bus Nemo-V1, 12.75 kg (12 kg dry), length 0.44 m, diameter 0.2 m,
span 0.44 m, shape 'Box'. Wikipedia ('HawkEye 360'): the Pathfinder cluster launched in December 2018; a full-size model of a
Pathfinder satellite is in the National Air and Space Museum.
READ OFF PICTURES, LOOKED AT ONLY (the Smithsonian National Air and Space Museum's photographs of that model, object A20200181000,
'usage conditions apply'; nothing of them is in the file; redrawn 23 Dec 2026 to follow them instead of pictures on a site whose terms
forbid reuse): a box of bare aluminium with silver rails along its long edges; on its broad face a raised board of two rows of eight
dark cells with gold tabs; on a narrow face a silver plate, two rows of four cells and a white rounded-square antenna; one end black
with a large and two small white square patch antennas and a short black cylinder; the other end black with two columns of four cells;
four thin whips from the corners; a long grey boom out of the narrow face.
OURS (not published): the 0.27 m width (the photographs' proportions; GCAT's 0.2 m is the other side), every cell's, patch's, whip's
and the boom's size and place (the boom drawn 1.0 m).
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "hawkeye360-block1"
BX, BY, BZ = 0.27, 0.2, 0.44
ALU = "#C3C7CC"
RAIL = "#D8DBDF"
BLACK = "#16181C"
CELL = "#2C2E34"
TAB = "#B8913E"
WHITE = "#ECEBE6"
GREY = "#8E959F"


def cells_on(m, c, u, v, su, sv, nu, nv, base_col, label):
    """A face (u x v its normal) of su x sv cut into base and nu x nv cells with a gold tab strip between the rows."""
    rects = cell_rects(-su / 2 + 0.012, su / 2 - 0.012, -sv / 2 + 0.012, sv / 2 - 0.012, nu, nv, 0.006)
    base, cm = inlay(c, u, v, -su / 2, su / 2, -sv / 2, sv / 2, [rects])
    m.add(label, "body", base_col, base)
    m.add("solar-panel", "solar-panel", CELL, cm)


def build():
    m = Model(FILE_ID)
    # +Y: the raised cell board (two rows of eight along Z) on two silver rails; the face under it bare aluminium
    m.add("face", "body", ALU, box((0, 0, 0), (BX, BY, BZ), faces="Y"))
    m.add("rails", "body", RAIL, merge([box((sx * (BX / 2 - 0.012), BY / 2 + 0.006, 0), (0.024, 0.012, BZ + 0.01)) for sx in (-1, 1)]))
    cells_on(m, V(0, BY / 2 + 0.014, 0), (0, 0, 1), (1, 0, 0), BZ - 0.02, BX - 0.05, 8, 2, TAB, "board")
    m.add("board-edge", "body", TAB, box((0, BY / 2 + 0.01, 0), (BX - 0.05, 0.008, BZ - 0.02), faces="xXzZ"))
    # -Y: bare aluminium with a silver plate
    m.add("face", "body", ALU, box((0, 0, 0), (BX, BY, BZ), faces="y"))
    # -X: a silver plate at the Earth end and two rows of four cells toward the sky end, the white rounded antenna
    base, plate_, cm = inlay(V(-BX / 2, 0, 0), (0, 0, 1), (0, 1, 0), -BZ / 2, BZ / 2, -BY / 2, BY / 2,
                             [[(0.08, BZ / 2 - 0.01, -BY / 2 + 0.01, BY / 2 - 0.01)],
                              cell_rects(-BZ / 2 + 0.02, 0.06, -BY / 2 + 0.012, BY / 2 - 0.012, 4, 2, 0.006)])
    m.add("face", "body", ALU, base)
    m.add("plate", "body", RAIL, plate_)
    m.add("solar-panel", "solar-panel", CELL, cm)
    m.add("button", "body", WHITE, frustum((-BX / 2, -0.04, 0.16), (-BX / 2 - 0.012, -0.04, 0.16), 0.035, 0.033, 4))
    # +X: two rows of four cells on bare aluminium
    cells_on(m, V(BX / 2, 0, 0), (0, 1, 0), (0, 0, 1), BY, BZ, 2, 4, ALU, "face")
    # +Z, the Earth end: black, a large and two small white square patches standing proud, the short black cylinder beside
    m.add("end", "body", BLACK, box((0, 0, 0), (BX, BY, BZ), faces="Z"))
    m.add("patches", "body", WHITE, merge([box((-0.05, 0.03, BZ / 2 + 0.006), (0.1, 0.1, 0.012)),
                                           box((-0.08, -0.06, BZ / 2 + 0.006), (0.06, 0.06, 0.012)), box((0.0, -0.06, BZ / 2 + 0.006), (0.06, 0.06, 0.012))]))
    m.add("patch-feeds", "body", GREY, merge([box((-0.05, 0.03, BZ / 2 + 0.014), (0.025, 0.025, 0.006)), box((-0.08, -0.06, BZ / 2 + 0.014), (0.018, 0.018, 0.006)),
                                              box((0.0, -0.06, BZ / 2 + 0.014), (0.018, 0.018, 0.006))]))
    m.add("cylinder", "body", BLACK, frustum((0.08, 0.04, BZ / 2), (0.08, 0.04, BZ / 2 + 0.06), 0.03, 0.03, 14))
    # -Z, the sky end: black with two columns of four cells
    cells_on(m, V(0, 0, -BZ / 2), (0, 1, 0), (1, 0, 0), BY, BX, 4, 2, BLACK, "end")
    # four thin whips from the corners and the long boom out of -X
    m.add("whips", "body", RAIL, merge([rod((-BX / 2, BY / 2, 0.05), (-BX / 2 - 0.05, BY / 2 + 0.45, 0.1), 0.0025, 4),
                                        rod((-BX / 2, -BY / 2, 0.12), (-BX / 2 - 0.05, -BY / 2 - 0.45, 0.16), 0.0025, 4),
                                        rod((BX / 2, BY / 2, -BZ / 2), (BX / 2 + 0.3, BY / 2 + 0.2, -BZ / 2 - 0.3), 0.0025, 4),
                                        rod((BX / 2, -BY / 2, -BZ / 2), (BX / 2 + 0.3, -BY / 2 - 0.2, -BZ / 2 - 0.3), 0.0025, 4)]))
    m.add("boom-root", "body", TAB, box((-BX / 2 - 0.015, -0.03, 0.02), (0.03, 0.04, 0.04)))
    m.add("boom", "body", GREY, rod((-BX / 2 - 0.03, -0.03, 0.02), (-BX / 2 - 0.85, -0.1, 0.55), 0.01, 8))
    return palette(m, {})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
