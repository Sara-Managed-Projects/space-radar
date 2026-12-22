"""Tianyi-35 (NCHU-1), Nanchang Hangkong University's multispectral water-and-environment smallsat, built on a Spacety bus and launched
on 17 May 2025 on a Zhuque-2E (COSPAR 2025-103C).

Metres, the app's axes: +Z the Earth face (the top in the photograph; the star trackers look out of the other end), the wings along
X, the cells to +Y (the photographed face of the body faces the same way as the cells).

PUBLISHED: Spacety's launch note (en.spacety.com, "SPACETY's 20th Space Mission", June 2025): an intelligent multispectral
ecological monitoring satellite whose camera is an off-axis three-mirror system on a CMOS detector. GCAT (McDowell, CC BY 4.0):
Nanchang hangkong 1 / Tianyi-35, 50 kg ?, 0.5 m long, 0.3 m across, 1.0 m span.
READ OFF PICTURES, LOOKED AT ONLY: Spacety's clean-room photograph of the craft (same note): a tall box in crinkled silver blanket
with gold film down its side edges; on its face an open square frame of machined bars with brackets at the corners (the camera's
mount), two small gold squares below it; gold film and a handle rail along the top; two gold-orange star-tracker baffles angled
out of the bottom; one tall panel each side, black cells (5 across, 11 up) on a brown substrate, hinged at the body's edge.
OURS (not published): the body's 0.46 x 0.40 x 0.72 m, the panels' 0.38 x 0.80 m, every part's size and place, the back of the
craft (not seen).
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel
import cn_clear  # noqa: E402

FILE_ID = "tianyi-35-nchu"
BX, BY, BZ = 0.46, 0.40, 0.72
SUB = "#5A3E26"
CELL = "#15181F"
DARK = "#1E2126"
GREY = "#8F97A3"
ALU = "#C9CED6"
ORANGE = "#D07A2A"


def panel(m, c, u, v, su, sv, cells):
    for role, col, mesh in cell_panel(c, u, v, su, sv, cells, 0.01, SUB, cell_col=CELL, thick=0.014, back_col=SUB, border=0.02):
        m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_SILVER, faces="yYzZ", seed=4, cut=0.08, crinkle=0.01, panels=(1, 2))
    blanket_box(m, "blanket-gold", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xX", seed=6, cut=0.08, crinkle=0.01, panels=(1, 2))
    m.add("edge-tape", "foil", FOIL_GOLD[0], merge([cn_clear.rail((sx * BX / 2, sy * BY / 2, 0), (0.035, 0.03, BZ + 0.01)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the face (+Y): the open square frame of machined bars with corner brackets
    fy = BY / 2 + 0.012
    zc, a = 0.06, 0.3
    bars = [box((0, fy + 0.03, zc + s * a / 2), (a + 0.03, 0.03, 0.025)) for s in (-1, 1)]
    bars += [box((s * a / 2, fy + 0.03, zc), (0.025, 0.03, a)) for s in (-1, 1)]
    bars += [box((s * (a / 2 - 0.05), fy + 0.03, zc), (0.012, 0.025, a - 0.02)) for s in (-1, 1)]
    bars += [box((sx * a / 2, fy + 0.015, zc + sz * a / 2), (0.035, 0.04, 0.035)) for sx in (-1, 1) for sz in (-1, 1)]
    m.add("frame", "body", ALU, merge(bars))
    m.add("frame-bracket", "body", GREY, merge([box((sx * (a / 2 + 0.04), fy + 0.02, zc + sz * (a / 2 - 0.03)), (0.05, 0.03, 0.06)) for sx in (-1, 1) for sz in (-1, 1)]))
    m.add("face-squares", "foil", FOIL_GOLD[2], merge([box((sx * 0.025, fy + 0.008, -0.2), (0.04, 0.006, 0.04)) for sx in (-1, 1)]))
    # the top (+Z): gold film and a handle rail
    tz = BZ / 2
    blanket(m, "top-gold", (0.0, 0.0, tz + 0.018), (1, 0, 0), (0, 1, 0), BX - 0.06, 0.14, FOIL_GOLD, seed=12, cut=0.07, crinkle=0.008, panels=(1, 1))
    rail = [rod((-0.15, BY / 2 - 0.03, tz), (-0.15, BY / 2 - 0.03, tz + 0.05), 0.008, 5), rod((0.15, BY / 2 - 0.03, tz), (0.15, BY / 2 - 0.03, tz + 0.05), 0.008, 5),
            rod((-0.15, BY / 2 - 0.03, tz + 0.05), (0.15, BY / 2 - 0.03, tz + 0.05), 0.008, 5)]
    m.add("rail", "body", ALU, merge(rail))
    m.add("top-box", "body", GREY, box((-0.12, -0.08, tz + 0.03), (0.08, 0.08, 0.05)))
    # the bottom (-Z): two gold-orange star-tracker baffles angled out, the separation ring
    for sx in (-1, 1):
        c = V(sx * 0.07, 0.06, -BZ / 2 - 0.02)
        n = unit(V(sx * 0.5, 0.6, -1))
        m.add("tracker-body", "body", DARK, box(c, (0.07, 0.07, 0.06)))
        m.add("tracker-baffle", "foil", ORANGE, frustum(c + n * 0.03, c + n * 0.14, 0.035, 0.05, 12, caps=False))
        m.add("tracker-lens", "mirror", "#1A2230", disc(c + n * 0.031, n, 0.03, 12))
    m.add("sep-ring", "body", GREY, frustum((0, -0.05, -BZ / 2 - 0.01), (0, -0.05, -BZ / 2 - 0.045), 0.1, 0.1, 20, caps=False))
    # THE WINGS: one tall panel each side, cells to +Y
    pw, ph = 0.38, 0.8
    for s in (-1, 1):
        panel(m, (s * (BX / 2 + 0.03 + pw / 2), 0.0, 0.0), (1, 0, 0), (0, 0, -1), pw, ph, (5, 11))
        m.add("hinge", "body", GREY, merge([box((s * (BX / 2 + 0.015), 0, dz), (0.04, 0.03, 0.05)) for dz in (-0.25, 0.0, 0.25)]))
    harness(m, [(0.2, BY / 2 + 0.02, 0.25), (0.21, BY / 2 + 0.025, 0.0), (0.18, BY / 2 + 0.02, -0.28)], 0.006, "#E6E8E6")
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
