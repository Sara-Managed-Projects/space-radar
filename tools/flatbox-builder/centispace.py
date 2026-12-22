"""Future Navigation's CentiSpace navigation-augmentation satellites, shared by centispace_1.py and centispace_2.py: forge #174.

Metres, the app's axes for a satellite: the navigation antenna on the Earth face (+Z), the two wings along X with their cells on +Y.

READ OFF PICTURES, LOOKED AT ONLY (Future Navigation's renditions as Gunter's Space Page prints them; not free, in no file): a box in
gold foil cut by silver bands, a pale dome on the sky end, two wings of three long blue panels on short yokes, a camera barrel and
small antennas on the sides. Both renditions share that layout; the first craft's box is tall and narrow and its wings short, the
production craft's box squat and its wings long.
"""
import flib
from flib import *  # noqa: F401,F403

SILVER = "#C3C9D0"
DARK = "#2A2D33"
WHITE = "#E4E6E3"
CELL = "#2B3F8C"


def build(m, BX, BY, BZ, plen, pw, nwing, cells, laser=False, camera=False):
    flib.blanket_box(m, "body-foil", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyYzZ", seed=9, panels=(2, 3))
    # silver bands round the box and the dark edge rails
    m.add("bands", "body", SILVER, merge([box((0, 0, z), (BX + 0.07, BY + 0.07, 0.04), faces="xXyY") for z in (-BZ * 0.18, BZ * 0.22)]))
    m.add("rails", "body", DARK, merge([box((sx * BX / 2, sy * BY / 2, 0), (0.052, 0.052, BZ + 0.01)) for sx in (-1, 1) for sy in (-1, 1)]))
    # the sky end: a pale dome on a short drum (the GNSS antenna), a small black box beside it
    s0 = V(0, 0, -BZ / 2 - 0.012)
    m.add("dome-drum", "body", SILVER, frustum(s0, s0 + V(0, 0, -0.05), 0.12, 0.12, 20))
    m.add("dome", "body", WHITE, lathe(s0 + V(0, 0, -0.05), (0, 0, -1), [(0.12, 0.0), (0.1, 0.04), (0.06, 0.07), (0.0, 0.08)], seg=20))
    m.add("sky-box", "body", DARK, box((BX * 0.3, BY * 0.25, -BZ / 2 - 0.03), (0.1, 0.08, 0.06)))
    if laser:
        # the laser terminal: a gimballed head in a silver fork on the sky end
        lc = V(-BX * 0.28, -BY * 0.2, -BZ / 2 - 0.02)
        m.add("laser-fork", "body", SILVER, merge([box(lc + V(sx * 0.06, 0, -0.05), (0.015, 0.05, 0.1)) for sx in (-1, 1)]))
        m.add("laser-head", "body", DARK, frustum(lc + V(0, 0, -0.08), lc + V(0, -0.06, -0.1), 0.045, 0.04, 14))
    # the Earth face: the navigation antenna (a ring of short helices round a patch) and the TT&C whips
    e0 = V(0, 0, BZ / 2 + 0.004)
    m.add("nav-plate", "body", SILVER, frustum(e0, e0 + V(0, 0, 0.02), 0.17, 0.17, 24))
    m.add("nav-patch", "body", WHITE, frustum(e0 + V(0, 0, 0.02), e0 + V(0, 0, 0.035), 0.08, 0.075, 16))
    m.add("nav-helix", "body", "#B5663A", merge([frustum(e0 + V(0.13 * math.cos(a), 0.13 * math.sin(a), 0.02), e0 + V(0.13 * math.cos(a), 0.13 * math.sin(a), 0.1), 0.018, 0.016, 8)
                                                 for a in np.linspace(0, 2 * math.pi, 6, endpoint=False)]))
    m.add("whip", "body", WHITE, merge([rod((sx * BX * 0.42, -BY * 0.42, BZ / 2), (sx * (BX * 0.42 + 0.08), -BY * 0.42 - 0.08, BZ / 2 + 0.35), 0.004, 4) for sx in (-1, 1)]))
    if camera:
        cc = V(BX * 0.15, -BY / 2 - 0.004, BZ * 0.1)
        m.add("camera", "body", WHITE, frustum(cc, cc + V(0, -0.14, 0.03), 0.06, 0.06, 16, caps=False))
        m.add("camera-lens", "mirror", "#1A2230", disc(cc + V(0, -0.13, 0.03), (0, -1, 0.2), 0.05, 16))
    tracker(m, (-BX * 0.3, -BY / 2 - 0.004, -BZ * 0.3), (0, -1, -0.5), up=(0, 0, 1), r=0.028)
    # the two wings: out of the +/-X faces near the sky end, cells on +Y
    zw = -BZ * 0.25
    for s in (-1, 1):
        flib.array_wing(m, s, s * BX / 2, nwing, plen, pw, cells, yoke=0.14, gap=0.025, cell_col=CELL, frame_col="#C9CED4", back_col="#3A3F48",
                        line_col="#8C96B0", sada_col=DARK, z=zw, thick=0.025, sada_r=0.05)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#3A3F48"): DARK, (None, "#8E959F"): SILVER, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK})
