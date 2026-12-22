"""Tianqi 14 and 15, Guodian Gaoke's 50 kg IoT satellites of the series drawn on Gunter's 'Tianqi 7, 8, 9, 13, 14, 15' page
(TIANQI-14 and TIANQI-15): forge #174.

Metres, the app's axes for a satellite: the whip and the UHF antenna to the Earth (+Z), the two panels along X, cells on +Y.

PUBLISHED (Gunter's Space Page, read 2026-12-21): about 50 kg, Guodian Gaoke as contractor and operator, solar arrays and batteries;
Tianqi 14 launched 18 June 2021 (2021-055E), Tianqi 15 on 19 July 2021 (2021-065B).
READ OFF A DRAWING, LOOKED AT ONLY (an engineering drawing as that page prints it, in flat colours; not free, in no file): a box, half
dark and half a pale radiator face with small units; an orange-gold top deck with small horn antennas; two square panels on orange
arms out of the sides; a whip and a cup antenna under the foot.
OURS (not published): every size: the 0.45 x 0.4 x 0.4 m box, the 0.5 x 0.6 m panels; the cells' side and colour.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "tianqi-8"
CELL = "#1F2A4A"


def build():
    m = Model("tianqi-8")
    m.add("body-dark", "body", "#2A2D33", box((-0.11, 0, 0), (0.23, 0.4, 0.4)))
    m.add("body-pale", "body", "#C8D8CC", box((0.115, 0, 0), (0.22, 0.4, 0.4)))
    m.add("units", "body", "#8E959F", merge([box((0.115, 0.205, z), (0.08, 0.02, 0.06)) for z in (-0.1, 0.05)] + [box((0.23, y, 0.08), (0.02, 0.08, 0.08)) for y in (-0.1, 0.1)]))
    m.add("red-unit", "body", "#B03A3A", box((0.15, 0.21, -0.15), (0.08, 0.02, 0.06)))
    flib.blanket_box(m, "deck-foil", (0, 0, -0.215), (0.46, 0.41, 0.03), FOIL_AMBER, seed=121, panels=(1, 1))
    m.add("horns", "foil", "#CF8A42", merge([frustum((x, 0.05, -0.23), (x, 0.05, -0.3), 0.02, 0.035, 8) for x in (-0.05, 0.03)]))
    m.add("whip", "body", "#2A2D33", rod((0.15, -0.12, 0.2), (0.15, -0.12, 0.5), 0.006, 4))
    m.add("uhf-cup", "body", "#8A7AA8", frustum((0.12, 0.1, 0.2), (0.12, 0.1, 0.28), 0.04, 0.05, 10))
    m.add("harness", "body", "#D8C870", merge([rod((0.0, 0.0, 0.2), (0.02 * k, 0.03 * k, 0.45), 0.004, 4) for k in (-1, 1)]))
    tracker(m, (-0.15, -0.21, -0.1), (-0.3, -1, -0.3), up=(0, 0, 1), r=0.02)
    for s in (-1, 1):
        m.add("arm", "body", "#C8762A", rod((s * 0.225, 0, -0.1), (s * 0.33, 0, -0.1), 0.012, 6))
        jilin.panel(m, (s * (0.33 + 0.25), 0, -0.1), (1, 0, 0), (0, 0, -1), 0.5, 0.6, (5, 6), CELL, frame_col="#B9BEC6", back_col="#9AA1AB", line_col="#4A5A8A")
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
