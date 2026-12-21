"""Jilin-1 Kuanfu-02 (Chang Guang's 230 kg wide-swath imagers: JILIN-1 KUANFU 02A and the six 02B): forge #174.

Metres, the app's axes for a satellite: the camera's foot on the Earth face (+Z), the wings along X with their cells away from the
Earth (-Z).

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 230 kg, the first of a new Chang Guang generation, a wide-swath camera of
150 km at 0.5 m; 02A launched 25 August 2023, 02B-01 to 06 together on 20 September 2024.
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition as Gunter's Space Page prints it; not free, in no file): a yellow body
narrowing in a step to a yellow foot, a white top block with small fittings and a round boss; two wings of two panels each out of
the white block, flat, the cells dark under an orange-gold grid of lines; small pads at the foot's corners.
OURS (not published): every size: the 0.9 x 0.8 x 0.7 m body, the 0.5 m foot, the 0.85 x 0.6 m panels.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-kuanfu02"
YEL = "#E4C428"
WHITE = "#E8E9E6"
CELL = "#2A2418"


def build():
    m = Model("jilin1-kuanfu02")
    m.add("body", "body", YEL, box((0, 0, 0.05), (0.9, 0.8, 0.7)))
    m.add("foot", "body", "#D6B520", box((0.1, 0, 0.6), (0.55, 0.6, 0.4)))
    m.add("foot-aperture", "mirror", "#1A2230", disc((0.1, 0, 0.805), (0, 0, 1), 0.16, 20))
    m.add("pads", "body", "#C9CED4", merge([box((x, y, 0.42), (0.06, 0.06, 0.04)) for x in (-0.4, 0.4) for y in (-0.36, 0.36)]))
    m.add("top", "body", WHITE, box((0, 0, -0.45), (1.0, 0.9, 0.3)))
    m.add("boss", "body", "#D7D9D6", frustum((0, 0.05, -0.6), (0, 0.05, -0.66), 0.12, 0.1, 16))
    m.add("fittings", "body", "#B9BEC4", merge([box((x, y, -0.61), (0.06, 0.06, 0.03)) for x, y in ((0.35, 0.3), (-0.35, 0.3), (0.35, -0.3), (-0.2, -0.3))]))
    m.add("logo", "body", "#2A2D33", box((0.12, -0.405, 0.1), (0.14, 0.01, 0.06)))
    tracker(m, (-0.4, -0.35, -0.61), (-0.3, -0.3, -1), up=(1, 0, 0), r=0.035)
    # two flat wings of two panels out of the white block, cells away from the Earth (-Z)
    for s in (-1, 1):
        for i in range(2):
            jilin.panel(m, (s * (0.5 + 0.05 + 0.43 + i * 0.88), 0, -0.45), (s, 0, 0), (0, -s, 0), 0.85, 0.6, (12, 9), CELL, frame_col="#D9A23A",
                        line_col="#C8862A", back_col="#3A3F48")
        m.add("hinge", "body", "#C9CED4", merge([box((s * (0.5 + 0.03), y, -0.45), (0.06, 0.05, 0.04)) for y in (-0.2, 0.2)]))
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
