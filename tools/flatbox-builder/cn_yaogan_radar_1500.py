"""A Yaogan radar-class satellite of about 1,500 kg (Yaogan 47 and the Yaogan 50s): an ILLUSTRATIVE form, not a picture of any of them.

Metres, the app's axes: the radar antenna's radiating face toward the Earth (+Z), its length along Y, the two wings along X, the
cells to +Y.

PUBLISHED: J. McDowell's GCAT (CC BY 4.0): Yaogan 47 about 1,500 kg, 3.0 m long, 2.0 m across, 12 m span (maker not known); Yaogan
50-01 (SAST) and 50-02 (CAST) about 1,500 kg, 4.0 m long, 2.0 m across, 10 m span, a bus of their own (YG50); all "Box + 2 Pan".
Wikipedia's Yaogan list gives "SAR (presumed)" for both series: Yaogan 47 in a 97.5 degree orbit of 297 x 492 km (CZ-4B, 9 Dec 2025),
Yaogan 50 in a 142 degree retrograde orbit near 960 km (CZ-6A from Taiyuan, 2026) (en.wikipedia.org/wiki/Yaogan). Gunter's Space
Page: Yaogan 50 "possibly radar", about 1,500 kg, four launches in 2026 (space.skyrocket.de/doc_sdat/yaogan-50.htm); Yaogan 47
about 1,500 kg (space.skyrocket.de/doc_sdat/yaogan-47.htm).
NOTHING PUBLIC SHOWS THESE CRAFT: no photograph, render or patch of either series was found.
OURS (not published, a form of the published mass, size and presumed role): a 1.8 x 1.6 x 2.2 m box in gold blanket with white
radiators; on the Earth face a 4.0 x 1.2 m planar radar antenna of four hinged segments (the GCAT length), tilted 20 degrees to
look to one side, its face a field of pale tile modules; two wings of two 1.7 x 1.5 m panels (about 10 m span); a gimballed
downlink dish, star trackers, thrusters and the separation ring. None of it is a claim about the real craft.
"""
import math

import flib
from flib import *  # noqa: F401,F403
import cn_clear  # noqa: E402

FILE_ID = "yaogan-radar-1500kg-form"
BX, BY, BZ = 1.8, 1.6, 2.2
WHITE = "#E6E8E6"
DARK = "#1E2126"
GREY = "#8F97A3"
PLATE = "#2E3238"
TILE = "#C8CDD3"
SARBACK = "#3A3F48"


