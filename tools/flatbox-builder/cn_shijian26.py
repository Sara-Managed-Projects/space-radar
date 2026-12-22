"""Shijian-26 (SJ-26), an Earth-observation craft of 2025 in a sun-synchronous low orbit (GCAT's maker: HARB/DFH).

Metres, the app's axes: +Z the Earth face with the camera, the wings along X, the cells to +Y.

PUBLISHED: Earth observation and environmental management, launched 29 May 2025 to a sun-synchronous orbit (en.wikipedia.org Shijian,
CC BY-SA 4.0); McDowell's GCAT (CC BY 4.0, S64199): maker HARB/DFH, bus 'CAST-968?', 1,500 kg, 3.0 m long, 2.0 m across, 12 m over the wings.
READ OFF PICTURES, LOOKED AT ONLY: the photograph of SJ-26 in orbit taken by a commercial imaging satellite (Maxar's WorldView
Legion image of 3 Jun 2025, as leonarddavid.com reproduces it, all rights reserved, read 2026-12-22): a compact box wrapped in bright gold and silver foil, an instrument housing with
silver blanket on its top; two wings of two dark panels, each panel cut into three rows of two modules by light frames, held off the box by
thin V-shaped yokes.
OURS (not published): the box's 1.6 x 1.8 x 2.0 m, the camera housing's size and its round aperture, the panels' 2.0 x 2.3 m (the length
from GCAT's 12 m span), the small parts and their places.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "shijian-26"
SX, SY, SZ = 1.6, 1.8, 2.0
SPAN = 12.0
DARKCELL = "#1F2738"


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    m.add("structure", "body", k.GREY, k.box((0, 0, 0), (SX - 0.06, SY - 0.06, SZ - 0.06)))
    k.flib.blanket_box(m, "blanket", (0, 0, 0), (SX, SY, SZ), k.flib.FOIL_GOLD, faces="yYz", seed=5, cut=0.2, crinkle=0.022)
    k.flib.blanket_box(m, "blanket-silver", (0, 0, 0), (SX, SY, SZ), k.flib.FOIL_SILVER, faces="xX", seed=9, cut=0.2, crinkle=0.022)
    # the camera housing on the Earth face: a silver-blanketed box, a round aperture with a black baffle
    hc = V(0.0, 0.1, zf + 0.45)
    k.flib.blanket_box(m, "camera-box", hc, (1.2, 1.1, 0.9), k.flib.FOIL_SILVER, faces="xXyY", seed=13, cut=0.16, crinkle=0.02, panels=(1, 1))
    m.add("camera-core", "body", k.GREY, k.box(hc, (1.12, 1.02, 0.88)))
    m.add("camera-baffle", "body", k.BLACK, k.frustum(hc + V(0, 0, 0.45), hc + V(0, 0, 0.75), 0.38, 0.42, 20, caps=False))
    m.add("camera-lens", "body", "#2A3240", k.disc(hc + V(0, 0, 0.47), (0, 0, 1), 0.37, 20))
    k.flib.tracker(m, V(-0.55, -0.7, zf), (-0.4, -0.5, 1.0))
    k.flib.tracker(m, V(-0.35, -0.75, zf), (0.2, -0.6, 1.0))
    m.add("antenna", "body", k.WHITE, k.merge([k.frustum(V(x, 0.7, -zf), V(x, 0.7, -zf - 0.2), 0.05, 0.08, 8) for x in (-0.5, 0.5)]))
    m.add("adapter", "body", k.SILVER_D, k.frustum(V(0, 0, -zf), V(0, 0, -zf - 0.12), 0.5, 0.5, 24, caps=False))
    # wings: two dark panels each, the cell field cut into 3 x 2 modules, on a V yoke
    pl = k.gp.panel_len(SPAN, SX, 2, yoke=0.7, sada=0.2)
    for sgn in (-1, 1):
        x0 = sgn * (SX / 2 + 0.05)
        k.wing(m, sgn, x0, 2, pl, 2.0, (3, 2), yoke_len=0.7, sada_len=0.2, sada_r=0.1)
    return palette(m, {**FOLDS, (None, k.CELL): DARKCELL, (None, "#2A3240"): k.BLACK, (None, "#1A2230"): k.BLACK, (None, "#1E2025"): k.BLACK, (None, "#2E3238"): k.BLACK,
                       (None, "#9AA1AB"): k.SILVER_D})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
