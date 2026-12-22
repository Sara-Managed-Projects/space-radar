"""SuperView Neo-2 (Siwei Gaojing 2), China Siwei's radar satellites built by CAST (SUPERVIEW NEO-2 01 to 06): forge #174.

Metres, the app's axes for a satellite: the radar antenna on the Earth face (+Z), the long axis and the two wings along X, cells +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): radar (SAR) Earth observation, 540 kg, CAST3000B bus (marked uncertain there), two
deployable fixed solar arrays; 01 and 02 launched 15 July 2022, 03 and 04 on 24 November 2024, 05 and 06 on 25 March 2026.
READ OFF A PICTURE, LOOKED AT ONLY (CAST's rendition as Gunter's Space Page prints it; not free, in no file): a long gold-foil box
with a belt round its middle and dark fittings at its foot, the flat radar antenna under it as long as the box, one square blue
panel out of each end, small antennas on the top.
OURS (not published): every size: the 1.9 x 0.8 x 0.75 m box, the 2.1 x 0.9 m antenna, the 1.2 x 1.1 m panels.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "superview-neo2"
BX, BY, BZ = 1.9, 0.8, 0.75
DARK = "#2A2D33"
SILVER = "#C9D0D8"
CELL = "#22359A"


def build():
    m = Model("superview-neo2")
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, seed=22, panels=(3, 2))
    m.add("belt", "body", FOIL_GOLD[1], box((0, 0, 0.05), (BX + 0.08, BY + 0.08, 0.03), faces="xXyYzZ"))
    m.add("fittings", "body", DARK, merge([box((x, sy * (BY / 2 + 0.02), BZ / 2 - 0.06), (0.16, 0.04, 0.1)) for x in (-0.6, 0.6) for sy in (-1, 1)]))
    # the radar antenna: a silver panel of tiles on a thin dark frame, standing off the Earth face on brackets
    a0 = BZ / 2 + 0.07
    # its top is one surface cut into tiles and the frame between them (flib.flush_cells): no tile stands on the frame, so nothing fights
    m.add("sar-frame", "body", DARK, box((0, 0, a0), (2.1, 0.9, 0.05), faces="xXyYz"))
    tiles, gaps, rim = flush_cells((0, 0, a0 + 0.025), (1, 0, 0), (0, 1, 0), 2.1, 0.9, (8, 3), 0.012, 0.026)
    m.add("sar-tiles", "body", SILVER, tiles)
    m.add("sar-frame", "body", DARK, merge([gaps, rim]))
    m.add("sar-brackets", "body", DARK, merge([box((x, y, BZ / 2 + 0.02), (0.06, 0.06, 0.04)) for x in (-0.8, 0, 0.8) for y in (-0.3, 0.3)]))
    # the top: small antennas, a GNSS patch, the star trackers
    m.add("antennas", "body", DARK, merge([frustum((x, y, -BZ / 2), (x, y, -BZ / 2 - 0.08), 0.02, 0.012, 8) for x, y in ((0.2, 0.2), (0.45, -0.2), (-0.3, 0.25), (-0.6, -0.15))]))
    m.add("gnss", "body", "#E4E6E3", box((0.7, 0.15, -BZ / 2 - 0.01), (0.1, 0.1, 0.02)))
    tracker(m, (-0.75, 0.2, -BZ / 2 - 0.01), (0, 0.4, -1), up=(1, 0, 0), r=0.035)
    for s in (-1, 1):
        flib.array_wing(m, s, s * BX / 2, 1, 1.2, 1.1, (9, 10), yoke=0.12, gap=0.03, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#5A6A9A", sada_col=DARK, z=-0.05, thick=0.025, sada_r=0.06)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
