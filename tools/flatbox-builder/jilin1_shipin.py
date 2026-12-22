"""Chang Guang's Jilin-1 Shipin (video) satellites 04 to 08 (JILIN-1 04 to 08 in today's catalogue): forge #174 (families).

Metres, the app's axes for a satellite: the telescope's end on +Z (the Earth), the body-mounted cell panel on +Y.

PUBLISHED (Gunter's Space Page, 'Jilin-1 Shipin-04, ..., 08', read 2026-12-21): Chang Guang Satellite Technology's high-definition
video satellites, 208 kg, 1 m resolution with a dual imager, a fixed solar array and batteries, more than three years' life;
Shipin-04 to 06 launched 21 November 2017 on a CZ-6, Shipin-07 and 08 on 19 January 2018 on a CZ-11.
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition as Gunter's Space Page prints it; not free, in no file): one big face of
dark cells on an olive board with a yellow edge and a notch at its foot; the other faces in light blue panels; at the Earth end the
telescope's broad pale barrel with a white end ring, a second smaller barrel beside it, a comb of white radiator fins and a small
tube on the barrel; a gold dome and small antennas at the far end.
OURS (not published): every size: the 0.86 x 0.62 x 0.92 m body, the barrels' 0.24 and 0.16 m radii, the fins, the cell count.
Shipin-03 (wings) and JILIN-1 09 and 10 are not routed here.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "jilin1-shipin"
BX, BY, BZ = 0.86, 0.62, 0.92
BLUE = "#3FA3D6"
BLUE_D = "#2F86B5"
OLIVE = "#8C8758"
CELL = "#2A1E24"
YELLOW = "#E0A526"
BEIGE = "#C9C4A2"
WHITE = "#E6E8E6"
DARK = "#2A2D33"


def build():
    m = Model("jilin1-shipin")
    m.add("structure", "body", BLUE_D, box((0, 0, 0), (BX - 0.01, BY - 0.01, BZ - 0.01)))
    # light blue panels on -Y, +X and -X, cut into tiles with darker seams
    for n, u, v, su, sv in (((0, -1, 0), (1, 0, 0), (0, 0, 1), BX, BZ), ((1, 0, 0), (0, 1, 0), (0, 0, 1), BY, BZ), ((-1, 0, 0), (0, -1, 0), (0, 0, 1), BY, BZ)):
        n, u, v = V(n), V(u), V(v)
        half = (BY if abs(n[1]) else BX) / 2
        t = []
        for i in range(2):
            for j in range(3):
                t.append(grid(n * (half + 0.003) + u * (-su / 2 + su * (i + 0.5) / 2) + v * (-sv / 2 + sv * (j + 0.5) / 3), u if np.cross(u, v).dot(n) > 0 else -u, v, su / 2 - 0.02, sv / 3 - 0.02))
        m.add("blue-panels", "body", BLUE, merge(t))
    # the cell face on +Y: olive board, yellow edge, 9 x 11 cells with a notch at the Earth end
    c = V(0, BY / 2 + 0.008, 0)
    m.add("cell-board", "body", OLIVE, box(c, (BX + 0.02, 0.012, BZ + 0.02), faces="xXyzZ"))
    m.add("cell-edge", "body", YELLOW, merge([box(c + V(sx * (BX / 2 + 0.012), 0, 0), (0.012, 0.024, BZ + 0.04)) for sx in (-1, 1)] +
                                             [box(c + V(0, 0, sz * (BZ / 2 + 0.012)), (BX + 0.04, 0.024, 0.012)) for sz in (-1, 1)]))
    # the board's outer face itself, cut into the 9 x 11 cells (flib.flush_cells): the notch at the Earth end and the bare strip in the middle
    # are cells left bare in the board's olive, nothing laid on the board
    ce, ln, bd = flush_cells(c + V(0, 0.006, 0), (-1, 0, 0), (0, 0, 1), BX + 0.02, BZ + 0.02, (9, 11), 0.008, 0.02,
                             skip={(4, 10), (5, 10), (4, 5), (4, 6)})
    m.add("solar-panel", "solar-panel", CELL, ce)
    m.add("cell-board", "body", OLIVE, merge([ln, bd]))
    # the Earth end (+Z): a dark plate, the telescope's broad barrel with bands and a white end ring, the second barrel, the fins
    e = BZ / 2
    m.add("earth-plate", "body", DARK, box((0, 0, e + 0.005), (BX - 0.02, BY - 0.02, 0.01)))
    t1 = V(0.16, -0.05, e + 0.01)
    m.add("telescope", "body", BEIGE, frustum(t1, t1 + V(0, 0, 0.42), 0.24, 0.22, 28))
    m.add("telescope-bands", "body", "#A9A482", merge([frustum(t1 + V(0, 0, z), t1 + V(0, 0, z + 0.02), 0.245, None, 28, caps=False) for z in (0.1, 0.2, 0.3)]))
    m.add("end-ring", "body", WHITE, frustum(t1 + V(0, 0, 0.42), t1 + V(0, 0, 0.52), 0.22, 0.22, 28, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc(t1 + V(0, 0, 0.44), (0, 0, 1), 0.2, 28))
    m.add("spike", "body", WHITE, frustum(t1 + V(0, 0, 0.44), t1 + V(0, 0, 0.62), 0.03, 0.0, 10))
    t2 = V(-0.22, -0.08, e + 0.01)
    m.add("barrel2", "body", BEIGE, frustum(t2, t2 + V(0, 0, 0.3), 0.16, 0.15, 24))
    m.add("barrel2-ring", "body", WHITE, frustum(t2 + V(0, 0, 0.3), t2 + V(0, 0, 0.36), 0.15, 0.15, 24, caps=False))
    m.add("barrel2-lens", "mirror", "#1A2230", disc(t2 + V(0, 0, 0.31), (0, 0, 1), 0.13, 24))
    m.add("fins", "body", WHITE, merge([box((-0.3 + k * 0.035, 0.2, e + 0.09), (0.008, 0.14, 0.16)) for k in range(10)]))
    tracker(m, t1 + V(0.2, -0.12, 0.25), (0.6, -0.6, 0.5), up=(0, 0, 1), r=0.03)
    # the far end (-Z): a gold dome, small antennas, lugs
    m.add("sky-dome", "foil", "#C9A24A", lathe((0, 0, -e - 0.005), (0, 0, -1), [(0.2, 0.0), (0.18, 0.05), (0.1, 0.09), (0.0, 0.1)], seg=20))
    m.add("antennas", "body", WHITE, merge([frustum((x, y, -e), (x, y, -e - 0.06), 0.012, 0.004, 8) for x, y in ((0.36, 0.24), (-0.36, -0.24), (0.36, -0.24))]))
    m.add("lugs", "body", DARK, merge([box((sx * (BX / 2 - 0.04), sy * (BY / 2 - 0.04), -e - 0.012), (0.04, 0.04, 0.024)) for sx in (-1, 1) for sy in (-1, 1)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
