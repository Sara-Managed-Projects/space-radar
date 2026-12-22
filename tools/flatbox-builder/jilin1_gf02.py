"""Jilin-1 Gaofen-02 (Chang Guang's 200 kg class imagers: JILIN-1 GAOFEN 2A, 2B, 2D, 2F): forge #174, redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the camera's foot on the Earth face (+Z), the drum deck and the wings' cells to the sky (-Z).

PUBLISHED (Chang Guang's own pages, read 2026-12-22): Jilin-1 GF02A launched 13 November 2019 on a KZ-1A from Jiuquan, GF02B on
7 December 2019 on a KZ-1A from Taiyuan; 535 km sun-synchronous orbit; better than 0.75 m panchromatic and 3 m multispectral over a
swath of more than 40 km; push-broom; up to 45 degrees off track; a long-focal-length optical dual camera on a common reference
(jl1.cn/EWeb product pages 680 and 681). The 0.75 m Gaofen-02 series is of the 200 kg class (jl1.cn product page 4250).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's renditions of GF02A and GF02B and of the series on its own pages; not free, in no
file): a tall column in gold foil with its four long edges cut back, a seam down one face; at one end a deck carrying a wide raised
drum, its inside copper, with small antennas and fittings at the deck's corners; one long single panel out of each side near that
end, flat across the column, its cells on the drum's side (so that end is the sky end here); a round port low on one face; a narrower
step at the other end with small fittings, where the camera looks out (not shown in the renditions: its opening is ours).
OURS (not published): every size: the 0.8 x 0.74 x 1.3 m column, its 0.13 m chamfers, the 0.32 m drum, the 1.35 x 0.62 m panels.
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-gf02"
BX, BY, BZ, CH = 0.8, 0.74, 1.3, 0.13
CELL = "#2C3A8C"
COPPER = "#B8743A"


def build():
    m = Model("jilin1-gf02")
    zt, zb = BZ / 2, -BZ / 2
    jilin.column(m, "body-foil", BX, BY, CH, zb, zt, FOIL_GOLD, seed=42, crinkle=0.018, cap_col="#9C7A34")
    # the sky deck (-Z): the raised drum, copper inside; antennas, boxes and a tracker at the corners
    jilin.ring_deck(m, (0, 0, zb), (0, 0, -1), 0.32, 0.11, FOIL_GOLD[2], COPPER)
    m.add("deck-boxes", "foil", FOIL_GOLD[1], merge([box((sx * 0.29, sy * 0.26, zb - 0.04), (0.1, 0.09, 0.08), faces="xXyYz")
                                                     for sx, sy in ((1, 1), (-1, -1))]))
    m.add("antennas", "body", DARK, merge([frustum((x, y, zb), (x, y, zb - 0.16), 0.018, 0.01, 8) for x, y in ((0.29, -0.26), (-0.29, 0.26))]))
    m.add("antenna-tips", "body", "#E8E6DE", merge([frustum((x, y, zb - 0.16), (x, y, zb - 0.2), 0.022, 0.0, 8) for x, y in ((0.29, -0.26), (-0.29, 0.26))]))
    tracker(m, (BX / 2 - 0.02, 0.0, zb + 0.12), (1, 0.3, -0.5), up=(0, 0, 1), r=0.032)
    # the round port low on +Y, toward the Earth end
    m.add("port-rim", "body", "#8E6A30", frustum((0.12, BY / 2 + 0.01, 0.22), (0.12, BY / 2 + 0.05, 0.22), 0.075, 0.07, 16, caps=False))
    m.add("port", "body", "#14171C", disc((0.12, BY / 2 + 0.03, 0.22), (0, 1, 0), 0.07, 16))
    # the Earth end (+Z): a narrower blanketed step with the camera's opening, fittings and four short struts
    flib.blanket_box(m, "step-foil", (0, 0, zt + 0.08), (0.5, 0.46, 0.14), FOIL_GOLD, faces="xXyYZ", seed=44, panels=(1, 1), crinkle=0.012)
    m.add("aperture-rim", "body", DARK, frustum((0, 0, zt + 0.15), (0, 0, zt + 0.19), 0.17, 0.17, 20, caps=False))
    m.add("aperture", "mirror", "#1A2230", disc((0, 0, zt + 0.165), (0, 0, 1), 0.17, 20))
    m.add("struts", "body", "#8E959F", merge([rod((sx * 0.2, sy * 0.18, zt + 0.12), (sx * 0.3, sy * 0.28, zt + 0.26), 0.012, 6)
                                             for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("strut-pads", "body", DARK, merge([box((sx * 0.3, sy * 0.28, zt + 0.27), (0.05, 0.05, 0.02)) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("fittings", "body", "#B07A4A", merge([box((-BX / 2 - 0.02, y, zt - 0.2), (0.04, 0.06, 0.08)) for y in (-0.15, 0.1)]))
    # the wings: a drive out of each side near the sky end, one long panel flat across the column, cells to the sky (-Z)
    zw = zb + 0.2
    for s in (-1, 1):
        m.add("sada", "body", DARK, frustum((s * (BX / 2), 0, zw), (s * (BX / 2 + 0.12), 0, zw), 0.045, 0.04, 10))
        m.add("yoke", "body", "#C9CED4", merge([rod((s * (BX / 2 + 0.12), 0, zw), (s * (BX / 2 + 0.2), k * 0.22, zw), 0.012, 6) for k in (-1, 1)]))
        jilin.panel(m, (s * (BX / 2 + 0.2 + 0.675), 0, zw), (1, 0, 0), (0, -1, 0), 1.35, 0.62, (17, 8), CELL,
                    frame_col="#5A4A32", back_col="#3A3F48", line_col="#6A78A8", label="panel")
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
