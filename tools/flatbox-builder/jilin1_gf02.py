"""Jilin-1 Gaofen-02 (Chang Guang's 230 kg imagers: JILIN-1 GAOFEN 2A, 2B, 2D, 2F): forge #174.

Metres, the app's axes for a satellite: the camera's aperture on the Earth face (+Z), the wings along X with their cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 230 kg, 0.75 m panchromatic and better than 3 m multispectral over a 40 km swath
from 535 km, push-broom, up to 45 degrees off track.
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition as Gunter's Space Page prints it; not free, in no file): a tall body in
gold foil with bevelled long edges, a raised round ring set in the top deck, a round port low on one face; one long single panel each
side, out from near the top; small antennas and trackers on the top; a narrower box under the foot.
OURS (not published): every size: the 0.8 x 0.7 x 1.2 m body, the 1.4 x 0.6 m panels.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-gf02"
BX, BY, BZ = 0.8, 0.7, 1.2
CELL = "#2C3A8C"


def build():
    m = Model("jilin1-gf02")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, seed=42, panels=(2, 2), crinkle=0.016)
    # bevelled long edges: gold strips set across the corners
    m.add("bevels", "foil", FOIL_GOLD[2], merge([box((sx * (BX / 2 - 0.02), sy * (BY / 2 - 0.02), 0), (0.1, 0.1, BZ - 0.02), rot((0, 0, 1), 45)) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("foot-box", "foil", FOIL_GOLD[1], box((0, 0, BZ / 2 + 0.12), (0.5, 0.45, 0.24)))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, BZ / 2 + 0.245), (0, 0, 1), 0.17, 20))
    m.add("aperture-ring", "body", DARK, torus((0, 0, BZ / 2 + 0.245), (0, 0, 1), 0.18, 0.015, 20, 4))
    # the top deck (-Z): the raised ring, antennas, trackers
    m.add("deck-ring", "foil", "#B07A3A", frustum((0, 0, -BZ / 2), (0, 0, -BZ / 2 - 0.05), 0.26, 0.24, 24, caps=False))
    m.add("deck-ring-floor", "body", "#8E6A30", disc((0, 0, -BZ / 2 - 0.02), (0, 0, -1), 0.24, 24))
    m.add("antennas", "body", DARK, merge([frustum((x, y, -BZ / 2), (x, y, -BZ / 2 - 0.12), 0.02, 0.012, 8) for x, y in ((0.32, 0.25), (-0.3, -0.27))]))
    tracker(m, (0.3, -0.28, -BZ / 2 - 0.01), (0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    tracker(m, (-0.32, 0.27, -BZ / 2 - 0.01), (-0.3, 0.3, -1), up=(1, 0, 0), r=0.035)
    m.add("port", "body", DARK, disc((BX / 2 + 0.005, 0.1, 0.1), (1, 0, 0), 0.06, 14))
    for s in (-1, 1):
        flib.array_wing(m, s, s * BX / 2, 1, 1.4, 0.6, (7, 16), yoke=0.08, gap=0.03, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#6A78A8", sada_col=DARK, z=-0.35, thick=0.025, sada_r=0.05)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
