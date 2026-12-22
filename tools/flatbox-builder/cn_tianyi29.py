"""Tianyi-29 (Dizhi-1), China University of Geosciences (Wuhan)'s hyperspectral geology smallsat, built on a Spacety bus and launched on
17 May 2025 on a Zhuque-2E (COSPAR 2025-103A).

Metres, the app's axes: +Z the Earth face (the top in the photograph, where the red aperture covers sit), the wings along X, the
cells to +Y (the photographed face of the body faces the same way as the cells).

PUBLISHED: Spacety's launch note (en.spacety.com, "SPACETY's 20th Space Mission", June 2025): a hyperspectral geological remote
sensing smallsat, 410-2480 nm, with an integrated opto-mechanical camera and a TDI multispectral visible camera. GCAT (McDowell,
CC BY 4.0): Dizhi-1 / Tianyi-29, 50 kg ?, 0.5 m long, 0.3 m across, 1.0 m span.
READ OFF PICTURES, LOOKED AT ONLY: Spacety's photograph of the craft in an anechoic chamber (same note): a squat box in blue-silver
blanket with gold-taped edges; on its face a large square panel in blue-silver film framed in copper-gold film; on the top two
red-orange covers on a gold block; a small gold-wrapped box low on the face; a wing each side of two panels side by side, dark blue
cells (5 across, 11 up) on a brown substrate with a few bare brown cut-outs, the panels taller than the body.
OURS (not published): the body's 0.50 x 0.42 x 0.48 m, the panels' 0.42 x 0.66 m, every part's size and place, the back of the
craft (not seen).
"""
import flib
from flib import *  # noqa: F401,F403
from lib import cell_panel
import cn_clear  # noqa: E402

FILE_ID = "tianyi-29-dizhi"
BX, BY, BZ = 0.50, 0.42, 0.48
SUB = "#5A3E26"        # brown panel substrate
CELL = "#1B2440"       # dark blue cells
DARK = "#1E2126"
GREY = "#8F97A3"
RED = "#D0452E"
FILM_BLUE = ("#A9B8C8", "#97A9BC", "#B7C4D2")   # blue-silver film as photographed
COPPER = "#B8743A"


def panel(m, c, u, v, su, sv, cells):
    for role, col, mesh in cell_panel(c, u, v, su, sv, cells, 0.01, SUB, cell_col=CELL, thick=0.014, back_col=SUB, border=0.02):
        m.add("solar-panel" if role == "solar-panel" else "panel-frame", role, col, mesh)


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FILM_BLUE, faces="yY", seed=4, cut=0.08, crinkle=0.008, panels=(1, 1))
    blanket_box(m, "blanket-gold", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXzZ", seed=6, cut=0.08, crinkle=0.008, panels=(1, 1))
    # gold tape along the body's vertical edges
    m.add("edge-tape", "foil", FOIL_GOLD[0], merge([cn_clear.rail((sx * BX / 2, sy * BY / 2, 0), (0.03, 0.03, BZ + 0.01)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the face (+Y): a big square of blue-silver film framed in copper-gold film, its top edge flared
    fy = BY / 2 + 0.012
    m.add("face-frame", "foil", COPPER, merge([box((0, fy, 0.13), (0.4, 0.012, 0.03)), box((0, fy, -0.12), (0.34, 0.012, 0.03)),
                                              box((-0.185, fy, 0.005), (0.03, 0.012, 0.25), R=rot((0, 1, 0), -8)), box((0.185, fy, 0.005), (0.03, 0.012, 0.25), R=rot((0, 1, 0), 8))]))
    blanket(m, "face-panel", (0, fy + 0.004, 0.01), (1, 0, 0), (0, 0, -1), 0.32, 0.22, FILM_BLUE, seed=9, cut=0.07, crinkle=0.01, panels=(1, 1))
    m.add("face-box", "foil", FOIL_GOLD[2], box((0.02, fy + 0.03, -0.18), (0.09, 0.06, 0.07)))
    m.add("face-box-lens", "body", DARK, box((0.02, fy + 0.062, -0.18), (0.05, 0.004, 0.04)))
    # the top (+Z): a gold block with two red-orange aperture covers
    tz = BZ / 2
    m.add("top-block", "foil", FOIL_GOLD[1], box((0.02, 0.1, tz + 0.04), (0.16, 0.1, 0.06)))
    for sx in (-1, 1):
        a = V(0.02 + sx * 0.045, 0.1, tz + 0.07)
        ax = unit(V(sx * 0.35, 0, 1))
        m.add("cover", "body", RED, frustum(a, a + ax * 0.05, 0.03, 0.03, 12))
    tracker(m, V(-0.17, -0.12, tz + 0.01), (-0.3, -0.4, 1), up=(1, 0, 0), r=0.025)
    # the bottom (-Z): separation ring and a thruster
    m.add("sep-ring", "body", GREY, frustum((0, 0, -BZ / 2 - 0.015), (0, 0, -BZ / 2 - 0.05), 0.12, 0.12, 20, caps=False))
    m.add("sep-ring", "body", GREY, disc((0, 0, -BZ / 2 - 0.05), (0, 0, -1), 0.13, 20, r_in=0.1))
    # THE WINGS: two panels side by side each side, cells to +Y, a hinge bracket at each joint
    pw, ph = 0.42, 0.66
    zc = 0.06
    for s in (-1, 1):
        for k in range(2):
            xc = s * (BX / 2 + 0.03 + pw / 2 + k * (pw + 0.02))
            panel(m, (xc, 0.0, zc), (1, 0, 0), (0, 0, -1), pw, ph, (5, 11))
        m.add("hinge", "body", GREY, merge([box((s * (BX / 2 + 0.015 + k * (pw + 0.02)), 0, zc + dz), (0.04, 0.03, 0.05)) for k in (0, 1) for dz in (-0.22, 0.22)]))
    harness(m, [(0.22, BY / 2 + 0.02, 0.1), (0.2, BY / 2 + 0.025, -0.05), (0.15, BY / 2 + 0.02, -0.2)], 0.006, "#E6E8E6")
    return palette(m, {(None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#1A2230"): CELL})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
