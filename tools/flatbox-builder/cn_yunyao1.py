"""Yunyao-1, Yunyao Aerospace's commercial GNSS radio-occultation weather smallsats (the constellation's first phase, from 2022 on
many small launchers).

Metres, the app's axes: the long body along X, the solar panel over the broad face with its cells to +Y, the face with the row of
grey antenna blocks to +Z (the Earth side; its true pointing is not published).

PUBLISHED: Xinhua (12 Apr 2025): each craft about 30 kg, a few million yuan, every one carrying a GNSS occultation payload; the
constellation 90 craft. Gunter's Space Page (yunyao-1-18.htm): GNSS-RO and IR imager payloads, solar array and batteries. WMO
OSCAR: a constellation of nano-satellites for GNSS-RO sounding. GCAT (McDowell, CC BY 4.0): maker CGSTL, bus YY-1, "Box + pan"
(its masses of 500 and 50 kg are marked doubtful).
READ OFF PICTURES, LOOKED AT ONLY: the onboard camera frame of two Yunyao-1 craft separating from the Gravity-1 stage (Jan 2024),
on Gunter's page: a long flat box, its sides in silver blanket edged with gold film, a dark solar panel lying over its broad face
and overhanging it a little, the panel's cells cut by light lines; on one long side a row of four grey square blocks (the
occultation and positioning antennas); a small cylinder at one end; the far side bare silver.
OURS (not published): the body's 0.9 x 0.28 x 0.45 m (for ~30 kg), the panel's 1.0 x 0.55 m, every part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel

FILE_ID = "yunyao-1"
BX, BY, BZ = 0.9, 0.28, 0.45
DARK = "#1E2126"
GREY = "#8F97A3"
CELL = "#1B2236"
SUB = "#2A2D33"
LINE = "#9AA3B2"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="xXyzZ", seed=3, cut=0.09, crinkle=0.01, panels=(2, 1))
    # gold film edging the long faces
    gold = []
    for sz in (-1, 1):
        for sy in (-1, 1):
            gold.append(box((0, sy * (BY / 2 - 0.01), sz * (BZ / 2 + 0.012)), (BX, 0.035, 0.006)))
    for sx in (-1, 1):
        gold.append(box((sx * (BX / 2 - 0.02), 0, BZ / 2 + 0.012), (0.04, BY, 0.006)))
        gold.append(box((sx * (BX / 2 - 0.02), -BY / 2 - 0.012, 0), (0.04, 0.006, BZ)))
    m.add("gold-edge", "foil", FOIL_GOLD[0], merge(gold))
    m.add("gold-patch", "foil", FOIL_GOLD[2], box((0.25, -BY / 2 - 0.014, 0.05), (0.25, 0.006, 0.2)))
    # +Z: four grey antenna blocks in a row
    m.add("ro-antenna", "body", "#A9B0B9", merge([box((-BX / 2 + 0.12 + (BX - 0.24) * k / 3, 0.0, BZ / 2 + 0.03), (0.16, 0.18, 0.04)) for k in range(4)]))
    m.add("ro-antenna-face", "body", GREY, merge([box((-BX / 2 + 0.12 + (BX - 0.24) * k / 3, 0.0, BZ / 2 + 0.052), (0.12, 0.14, 0.004)) for k in range(4)]))
    # -X end: a small cylinder (thruster or antenna), +X end a small box
    m.add("end-cyl", "body", "#C9CED6", frustum((-BX / 2 - 0.01, 0.0, 0.1), (-BX / 2 - 0.09, 0.0, 0.1), 0.035, 0.035, 12))
    m.add("end-box", "body", GREY, box((BX / 2 + 0.03, 0.0, -0.1), (0.05, 0.08, 0.08)))
    tracker(m, V(BX / 2 - 0.1, -BY / 2, -BZ / 2 + 0.08), (0.3, -1, -0.5), up=(0, 0, 1), r=0.022)
    # -Z: a separation plate
    m.add("sep", "body", GREY, box((0, 0, -BZ / 2 - 0.02), (0.3, 0.16, 0.02)))
    # THE PANEL over the +Y face, overhanging a little, cells to +Y, light lines across
    pc = V(0, BY / 2 + 0.03, 0)
    pw, ph = 1.0, 0.55
    for role, col, mesh in cell_panel(pc, (1, 0, 0), (0, 0, -1), pw, ph, (10, 4), 0.01, SUB, cell_col=CELL, thick=0.02, back_col=SUB, border=0.02):
        m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)
    lines = [box((-pw / 2 + pw * k / 4, pc[1] + 0.016, 0), (0.008, 0.004, ph - 0.04)) for k in (1, 2, 3)]
    lines += [box((0, pc[1] + 0.016, 0.0), (pw - 0.04, 0.004, 0.008))]
    m.add("panel-line", "body", LINE, merge(lines))
    m.add("panel-post", "body", GREY, merge([box((sx * 0.35, BY / 2 + 0.01, sz * 0.15), (0.03, 0.02, 0.03)) for sx in (-1, 1) for sz in (-1, 1)]))
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
