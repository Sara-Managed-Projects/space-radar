"""Jilin-1 Kuanfu-02 (Chang Guang's 200 kg class wide-swath imagers: JILIN-1 KUANFU 02A and the six 02B): forge #174, redrawn
22 Dec 2026.

Metres, the app's axes for a satellite: the camera's foot on the Earth face (+Z), the wings along X, flat, cells to the sky (-Z).

PUBLISHED (Chang Guang's own page for its 150 km wide-swath series, Kuanfu-02 the representative craft, read 2026-12-22): 0.5 m
panchromatic and 2 m multispectral over a swath better than 150 km, push-broom, inertial and multi-target imaging, 200 kg class
(jl1.cn product page 4253).
READ OFF A PICTURE, LOOKED AT ONLY (Chang Guang's rendition of Kuanfu-02 on that page; not free, in no file): a silver-grey metal top
block with a raised rounded plate, brackets and small fittings on its lid and a star tracker on one side; under it a body in pale
champagne foil, cut by a seam at mid-height, its lower half narrowing on two sides to the foot; dark pads at the foot's corners;
two long, narrow wings of two panels each out of the top block, flat, dark cells under a fine white grid in a tan frame.
OURS (not published): every size: the 0.95 x 0.85 x 0.3 m top block, the 0.9 x 0.8 m body over 0.75 m, the 0.62 m foot, the four
1.05 x 0.42 m panels; the camera's opening under the foot (the rendition does not show that face).
"""
import jilin
from jilin import *  # noqa: F401,F403

FILE_ID = "jilin1-kuanfu02"


def build():
    m = Model("jilin1-kuanfu02")
    CH = ("#D9CFA4", "#CBBF8E", "#E3DBB8")   # pale champagne film
    TX, TY, TZ = 0.95, 0.85, 0.3
    zt0 = -0.55                               # the top block's sky lid
    zj = zt0 + TZ                             # the top block meets the body
    zm, zf = zj + 0.38, zj + 0.75             # the seam, the foot
    hx, hy, hxf = 0.45, 0.4, 0.31
    # the body: an upper box and a lower half narrowing on +-X, each face a crinkled sheet
    faces = []
    for sx in (-1, 1):
        faces.append(quad((sx * hx, -sx * hy, zj), (sx * hx, sx * hy, zj), (sx * hx, sx * hy, zm), (sx * hx, -sx * hy, zm), 2, 3, 0.012, 5 + sx, outward=(sx, 0, 0)))
        faces.append(quad((sx * hx, -sx * hy, zm), (sx * hx, sx * hy, zm), (sx * hxf, sx * hy, zf), (sx * hxf, -sx * hy, zf), 2, 3, 0.012, 9 + sx, outward=(sx, 0, 0.5)))
    for sy in (-1, 1):
        faces.append(quad((-hx, sy * hy, zj), (hx, sy * hy, zj), (hx, sy * hy, zm), (-hx, sy * hy, zm), 3, 2, 0.012, 13 + sy, outward=(0, sy, 0)))
        faces.append(quad((-hx, sy * hy, zm), (hx, sy * hy, zm), (hxf, sy * hy, zf), (-hxf, sy * hy, zf), 3, 2, 0.012, 17 + sy, outward=(0, sy, 0)))
    for k, f in enumerate(faces):
        m.add("body-foil", "foil", CH[k % 3], f)
    m.add("seam", "body", "#A89C70", merge([box((0, sy * (hy + 0.004), zm), (2 * hx, 0.012, 0.025), faces="yYzZ") for sy in (-1, 1)]
                                          + [box((sx * (hx + 0.004), 0, zm), (0.012, 2 * hy, 0.025), faces="xXzZ") for sx in (-1, 1)]))
    m.add("foot-plate", "body", "#8E8A78", box((0, 0, zf + 0.01), (2 * hxf, 2 * hy, 0.02), faces="Z"))
    m.add("foot-aperture-rim", "body", DARK, frustum((0, 0, zf + 0.02), (0, 0, zf + 0.06), 0.17, 0.17, 20, caps=False))
    m.add("foot-aperture", "mirror", "#1A2230", disc((0, 0, zf + 0.03), (0, 0, 1), 0.17, 20))
    m.add("pads", "body", "#2A2D33", merge([box((sx * (hxf - 0.04), sy * (hy - 0.04), zf + 0.035), (0.08, 0.08, 0.05)) for sx in (-1, 1) for sy in (-1, 1)]))
    m.add("pad-feet", "body", "#B9BEC6", merge([box((sx * (hxf - 0.04), sy * (hy - 0.04), zf + 0.07), (0.1, 0.1, 0.02)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the metal top block: grey sides, a lighter lid with a raised rounded plate, brackets and fittings
    m.add("top-block", "body", "#A9B0BA", box((0, 0, zt0 + TZ / 2), (TX, TY, TZ), faces="xXyYZ"))
    m.add("top-lid", "body", "#BCC3CC", box((0, 0, zt0 + TZ / 2), (TX, TY, TZ), faces="z"))
    m.add("lid-plate", "body", "#8E959F", plate([(x, y, zt0 - 0.015) for x, y in ((-0.25, -0.02), (0.2, -0.02), (0.24, 0.02), (0.24, 0.1), (0.2, 0.14), (-0.25, 0.14), (-0.29, 0.1), (-0.29, 0.02))], 0.03, n=(0, 0, -1)))
    m.add("lid-post", "body", "#6E747E", frustum((0.0, -0.18, zt0), (0.0, -0.18, zt0 - 0.08), 0.02, 0.016, 8))
    m.add("brackets", "body", "#D7DBE0", merge([box((x, y, zt0 - 0.02), (0.08, 0.04, 0.04)) for x, y in ((-0.4, -0.36), (0.4, -0.36), (-0.4, 0.36), (0.4, 0.36), (0.05, -0.36), (-0.1, 0.36))]))
    m.add("side-fittings", "body", "#5A5F68", merge([box((x, -TY / 2 - 0.012, zt0 + z), (0.03, 0.024, 0.03)) for x in (-0.3, -0.1, 0.12, 0.3) for z in (0.08, 0.2)]))
    tracker(m, (0.25, -TY / 2 - 0.01, zt0 + 0.22), (0.3, -1, 0.3), up=(0, 0, 1), r=0.035)
    # two long narrow wings of two panels out of the top block, flat, cells to the sky (-Z)
    zw = zt0 + 0.04
    for s in (-1, 1):
        m.add("hinge", "body", "#C9CED4", merge([box((s * (TX / 2 + 0.03), y, zw), (0.06, 0.05, 0.04)) for y in (-0.12, 0.12)]))
        for i in range(2):
            jilin.panel(m, (s * (TX / 2 + 0.06 + 0.525 + i * 1.08), 0, zw), (s, 0, 0), (0, -s, 0), 1.05, 0.42, (16, 6), "#23262E",
                        frame_col="#C8A870", line_col="#DADDE0", back_col="#3A3F48")
        m.add("hinge", "body", "#C9CED4", merge([box((s * (TX / 2 + 0.06 + 1.065), y, zw), (0.04, 0.05, 0.035)) for y in (-0.12, 0.12)]))
    return jilin.fold(m)


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
