"""Tianqi 6, SAST's (ASES) 50 kg IoT satellite on an L-shaped bus for Guodian Gaoke (TIANQI-6): forge #174.

Metres, the app's axes for a satellite: the antennas' face to the Earth (+Z), the hinged panel out of +Y, cells outward.

PUBLISHED (Gunter's Space Page, read 2026-12-21): 50 kg, an L-shaped bus, fixed solar arrays and batteries, ASES (SAST) for Guodian
Gaoke; launched 26 October 2020 on a CZ-2C from Xichang (2020-076D).
READ OFF A PHOTOGRAPH, LOOKED AT ONLY (the photograph as Gunter's Space Page prints it; not free, in no file): an L of two boxes in
gold foil, the tall one and the short one side by side; green circuit-board panels with black cells on their faces, a big one on the
tall box and a smaller one on the short box; on the short box's end two gold patch antennas, a grey round port and a small square;
an orange handle on the top.
OURS (not published): every size: the tall box 0.36 x 0.3 x 0.62 m, the short box 0.36 x 0.3 x 0.36 m.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "tianqi-6"
GREEN = "#2E8A4A"
CELL = "#14161C"


def build():
    m = Model("tianqi-6")
    flib.blanket_box(m, "tall-foil", (0, -0.15, 0), (0.36, 0.3, 0.62), FOIL_GOLD, seed=131, panels=(1, 2))
    flib.blanket_box(m, "short-foil", (0, 0.15, 0.13), (0.36, 0.3, 0.36), FOIL_GOLD, seed=132, panels=(1, 1))
    # cell boards: the tall box's -X face, the short box's -X face
    jilin.panel(m, (-0.19, -0.15, 0), (0, -1, 0), (0, 0, 1), 0.3, 0.62, (9, 7), CELL, frame_col=GREEN, back_col=GREEN, line_col="#4AA868", thick=0.012, bd=0.015)
    jilin.panel(m, (-0.19, 0.15, 0.13), (0, -1, 0), (0, 0, 1), 0.3, 0.36, (3, 4), CELL, frame_col=GREEN, back_col=GREEN, line_col="#4AA868", thick=0.012, bd=0.015)
    jilin.panel(m, (0, -0.307, 0), (1, 0, 0), (0, 0, 1), 0.36, 0.62, (4, 7), CELL, frame_col=GREEN, back_col=GREEN, line_col="#4AA868", thick=0.012, bd=0.015)
    # the short box's Earth end: patches, a grey port, a square
    z = 0.315
    m.add("patches", "foil", "#D9B45A", merge([frustum((x, y, z), (x, y, z + 0.015), 0.035, 0.03, 12) for x, y in ((-0.1, 0.22), (0.1, 0.08))]))
    m.add("port-plate", "body", "#8E959F", disc((0.02, 0.15, z + 0.003), (0, 0, 1), 0.06, 14))
    m.add("port", "body", "#B9BEC4", box((0.06, 0.15, z + 0.02), (0.06, 0.05, 0.04)))
    m.add("square", "body", "#5A4A3C", box((-0.1, 0.06, z + 0.004), (0.05, 0.05, 0.008)))
    m.add("handle", "body", "#C8562A", merge([rod((x, -0.15, -0.31), (x, -0.15, -0.36), 0.008, 4) for x in (-0.1, 0.1)] + [rod((-0.1, -0.15, -0.36), (0.1, -0.15, -0.36), 0.008, 4)]))
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
