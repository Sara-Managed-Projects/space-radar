"""PROBA-V (ESA; built by QinetiQ Space on its PROBA bus, launched May 2013): NORAD 39159.

Metres, the app's axes: the Earth face (+Z) in gold foil with the antennas, the instrument on the -X face with its three lens barrels
tilted toward the Earth, cells on the sky face (-Z) and on the +X, +Y and -Y faces.

PUBLISHED: McDowell's GCAT (CC BY 4.0): maker QinetiQ, bus Proba-2, 138 kg, length 0.8 m, diameter 0.8 m, span 0.8 m, shape 'Box'.
Wikipedia ('PROBA-V', facts): built by QinetiQ Space for ESA; its Vegetation instrument is a reduced-mass version of SPOT-4's and -5's.
READ OFF PICTURES, LOOKED AT ONLY (ESA's renders of PROBA-V, ESA multimedia 'Proba-V satellite' and 'Proba-V', ESA Standard Licence,
not open; nothing of them is in the file; redrawn 23 Dec 2026 to follow them instead of pictures and text on a site whose terms forbid
reuse): a cube with dark violet cells in a close grid filling its faces, each face edged with a thin gold frame; one face in gold foil
crowded with the instrument's three angled black lens barrels, a silver mirror box, thrusters and fittings; small round white antennas
on posts at the corners.
OURS (not published): the cube's 0.8 m (GCAT's numbers), which face is which, the cells' 16 x 16 grid, the lens barrels' size and tilt,
every antenna, thruster and fitting.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "proba-v"
S = 0.8
CELL = "#2E2B4C"
LINE = "#6D6A92"
GOLDF = "#B9923F"
BLACK = "#15171B"
SILVER = "#C9CED5"
WHITE = "#E7E3D8"
GREY = "#7E858F"


def cell_face(m, n, u, v):
    """A face of the cube (normal n = u x v): a thin gold frame and a 16 x 16 grid of cells, cut from one plane."""
    c = V(n) * (S / 2)
    frame, cells = inlay(c, u, v, -S / 2, S / 2, -S / 2, S / 2, [cell_rects(-S / 2 + 0.025, S / 2 - 0.025, -S / 2 + 0.025, S / 2 - 0.025, 16, 16, 0.004)])
    m.add("cell-frame", "body", GOLDF, frame)
    m.add("solar-panel", "solar-panel", CELL, cells)


def build():
    m = Model(FILE_ID)
    cell_face(m, (0, 0, -1), (0, 1, 0), (1, 0, 0))
    cell_face(m, (1, 0, 0), (0, 1, 0), (0, 0, 1))
    cell_face(m, (0, 1, 0), (0, 0, 1), (1, 0, 0))
    cell_face(m, (0, -1, 0), (1, 0, 0), (0, 0, 1))
    # the Earth face and the instrument face in gold blanket
    blanket_box(m, "foil", (0, 0, 0), (S, S, S), FOIL_GOLD, faces="xZ", seed=4, crinkle=0.006, panels=(2, 2), pad=-0.007)
    # the gold edge strips along the cube's twelve edges
    e = 0.02
    edges = [box((sx * (S / 2 - e / 2), sy * (S / 2 - e / 2), 0), (e + 0.012, e + 0.012, S + 0.012)) for sx in (-1, 1) for sy in (-1, 1)]
    edges += [box((sx * (S / 2 - e / 2), 0, sz * (S / 2 - e / 2)), (e + 0.012, S + 0.012, e + 0.012)) for sx in (-1, 1) for sz in (-1, 1)]
    edges += [box((0, sy * (S / 2 - e / 2), sz * (S / 2 - e / 2)), (S + 0.012, e + 0.012, e + 0.012)) for sy in (-1, 1) for sz in (-1, 1)]
    m.add("edges", "body", "#D2B062", merge(edges))
    # the instrument on -X: a mounting plate, a silver mirror box, three black lens barrels tilted toward the Earth
    x0 = -S / 2 - 0.012
    m.add("bench", "body", GREY, box((x0 - 0.02, 0, 0.05), (0.04, 0.5, 0.5)))
    m.add("mirror-box", "body", SILVER, box((x0 - 0.1, -0.12, -0.05), (0.14, 0.16, 0.2)))
    for k, y in enumerate((-0.15, 0.0, 0.15)):
        a = V(x0 - 0.04, y + 0.06, 0.12)
        d = unit(V(-0.55, 0.05 * (k - 1), 0.85))
        m.add("lens-barrel", "body", BLACK, frustum(a, a + d * 0.2, 0.035, 0.045, 14, caps=False))
        m.add("lens", "mirror", "#1A2230", disc(a + d * 0.2 - d * 0.01, d, 0.04, 14))
    m.add("radiator", "body", SILVER, box((x0 - 0.05, 0.2, -0.25), (0.02, 0.25, 0.18)))
    m.add("harness", "body", WHITE, merge([rod((x0 - 0.03, -0.3, -0.3), (x0 - 0.03, -0.05, 0.0), 0.008, 4), rod((x0 - 0.03, 0.3, -0.32), (x0 - 0.03, 0.12, 0.02), 0.008, 4)]))
    # thrusters and fittings on the instrument face's corners
    m.add("thrusters", "body", GREY, merge([frustum((x0, sy * 0.33, sz * 0.33), (x0 - 0.07, sy * 0.33, sz * 0.33), 0.02, 0.035, 10, caps=False) for sy in (-1, 1) for sz in (-1, 1)]))
    # round white antennas on short posts: two on the sky face's corners, two on the Earth face
    posts = []
    pads = []
    for (p, n) in (((0.33, -0.33, -S / 2), (0, 0, -1)), ((0.33, 0.33, -S / 2), (0, 0, -1)), ((0.25, 0.25, S / 2), (0, 0, 1)), ((-0.25, -0.25, S / 2), (0, 0, 1))):
        p, n = V(p), V(n)
        posts.append(frustum(p, p + n * 0.06, 0.012, 0.012, 8))
        pads.append(frustum(p + n * 0.06, p + n * 0.075, 0.045, 0.04, 16))
    m.add("ant-post", "body", GREY, merge(posts))
    m.add("ant", "body", WHITE, merge(pads))
    # the Earth face: the X-band patch and a GPS patch on small plates
    m.add("x-band", "body", WHITE, box((-0.15, 0.2, S / 2 + 0.02), (0.12, 0.12, 0.03)))
    m.add("star-tracker", "body", BLACK, frustum((0.3, -0.3, S / 2), (0.3, -0.3, S / 2 + 0.08), 0.03, 0.045, 12, caps=False))
    return palette(m, {})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
