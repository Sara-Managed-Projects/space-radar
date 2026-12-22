"""Jilin-1 Guangpu-01 and 02 (Chang Guang's hyperspectral imagers, JILIN-1 09 and 10): forge #174, redrawn 22 Dec 2026.

Metres, the app's axes for a satellite: the cameras to the Earth (+Z), the big fixed panel standing off the sky side, cells to the sky (-Z).

PUBLISHED (Chang Guang's own pages, read 2026-12-22): Jilin-1 GP01 and GP02 launched 21 January 2019 from Jiuquan; a multispectral
imager and short-, medium- and long-wave infrared cameras and other payloads with on-board processing: 5 m over a 110 km swath in
26 bands, 100 m and 150 m in the infrared (jl1.cn/EWeb product page 676; the 5 m spectral series, jl1.cn product page 4254).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's renditions of GP01/02 and of the spectral series on its own pages; not free, in no
file): one big nearly square panel of dark blue cells in a brown frame, standing off the body on dark struts that cross behind it;
along one edge a white radiator of eight tiles in two columns, as tall as the panel; the body behind in gold foil, crowded with
boxes; two small white cones at the foot.
OURS (not published): every size: the 1.25 x 1.15 m panel, the 1.0 x 0.9 x 0.42 m body, the radiator's 0.36 m depth, the two
camera housings on the Earth face (the renditions do not show that face).
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-guangpu"
YEL = "#E2B828"
CELL = "#2A1E24"


def build():
    m = Model("jilin1-guangpu")
    BX, BY, BZ = 1.0, 0.9, 0.42
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xyYzZ", seed=111, panels=(2, 1), crinkle=0.02)
    # the big panel standing off the sky side on struts, cells to the sky
    zp = -BZ / 2 - 0.16
    jilin.panel(m, (-0.05, 0, zp), (0, 1, 0), (1, 0, 0), 1.15, 1.25, (14, 15), "#2C3A8C", frame_col="#5A4A32", back_col="#3A3F48", line_col="#5A68A0")
    m.add("struts", "body", "#1C1E22", merge([rod((sx * 0.5, sy * 0.5, zp + 0.02), (-sx * 0.25, -sy * 0.2, -BZ / 2 - 0.01), 0.012, 6)
                                             for sx, sy in ((1, 1), (-1, -1), (1, -1), (-1, 1))]
                                            + [rod((x, y, zp + 0.02), (x * 0.8, y * 0.8, -BZ / 2 - 0.01), 0.016, 6) for x in (-0.4, 0.3) for y in (-0.4, 0.4)]))
    # the white radiator along +X: two columns of four tiles, as tall as the panel, on the body's side
    xr = BX / 2 + 0.02
    m.add("radiator-frame", "body", "#C9CED4", box((xr + 0.01, 0, -0.03), (0.02, 1.15, 0.5), faces="yYzZ"))
    tiles = [grid((xr + 0.02, -0.5 + 0.29 * j + 0.1 - 0.02, -0.03 + (i - 0.5) * 0.24), (0, 1, 0), (0, 0, 1), 0.27, 0.22) for i in range(2) for j in range(4)]
    m.add("radiator", "body", "#EDEFEE", merge(tiles))
    m.add("radiator-back", "body", "#C9CED4", box((xr + 0.01, 0, -0.03), (0.02, 1.15, 0.5), faces="x"))
    m.add("radiator-bolts", "body", "#2A2D33", merge([box((xr + 0.025, y, z), (0.01, 0.02, 0.02)) for y in (-0.52, 0.52) for z in (-0.25, 0.19)]))
    # boxes on the body's sides, two white cones at the foot (-Y), two camera housings on the Earth face
    m.add("side-boxes", "foil", FOIL_GOLD[1], merge([box((x, -BY / 2 - 0.06, z), (0.18, 0.1, 0.14), faces="xXyzZ") for x, z in ((-0.3, 0.05), (0.15, -0.05))]
                                                    + [box((-BX / 2 - 0.06, y, 0.0), (0.1, 0.2, 0.16), faces="xyYzZ") for y in (-0.2, 0.25)]))
    m.add("cones", "body", "#ECE4CF", merge([frustum((x, -BY / 2 - 0.01, 0.1), (x, -BY / 2 - 0.2, 0.18), 0.035, 0.0, 10) for x in (-0.38, 0.38)]))
    for y in (-0.2, 0.2):
        m.add("camera-housing", "foil", FOIL_GOLD[2], box((-0.15, y, BZ / 2 + 0.13), (0.42, 0.32, 0.24), crinkle=0.012, seed=int(y * 10) + 7))
        m.add("camera-end", "body", "#1C1E22", box((-0.15, y, BZ / 2 + 0.26), (0.36, 0.26, 0.02), faces="Z"))
        m.add("camera-lens", "mirror", "#1A2230", disc((-0.15, y, BZ / 2 + 0.278), (0, 0, 1), 0.09, 14))
    m.add("fittings", "body", "#8E959F", merge([frustum((x, y, BZ / 2), (x, y, BZ / 2 + 0.08), 0.03, 0.03, 8) for x, y in ((0.3, -0.3), (0.3, 0.3), (0.42, 0.0))]))
    tracker(m, (0.42, -0.3, BZ / 2), (0.4, -0.3, 1), up=(1, 0, 0), r=0.03)
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
