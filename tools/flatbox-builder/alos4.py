"""ALOS-4 (DAICHI-4), JAXA's L-band radar satellite, NORAD 60182.

REDRAWN 22 Dec 2026 (the owner's licence rule): the first file (a Blender script, now removed) took its layout from a copy of
JAXA's render on a site whose terms forbid reuse. This drawing is read off JAXA's own page and JAXA's own render there, LOOKED AT ONLY
(global.jaxa.jp/projects/sat/alos4/, image alos4_main_001.jpg; nothing of it is in the file).
READ OFF THE RENDER: a tall bus in gold blanket, a squarer upper box on the sky end with a ring on its top and a lower column with dark
ribs; PALSAR-3, a long flat antenna in gold blanket with white tiles along its long edges, across the bus's Earth end with its face to the
Earth; two wings of four dark panels, each panel in four fields of cells, on thin yokes from the upper box; a grey lattice boom (the AIS
antenna, SPAISE3) out along the wings' axis near the antenna.
PUBLISHED (JAXA's page, read 2026-12-22): 'Size 10.0m x 20.0m x 6.4m (D x W x H)', 'Mass Approx. 3 tons', PALSAR-3 and SPAISE3, H3,
Mitsubishi Electric. OURS: which number is which (the antenna 10 m deep, the wings 20 m tip to tip, 6.4 m from the sky face to the
antenna's face), the bus's 3.0 x 3.0 m and its two parts, the antenna's 3.0 m width and five panels, the wings' four panels of
1.75 x 2.6 m, the boom's 4 m.
Metres, the app's axes: the antenna's face to the Earth (+Z), its length along Y, the wings along X with their cells on +Y.
No coplanar layers: tiles, ribs and cells are cut flush or stand clear.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "alos-4"
DARK = "#22252B"
CELL = "#1C2233"
WHITE = "#E6E7E2"
GREY = "#9AA1AB"
SILVER = "#C3C8CE"
LINE = "#4A5160"


def bus(m):
    # the upper box (the sky end) and the lower column, both in gold blanket
    flib.blanket_box(m, "bus-foil", (0, 0, -2.0), (3.0, 3.0, 2.4), FOIL_GOLD, faces="xXyYz", seed=41, panels=(3, 2))
    flib.blanket_box(m, "bus-foil", (0, 0, 1.0), (2.7, 2.7, 3.6), FOIL_GOLD, faces="xXyY", seed=47, panels=(3, 3))
    flib.blanket(m, "shoulder", (0, 0, -0.8 + 0.006), (1, 0, 0), (0, 1, 0), 3.0, 3.0, FOIL_GOLD, seed=49, panels=(2, 2))
    # dark ribs on the lower column (radiator edges, as the render's dark bands)
    ribs = []
    for k in range(5):
        z = 0.0 + k * 0.6
        for s in (-1, 1):
            ribs.append(box((s * 1.37, 0, z), (0.1, 2.5, 0.08)))          # through the blanket's crinkles, not on them
            ribs.append(box((0, s * 1.37, z), (2.5, 0.1, 0.08)))
    m.add("ribs", "body", DARK, merge(ribs))
    # the sky face: the separation ring, a star tracker pair, the GPS patch
    m.add("ring", "body", SILVER, torus((0, 0, -3.24), (0, 0, 1), 0.6, 0.04, 36, 6))
    m.add("ring-band", "body", "#B49A5E", frustum((0, 0, -3.21), (0, 0, -3.26), 0.62, 0.62, 36, caps=False))
    for sx in (-1, 1):
        flib.tracker_clear(m, (sx * 0.9, 1.0, -3.21), (sx * 0.4, 0.3, -1), up=(1, 0, 0), r=0.07)
    m.add("gps", "body", WHITE, box((-1.0, -1.0, -3.23), (0.25, 0.25, 0.05)))
    # the direct-transmission antenna on the -Y side of the column
    m.add("dt-post", "body", GREY, rod((0.6, -1.36, 2.2), (0.6, -1.9, 2.3), 0.05, 8))
    m.add("dt-dish", "body", WHITE, frustum((0.6, -1.9, 2.3), (0.6, -2.05, 2.36), 0.08, 0.32, 18))


def antenna(m):
    """PALSAR-3: five panels in gold blanket across the bus's Earth end, white tiles along the long edges, the dark radiating face."""
    W, L, T = 3.0, 10.0, 0.22
    z = 2.8 + 0.05 + T / 2
    pl = (L - 4 * 0.06) / 5
    for k in range(5):
        y = -L / 2 + pl / 2 + k * (pl + 0.06)
        c = V(0, y, z)
        flib.blanket(m, "palsar-foil", c - V(0, 0, T / 2), (0, 1, 0), (1, 0, 0), pl, W, FOIL_GOLD, seed=60 + k, panels=(2, 2), crinkle=0.02)
        m.add("palsar-edge", "body", "#B8913E", box(c, (W, pl, T), faces="xXyY"))
        # the radiating face: a dark grid of elements, cut flush
        el, ln = flib.flush_field(c + V(0, 0, T / 2), (1, 0, 0), (0, 1, 0), W, pl, 6, 4, margin=0.05, gap=0.03)
        m.add("palsar-face", "body", "#3A3F48", el)
        m.add("palsar-lines", "body", GREY, ln)
        # white tiles along both long edges on the sky side, standing clear of the blanket
        for s in (-1, 1):
            m.add("palsar-tiles", "body", WHITE, merge([box((s * (W / 2 - 0.12), y + d, z - T / 2 - 0.03), (0.16, 0.28, 0.03))
                                                      for d in (-pl / 3, pl / 3)]))
    # the masts from the column to the antenna
    m.add("masts", "body", GREY, merge([rod((sx * 1.1, sy * 1.1, 2.8), (sx * 1.2, sy * 2.2, 2.85), 0.05, 6) for sx in (-1, 1) for sy in (-1, 1)]))


def ais_boom(m):
    """SPAISE3's antenna: a grey lattice boom along +X near the antenna, cross elements along it."""
    x0, x1, z, h = 1.45, 5.4, 2.55, 0.22
    rails = [rod((x0, s * h / 2, z + t * h / 2), (x1, s * h / 2, z + t * h / 2), 0.02, 4) for s in (-1, 1) for t in (-1, 1)]
    braces = []
    n = 14
    for i in range(n + 1):
        x = x0 + (x1 - x0) * i / n
        braces.append(rod((x, -h / 2, z - h / 2), (x, h / 2, z + h / 2), 0.012, 4))
        braces.append(rod((x, -h / 2, z + h / 2), (x, h / 2, z - h / 2), 0.012, 4))
    m.add("ais-boom", "body", SILVER, merge(rails + braces))
    m.add("ais-elements", "body", GREY, merge([box((x0 + (x1 - x0) * (i + 0.5) / 7, 0, z + 0.2), (0.05, 0.5, 0.04)) for i in range(7)]))


def build():
    m = Model(FILE_ID)
    bus(m)
    antenna(m)
    ais_boom(m)
    for s in (-1, 1):
        flib.array_wing_flush(m, s, s * 1.5, 4, 1.75, 2.6, (6, 8), yoke=1.15, gap=0.06, cell_col=CELL, frame_col="#5A616D", back_col="#2E3138",
                              line_col=LINE, sada_col=DARK, z=-2.0, thick=0.05, sada_r=0.18)
    fold = {"#1E2025": DARK, "#2E3238": DARK, "#2A2D33": DARK, "#2E3138": DARK, "#1A2230": "#1A2230", "#8E959F": GREY, "#B49A5E": "#B8913E",
            "#5A616D": LINE}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
