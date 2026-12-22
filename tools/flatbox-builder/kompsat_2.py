"""KOMPSAT-2 "Arirang-2" (KARI; with EADS Astrium, 2006): forge #174 (families).

PUBLISHED (Wikipedia's KOMPSAT-2, read 2026-12-22): 800 kg at launch; 1.85 m across x 2.6 m high, 6.8 m long with its panels out;
955 W; launched 28 July 2006 on Rokot.
LOOKED AT ONLY (KARI's rendering, on Wikimedia Commons as File:G_SA_KOMPSAT-2_01.jpg, KOGL Type 1; in no file): a six-sided body
with a gold frame, each face two fields of body-mounted cells; two wings of three panels each out on short yokes; at the Earth end the
camera's gold collar and dark barrel and two white antenna paddles on struts.
OURS: the split of the published size between body, yokes and panels, the parts' sizes.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "kompsat-2"
R, H = 0.925, 2.6          # corner radius (1.85 m across) and height; +Z to the Earth
GOLD = "#C9A24A"


def build():
    m = Model("kompsat-2")
    ap = R * math.cos(math.pi / 6)
    cells, lines, frames = [], [], []
    for i in range(6):
        a = math.radians(60 * i)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        for zc in (-H / 4, H / 4):      # two fields of cells, one over the other, in the gold frame
            c, l, b = flush_cells(n * ap + V(0, 0, zc), u, V(0, 0, 1), R, H / 2, (5, 6), 0.008, 0.06)
            cells.append(c); lines.append(l); frames.append(b)
    m.add("cells", "solar-panel", "#1C2236", merge(cells))
    m.add("cell-lines", "body", "#4A5270", merge(lines))
    m.add("frame", "foil", GOLD, merge(frames))
    m.add("ends", "body", "#9AA1AB", disc((0, 0, -H / 2), (0, 0, -1), R, 6))
    m.add("ends", "foil", GOLD, disc((0, 0, H / 2), (0, 0, 1), R, 6))
    # the frame's rails along the six edges, clear of the faces
    cs = [V((R + 0.006) * math.cos(math.radians(30 + 60 * i)), (R + 0.006) * math.sin(math.radians(30 + 60 * i)), 0) for i in range(6)]
    m.add("rails", "foil", "#B8913E", merge([rod(c + V(0, 0, -H / 2 - 0.01), c + V(0, 0, H / 2 + 0.01), 0.03, 4) for c in cs]))
    # the camera at the Earth end: a gold collar, the dark barrel, its mouth
    z0 = H / 2 + 0.03
    m.add("camera-collar", "foil", flib.FOIL_GOLD[2], frustum((0, 0, z0), (0, 0, z0 + 0.18), 0.5, 0.44, 20, caps=False))
    m.add("camera-barrel", "body", "#2B2E34", frustum((0, 0, z0 + 0.18), (0, 0, z0 + 0.42), 0.36, 0.36, 20, caps=False))
    m.add("camera-mouth", "mirror", "#0E1116", disc((0, 0, z0 + 0.36), (0, 0, 1), 0.33, 20))
    m.add("camera-lip", "body", "#9AA1AB", disc((0, 0, z0 + 0.42), (0, 0, 1), 0.36, 20, r_in=0.33))
    # two white antenna paddles on struts at the Earth end
    pad = []
    for s in (-1, 1):
        b = V(0.2, s * 0.62, H / 2 + 0.02)
        pad.append(rod(b, b + V(0, s * 0.05, 0.38), 0.02, 5))
        pad.append(box(b + V(0, s * 0.05, 0.5), (0.18, 0.03, 0.26)))
    m.add("antennas", "body", "#E6E8EA", merge(pad))
    flib.tracker_clear(m, (0.3, 0.3, -H / 2 - 0.02), (0.3, 0.3, -1), up=(1, 0, 0), r=0.04)
    m.add("thrusters", "foil", GOLD, merge([frustum((0.5 * math.cos(t), 0.5 * math.sin(t), -H / 2 - 0.01), (0.5 * math.cos(t), 0.5 * math.sin(t), -H / 2 - 0.08), 0.02, 0.04, 6, caps=False)
                                            for t in (math.radians(120), math.radians(240))]))
    # two wings of three panels on short yokes, along +-X: 6.8 m across
    for s in (-1, 1):
        flib.array_wing(m, s, s * (ap + 0.01), 3, 0.68, 1.4, (5, 7), yoke=0.25, gap=0.05, cell_col="#1C2236", frame_col="#B8913E",
                        back_col="#3A3F48", line_col="#4A5270", z=-0.35, flush=True)
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
