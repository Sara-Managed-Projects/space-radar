"""CO3D (Airbus for CNES and Airbus), the four stereo imagers CO3D 1 to 4 launched together in July 2025: forge #174 (families).

Metres, the app's axes for a satellite: the telescope's aperture on the Earth face (+Z), the two wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-22): Airbus's S250 optical bus, the first agile all-electric platform derived from the
OneWeb bus; about 300 kg; two deployable solar arrays and batteries; an optical stereo imager of 50 cm resolution.
READ OFF A PICTURE, LOOKED AT ONLY (Airbus's rendition as Gunter's Space Page prints it; not free, in no file): a box wrapped in
black blanket, a field of cells on one upright face, the telescope's round aperture with a silver rim at the Earth end, a dark
radiator on the sky end, and two wings of one long dark panel each, straight out of opposite faces on short arms.
OURS (not published): every size: the 0.8 x 0.8 x 1.0 m box, the 1.3 x 0.8 m panels, the aperture's 0.24 m radius.
No coplanar layers: the cell field is the face itself (flib.flush_cells) and every fitting stands clear of the crinkled blanket.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "co3d"
B, H = 0.8, 1.0
BLACK = ["#1B1D21", "#24272C", "#2D3036"]
SILVER = "#B9BEC4"
DARK = "#2A2D33"
CELL = "#24345A"


def build():
    m = Model("co3d")
    # the box in black blanket on every face but -Y, where the body's cell field is the face itself
    flib.blanket_box(m, "body-foil", (0, 0, 0), (B, B, H), BLACK, faces="xXYzZ", seed=41, panels=(2, 2))
    m.add("body-frame", "body", DARK, box((0, 0, 0), (B, B, H), faces="y"))
    cm, lm, bm = flush_cells((0, -B / 2 - 0.004, 0), (-1, 0, 0), (0, 0, 1), B - 0.04, H - 0.04, (6, 8), 0.01, 0.03)
    m.add("body-cells", "solar-panel", CELL, cm)
    m.add("body-frame", "body", DARK, merge([lm, bm]))
    # the telescope's aperture on the Earth face: a short silver rim round a dark mouth, and its sun-shade lip
    ac = V(0.06, 0.04, H / 2 + 0.02)
    m.add("aperture-rim", "body", SILVER, frustum(ac, ac + V(0, 0, 0.1), 0.26, 0.26, 28, caps=False))
    m.add("aperture-lip", "body", SILVER, disc(ac + V(0, 0, 0.1), (0, 0, 1), 0.28, 28, r_in=0.24))
    m.add("aperture", "mirror", "#101318", disc(ac + V(0, 0, 0.04), (0, 0, 1), 0.24, 28))
    m.add("fittings", "body", SILVER, merge([box((x, y, H / 2 + 0.04), (0.08, 0.06, 0.06)) for x, y in ((-0.3, 0.3), (-0.3, -0.28))]))
    # the sky end: a dark radiator plate held off the blanket, the separation ring
    m.add("radiator", "body", "#3A4250", box((0, 0.05, -H / 2 - 0.035), (0.5, 0.36, 0.02)))
    m.add("adapter", "body", DARK, frustum((0, 0, -H / 2 - 0.02), (0, 0, -H / 2 - 0.07), 0.12, 0.11, 18, caps=False))
    flib.tracker_clear(m, (0.3, 0.3, -H / 2 - 0.04), (0.3, 0.4, -1), up=(1, 0, 0), r=0.03)
    # two wings of one long dark panel each, straight out of +/-X on short arms
    for s in (-1, 1):
        flib.array_wing(m, s, s * (B / 2 + 0.02), 1, 1.3, 0.8, (8, 6), yoke=0.22, gap=0.03, cell_col=CELL, frame_col="#3A3F48",
                        back_col="#2A2D33", line_col="#3E4A66", sada_col=SILVER, z=0.15, thick=0.025, sada_r=0.05, flush=True)
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
