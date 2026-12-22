"""Jilin-1 Guangpu-01 and 02 (Chang Guang's 95 kg hyperspectral imagers, JILIN-1 09 and 10): forge #174.

Metres, the app's axes for a satellite: the cameras to the Earth (+Z), the fixed array as the flat sky deck, cells to the sky (-Z).

PUBLISHED (Gunter's Space Page, read 2026-12-21): 95 kg, a fixed solar array and batteries, a hyperspectral imager of 5 m over 150 km
in 26 bands; both launched 21 January 2019 on a CZ-11 (2019-005B and E).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition as Gunter's Space Page prints it; not free, in no file): a flat box, its
sky deck one big array of dark cells in an orange grid that overhangs the sides; gold-foiled sides; two yellow camera housings with
dark ends side by side under the deck on the Earth side; two small yellow boxes with white hole patterns; small fittings.
OURS (not published): every size: the 1.2 x 1.0 m deck, the 0.35 m depth, the housings.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-guangpu"
YEL = "#E2B828"
CELL = "#2A1E24"


def build():
    m = Model("jilin1-guangpu")
    flib.blanket_box(m, "body-foil", (0.1, 0, 0.0), (0.9, 0.8, 0.35), FOIL_GOLD, faces="xXyYZ", seed=111, panels=(2, 1))
    jilin.panel(m, (0, 0, -0.19), (0, 1, 0), (1, 0, 0), 1.0, 1.2, (12, 15), CELL, frame_col="#C8762A", back_col="#3A3F48", line_col="#D88A3A")
    for y in (-0.2, 0.2):
        m.add("camera-housing", "body", YEL, box((-0.25, y, 0.3), (0.45, 0.34, 0.26)))
        m.add("camera-end", "body", "#1C1E22", box((-0.25, y, 0.44), (0.4, 0.3, 0.02), faces="Z"))
        m.add("camera-lens", "mirror", "#1A2230", disc((-0.42, y, 0.3), (-1, 0, 0), 0.08, 12))
    m.add("small-boxes", "body", YEL, merge([box((-0.48, y, -0.05), (0.1, 0.14, 0.14)) for y in (-0.42, 0.42)]))
    m.add("hole-plates", "body", "#E4E6E3", merge([box((-0.535, y, -0.05), (0.005, 0.1, 0.1), faces="x") for y in (-0.42, 0.42)]))
    m.add("fittings", "body", "#8E959F", merge([frustum((x, y, 0.18), (x, y, 0.26), 0.03, 0.03, 8) for x, y in ((0.3, -0.3), (0.3, 0.3), (0.45, 0.0))]))
    tracker(m, (0.45, -0.3, 0.18), (0.4, -0.3, 1), up=(1, 0, 0), r=0.03)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
