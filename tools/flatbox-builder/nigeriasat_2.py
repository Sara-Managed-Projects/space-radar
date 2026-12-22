"""NigeriaSat-2 (NASRDA; SSTL's SSTL-300, 2011): forge #174 (families).

PUBLISHED (SSTL's NigeriaSat-2 page, read 2026-12-22): SSTL-300, the first of SSTL's 300 kg class; 270 kg; 2.5 m panchromatic and 5 m
multispectral over a 20 km swath; 700 km sun-synchronous; launched 17 August 2011 on Dnepr. No size is published.
READ OFF A PHOTOGRAPH, LOOKED AT ONLY (SSTL's photograph of the flight craft in the clean room, on that page; not free, in no file): a
six-sided body with no wings, solar cells over every side face; a mirror-silver Earth deck with the imager's round black aperture and a
gold hub in the middle, four star-tracker baffles in a row along one edge, two instrument heads with orange tops.
OURS (nothing published): the 0.62 m corner radius and 0.95 m height, scaled by eye from the engineer beside it, every part's size.
"""
import math
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "nigeriasat-2"
R, H = 0.62, 0.95


def build():
    m = Model("nigeriasat-2")
    ap = R * math.cos(math.pi / 6)
    cells, lines, borders = [], [], []
    for i in range(6):
        a = math.radians(30 + 60 * i)
        n = V(math.cos(a), math.sin(a), 0)
        u = V(-math.sin(a), math.cos(a), 0)
        c, l, b = flush_cells(n * ap, u, V(0, 0, 1), R, H, (6, 8), 0.008, 0.02)
        cells.append(c); lines.append(l); borders.append(b)
    m.add("cells", "solar-panel", "#1A1C26", merge(cells))
    m.add("cell-lines", "body", "#6A5A48", merge(lines))
    m.add("face-frames", "body", "#8E959F", merge(borders))
    # the decks: mirror silver to the Earth (+Z), grey to the sky
    m.add("earth-deck", "body", "#D6DADF", disc((0, 0, H / 2), (0, 0, 1), R, 6))
    m.add("sky-deck", "body", "#8E959F", disc((0, 0, -H / 2), (0, 0, -1), R, 6))
    # the imager's aperture: a gold-edged black ring sunk in the deck, a gold hub
    m.add("aperture-rim", "foil", "#C9A24A", frustum((0, 0, H / 2), (0, 0, H / 2 + 0.035), 0.34, 0.34, 28, caps=False))
    m.add("aperture-rim", "foil", "#C9A24A", disc((0, 0, H / 2 + 0.035), (0, 0, 1), 0.34, 28, r_in=0.3))
    m.add("aperture", "mirror", "#0E1116", disc((0, 0, H / 2 + 0.018), (0, 0, 1), 0.3, 28, r_in=0.1))
    m.add("aperture-inner", "body", "#14171C", frustum((0, 0, H / 2 + 0.018), (0, 0, H / 2 + 0.035), 0.3, 0.3, 28, caps=False))
    m.add("aperture-hub", "foil", "#C9A24A", frustum((0, 0, H / 2 + 0.018), (0, 0, H / 2 + 0.06), 0.1, 0.09, 12))
    # four star-tracker baffles in a row along the -Y edge
    m.add("tracker-baffles", "body", "#2A2D33", merge([frustum((x, -0.43, H / 2), (x, -0.43, H / 2 + 0.11), 0.055, 0.06, 10, caps=False) for x in (-0.24, -0.08, 0.08, 0.24)]))
    m.add("tracker-baffles", "mirror", "#0E1116", merge([disc((x, -0.43, H / 2 + 0.06), (0, 0, 1), 0.055, 10) for x in (-0.24, -0.08, 0.08, 0.24)]))
    # two instrument heads with orange tops, and small fittings
    for x, y in ((-0.42, 0.05), (0.42, 0.05)):
        m.add("heads", "body", "#C3C8CE", frustum((x, y, H / 2), (x, y, H / 2 + 0.1), 0.08, 0.07, 12))
        m.add("head-tops", "foil", "#D07A3A", box((x, y, H / 2 + 0.13), (0.11, 0.11, 0.06)))
    m.add("fittings", "body", "#9AA1AB", merge([box((x, y, H / 2 + 0.025), (0.06, 0.05, 0.05)) for x, y in ((0.0, 0.44), (0.22, 0.4), (-0.25, 0.4), (0.42, -0.22))]))
    return palette(m, {(None, "#1E2025"): "#2A2D33"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