def build():
    m = Model(FILE_ID)
    bc = V(0, 0, BZ / 2)
    m.add("structure", "body", DARK, box(bc, (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", bc, (BX, BY, BZ), FOIL_GOLD, faces="xXz", seed=21, cut=0.36, crinkle=0.018, panels=(2, 2))
    # +Y and -Y: white radiators in grey frames, gold blanket strips above and below
    for s in (-1, 1):
        yf = s * (BY / 2 + 0.012)
        m.add("radiator", "body", WHITE, box((0, yf, BZ * 0.5), (BX - 0.1, 0.02, BZ * 0.7)))
        m.add("radiator-frame", "body", GREY, merge([box((-BX / 2 + 0.05 + (BX - 0.1) * k / 4, yf + s * 0.006, BZ * 0.5), (0.03, 0.02, BZ * 0.71)) for k in range(5)]))
        for z in (BZ * 0.07, BZ * 0.93):
            if s > 0:
                blanket(m, "blanket-strip", V(0, yf, z), (0, 0, 1), (1, 0, 0), BZ * 0.14, BX, FOIL_GOLD, seed=5, cut=0.36, panels=(1, 2))
            else:
                blanket(m, "blanket-strip", V(0, yf, z), (1, 0, 0), (0, 0, 1), BX, BZ * 0.14, FOIL_GOLD, seed=6, cut=0.36, panels=(2, 1))
    # THE RADAR ANTENNA on the Earth face: a frame on two pylons, tilted about Y, four segments along Y with hinge seams
    top = BZ
    tilt = math.radians(20)
    n = V(math.sin(tilt), 0, math.cos(tilt))              # the radiating face's normal
    ux = V(math.cos(tilt), 0, -math.sin(tilt))            # across the antenna
    R = np.column_stack([ux, V(0, 1, 0), n])
    ac = V(0.0, 0.0, top + 0.42)
    AL, AW, AT = 4.0, 1.2, 0.08
    seg = AL / 4
    for k in range(4):
        yc = -AL / 2 + seg * (k + 0.5)
        c = ac + V(0, yc, 0)
        m.add("sar-back", "body", SARBACK, box(c, (AW, seg - 0.02, AT), R, faces="xXyYz"))
        m.add("sar-face", "body", "#9AA1AB", box(c, (AW, seg - 0.02, AT), R, faces="Z"))
        tiles = [box(c + n * (AT / 2 + 0.004) + ux * (-AW / 2 + 0.06 + (AW - 0.12) * (i + 0.5) / 6) + V(0, -seg / 2 + 0.05 + (seg - 0.1) * (j + 0.5) / 4, 0),
                     ((AW - 0.12) / 6 - 0.025, (seg - 0.1) / 4 - 0.025, 0.006), R, faces="Z") for i in range(6) for j in range(4)]
        m.add("sar-tile", "body", TILE, merge(tiles))
        # the back's ribs
        m.add("sar-rib", "body", DARK, merge([box(c - n * (AT / 2 + 0.02) + ux * x, (0.04, seg - 0.06, 0.04), R) for x in (-0.4, 0.0, 0.4)]))
    m.add("sar-hinge", "body", DARK, merge([box(ac + V(0, -AL / 2 + seg * k, 0) + ux * x - n * 0.02, (0.1, 0.06, 0.1), R) for k in (1, 2, 3) for x in (-0.45, 0.45)]))
    # the pylons from the deck to the antenna's back, and a deck plate
    m.add("deck", "body", PLATE, box((0, 0, top + 0.02), (BX - 0.04, BY - 0.04, 0.04)))
    for y in (-0.5, 0.5):
        for x in (-0.55, 0.55):
            back = ac + V(0, y, 0) + ux * x - n * (AT / 2 + 0.04)
            m.add("pylon", "body", GREY, rod(V(x * 0.9, y, top + 0.04), back, 0.03, 6))
    m.add("feed-box", "body", DARK, box((0, 0, top + 0.14), (0.8, 0.9, 0.2)))
    blanket_box(m, "feed-blanket", V(0, 0, top + 0.14), (0.82, 0.92, 0.2), FOIL_BLACK, faces="xXyY", seed=3, cut=0.4, crinkle=0.01, panels=(1, 1))
    harness(m, [(0.4, 0.45, top + 0.24), (0.55, 0.5, ac[2] - 0.15)], 0.02, "#C9C6BC")
    # downlink: a gimballed dish under the body (-Z face's edge) and star trackers on the -X side
    gimbal_dish(m, "downlink", V(0.55, -0.5, 0.0), (0.0, -0.3, -1), 0.22, 0.07, arm=0.2, dish_col=WHITE, back_col=WHITE, arm_col=DARK)
    tracker(m, (-BX / 2 - 0.02, -0.4, BZ - 0.35), (-1, -0.3, 0.6), up=(0, 0, 1), r=0.045)
    tracker(m, (-BX / 2 - 0.02, 0.0, BZ - 0.35), (-1, 0.3, 0.6), up=(0, 0, 1), r=0.045)
    # underneath: separation ring, tank dome, thrusters, whips
    m.add("adapter", "body", "#9AA1AB", frustum((0, 0, -0.01), (0, 0, -0.15), 0.55, 0.55, 28, caps=False))
    m.add("adapter-flange", "body", GREY, disc((0, 0, -0.15), (0, 0, -1), 0.58, 28, r_in=0.48))
    m.add("tank", "body", "#B9BEC6", frustum((0, 0, -0.01), (0, 0, -0.12), 0.38, 0.22, 16))
    for sx in (-1, 1):
        for sy in (-1, 1):
            q = V(sx * (BX / 2 - 0.12), sy * (BY / 2 - 0.12), -0.01)
            m.add("thruster", "body", GREY, frustum(q, q + V(0, 0, -0.09), 0.02, 0.042, 8, caps=False))
    m.add("whip", "body", WHITE, merge([rod((-0.7, sy * 0.65, 0), (-0.72, sy * 0.68, -0.45), 0.01, 4) for sy in (-1, 1)]))
    # THE WINGS: two panels a side
    for sgn in (-1, 1):
        array_wing(m, sgn, sgn * BX / 2, 2, 1.7, 1.5, (6, 5), yoke=0.4, cell_col="#22335F", frame_col="#3A3F48", back_col=DARK,
                   line_col="#8F97A3", z=BZ * 0.45)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#B9BEC6"): GREY, (None, "#C9C6BC"): WHITE, (None, "#1A2230"): DARK,
                       (None, "#E9EBEE"): WHITE, (None, "#C9CED6"): WHITE, (None, "#3A3F48"): SARBACK, (None, "#2E3238"): PLATE,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#24272D"): FOIL_BLACK[0]})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
