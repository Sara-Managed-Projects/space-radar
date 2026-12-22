"""Jilin-1 Gaofen-03 (Chang Guang's 42 kg pushbroom imagers: JILIN-1 GAOFEN 3A and the operational 03D series): forge #174.

Metres, the app's axes for a satellite: the camera's aperture on the Earth face (+Z), the wing in the X-Z plane with its cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 42 kg, a pushbroom imager better than 1 m panchromatic and 4 m multispectral over a
17 km swath; 03A the prototype (5 June 2019), 03D the operational version, 54 of them launched July 2021 to May 2026.
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition of 03A as Gunter's Space Page prints it; not free, in no file): a body
wrapped in loose gold foil, rounded on its long edges; a two-panel wing on one side: one panel lies on the body's broad face, the
other is hinged out beside it in the same plane; the panels dark blue, cells in a fine grid; two small gold horn antennas at the
top; a round aperture at the foot, a copper fitting on the side.
OURS (not published): every size: the 0.45 x 0.32 x 0.85 m body, the 0.85 x 0.55 m panels.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-gf03"
BX, BY, BZ = 0.45, 0.32, 0.85
CELL = "#2C3A8C"


def build():
    m = Model("jilin1-gf03")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, seed=41, panels=(1, 2), crinkle=0.018)
    m.add("edge-foil", "foil", FOIL_GOLD[2], merge([frustum((sx * BX / 2, -BY / 2 + 0.06, -BZ / 2), (sx * BX / 2, -BY / 2 + 0.06, BZ / 2), 0.06, 0.06, 10, caps=False) for sx in (-1, 1)]))
    # the camera's aperture at the foot (+Z), the horns at the top (-Z), the copper fitting on -X
    m.add("aperture-ring", "body", DARK, frustum((0, -0.02, BZ / 2), (0, -0.02, BZ / 2 + 0.03), 0.13, 0.13, 20, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0, -0.02, BZ / 2 + 0.02), (0, 0, 1), 0.12, 20))
    m.add("horns", "foil", "#D9B45A", merge([frustum((x, -0.05, -BZ / 2 - 0.02), (x, -0.05, -BZ / 2 - 0.12), 0.03, 0.045, 10) for x in (-0.08, 0.06)]))
    m.add("horn-base", "body", DARK, box((-0.01, -0.05, -BZ / 2 - 0.01), (0.22, 0.1, 0.02)))
    m.add("fitting", "body", "#B07A4A", box((-BX / 2 - 0.03, 0, 0.25), (0.05, 0.08, 0.08)))
    tracker(m, (BX / 2 - 0.08, -BY / 2 - 0.01, -BZ / 2 + 0.12), (0.2, -1, -0.4), up=(0, 0, 1), r=0.03)
    # the wing: one panel on the +Y face, the other hinged out along +X beside it
    y = BY / 2 + 0.03
    jilin.panel(m, (0.02, y, 0), (1, 0, 0), (0, 0, -1), 0.55, 0.85, (11, 17), CELL)
    jilin.panel(m, (0.02 + 0.58, y, 0), (1, 0, 0), (0, 0, -1), 0.55, 0.85, (11, 17), CELL)
    m.add("hinges", "body", "#C9CED4", merge([box((0.02 + 0.29, y, z), (0.05, 0.04, 0.06)) for z in (-0.3, 0.3)]))
    m.add("standoffs", "body", DARK, merge([box((x, BY / 2 + 0.01, z), (0.03, 0.02, 0.03)) for x in (-0.15, 0.15) for z in (-0.3, 0.3)]))
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
