"""An illustrative form: Shiyan-27 A-F (2025), six CAST technology-demonstration satellites launched together on one CZ-6A, drawn as
flat stackable craft from their published size; NOT a picture of them.

Metres, the app's axes: the Earth face (the slab's broad face) on +Z, the one long wing along +X, its cells to +Y.

WHY A FORM: no photograph, render or drawing of these craft has been published (Gunter's Space Page's sy-27.htm carries none, read
2026-12-21).
PUBLISHED: Gunter's Space Page (sy-27.htm): six technology demonstration satellites launched together on 18 April 2025, CAST, about
300 kg, "solar arrays, batteries". GCAT (McDowell, CC BY 4.0), 2025-078A-F: CAST, bus "SW27", 300 kg, 0.3 m long, 3.0 m across,
10.0 m span, "Box+pan": a slab 0.3 m thick and 3 m across, the build of craft stacked flat in a fairing.
DRAWN: a 2.8 x 1.5 x 0.3 m slab (dark radiator top, black film edges, an Earth face of grey tiles with a few patch antennas and a
small port), a star tracker and thrusters on its edges, and ONE long wing of five panels out of one end making the published
10 m (the usual layout of flat stackable craft).
OURS: the slab's 1.5 m width, the single wing and its panels, every part and its place. No payload is claimed.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, radiator, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "shiyan-27-form"
BX, BY, BZ = 2.8, 1.5, 0.3


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX, BY, BZ)))
    blanket_box(m, "edge", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xyY", seed=131, cut=0.2, crinkle=0.008, panels=(3, 1))
    # the anti-Earth face (-Z): a radiator; the Earth face (+Z): grey tiles, patches and a port
    radiator(m, V(0, 0, -BZ / 2 - 0.004), (0, 0, -1), (1, 0, 0), BX - 0.1, BY - 0.1, col="#C5CCD6", nl=7)
    tiles = []
    for i in range(7):
        for j in range(4):
            tiles.append(box(V(-BX / 2 + 0.2 + i * 0.4, -BY / 2 + 0.19 + j * 0.37, BZ / 2 + 0.006), (0.37, 0.34, 0.012), faces="Z"))
    m.add("tile", "body", "#8F97A3", merge(tiles))
    m.add("patch", "body", WHITE, merge([box(V(x, y, BZ / 2 + 0.03), (0.22, 0.22, 0.03)) for x, y in ((-1.0, 0.45), (-1.0, -0.45), (0.9, 0.45))]))
    m.add("port", "body", DARK, frustum(V(0.9, -0.4, BZ / 2 + 0.01), V(0.9, -0.4, BZ / 2 + 0.12), 0.1, 0.11, 14, caps=False))
    m.add("port-lens", "mirror", "#1A2230", disc(V(0.9, -0.4, BZ / 2 + 0.02), (0, 0, 1), 0.095, 14))
    tracker(m, V(-BX / 2, -0.5, 0.0), (-1, -0.3, 0.4), r=0.035)
    tracker(m, V(-BX / 2, -0.25, 0.0), (-1, 0.0, 0.5), r=0.035)
    whip(m, V(-BX / 2 + 0.1, BY / 2 - 0.1, BZ / 2), (-0.3, 0.3, 1), 0.4)
    sensor(m, V(0.3, BY / 2 + 0.005, 0.0), (0, 1, 0), r=0.03, h=0.03)
    thrusters(m, [V(-BX / 2 - 0.005, y, 0) for y in (-0.6, 0.6)], (-1, 0, 0), r=0.02, length=0.05)
    # THE WING: one wing of five panels out of +X on a short yoke, cells to +Y, the panel's width across Z
    x0 = BX / 2
    m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + 0.1, 0, 0), 0.07, 0.06, 10))
    m.add("yoke", "body", "#2A2D33", merge([rod((x0 + 0.1, 0, 0), (x0 + 0.35, 0, k * 0.45), 0.014, 5) for k in (-1, 1)]))
    xs = x0 + 0.35
    for i in range(5):
        panel(m, (xs + 0.68, 0, 0), (1, 0, 0), (0, 0, -1), 1.36, 1.3, (8, 8))
        xs += 1.4
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
