"""Chuangxin-1 (CX-1, 2003, 2008, 2011, 2014) and Chuangxin-3 (2013), CAS's store-and-forward communications microsatellites (SECM /
SIMIT), drawn from a photograph of the flight craft.

Metres, the app's axes: the antenna face on +Z, the adapter on -Z; there are no wings (the cells are on the body).

PUBLISHED: Gunter's Space Page (cx-1.htm): a mini store-and-forward communications satellite of CAS (the Institute of
Microsystem and Information Technology), SAST and Shanghai Telecom, 88 kg, "Solar cells, batteries"; cx-3.htm describes CX-3 in the
same words, about 100 kg. GCAT (McDowell, CC BY 4.0): 2003-049B, 2008-056B, 2011-068A, 2014-051B, 2013-037B: SECM, bus "CX", 88 to
100 kg, 0.5 m long, 0.5 m across, "Box".
READ OFF PICTURES, LOOKED AT ONLY: the photograph on Gunter's Space Page (cx1__1.jpg, credited SIMIT) of the craft on its stand:
a box a little taller than wide, every side covered with body-mounted cells in thin silver frames (dark blue-black cells, a few
pale tags), bright metal edges and corner rails, two short white whips and a small white post on the top, a red cover on a
corner; under it a low separation ring on a spider of struts.
OURS (not published): the body 0.52 x 0.52 x 0.6 m, the cell counts, the whips' length, the ring's size. CX-3 is drawn with this
file because both sources give it the same bus and role; nothing shows CX-3 itself.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, WHITE, GREY, DARK

FILE_ID = "chuangxin-1"
BX, BY, BZ = 0.52, 0.52, 0.6
CELLD = "#1C2236"
FRAMEC = "#C3C9D0"


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", FRAMEC, box((0, 0, 0), (BX, BY, BZ)))
    # body-mounted cells on the four sides, in a silver frame, with a few pale tags
    tags = []
    for n, u in (((1, 0, 0), (0, 1, 0)), ((-1, 0, 0), (0, -1, 0)), ((0, 1, 0), (-1, 0, 0)), ((0, -1, 0), (1, 0, 0))):
        n, u = V(n), V(u)
        v = V(0, 0, 1)
        c = n * (BX / 2 + 0.002)
        # panel() puts cells on u x v = n
        panel(m, c, u, v, BX - 0.04, BZ - 0.06, (7, 9), cell_col=CELLD, frame_col=FRAMEC, back_col=FRAMEC, thick=0.004, gap=0.006, border=0.012, label="body-cells")
        for (a, b) in ((-0.12, 0.15), (0.08, -0.05), (-0.05, -0.2)):
            tags.append(box(c + n * 0.008 + u * a + v * b, (0.05, 0.006, 0.02) if abs(n[0]) < 0.5 else (0.006, 0.05, 0.02), None))
    m.add("tag", "body", "#C27A34", merge(tags))
    # edge rails
    rails = [box(V(sx * BX / 2, sy * BY / 2, 0), (0.025, 0.025, BZ + 0.01)) for sx in (-1, 1) for sy in (-1, 1)]
    m.add("rail", "body", "#D7DBDF", merge(rails))
    top = BZ / 2
    m.add("top", "body", "#B9BEC6", box((0, 0, top + 0.005), (BX + 0.01, BY + 0.01, 0.01)))
    panel(m, V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX - 0.08, BY - 0.08, (5, 5), cell_col=CELLD, frame_col=FRAMEC, back_col=FRAMEC, thick=0.004, gap=0.006, border=0.012, label="top-cells")
    whip(m, V(0.18, 0.2, top + 0.016), (0.1, 0.1, 1), 0.32)
    whip(m, V(-0.18, 0.2, top + 0.016), (-0.1, 0.1, 1), 0.32)
    m.add("post", "body", WHITE, frustum(V(0.0, -0.18, top + 0.016), V(0.0, -0.18, top + 0.09), 0.02, 0.02, 8))
    m.add("post-cap", "body", WHITE, lib.sphere(V(0.0, -0.18, top + 0.09), 0.03, 4, 8))
    # the far end: the separation ring on a spider of struts
    bot = -BZ / 2
    m.add("bottom", "body", "#B9BEC6", box((0, 0, bot - 0.005), (BX, BY, 0.01)))
    ringz = bot - 0.12
    m.add("sep-ring", "body", GREY, frustum((0, 0, ringz + 0.03), (0, 0, ringz - 0.02), 0.15, 0.15, 20, caps=False))
    m.add("sep-flange", "body", GREY, disc((0, 0, ringz - 0.02), (0, 0, -1), 0.17, 20, r_in=0.12))
    struts = []
    for k in range(4):
        a = math.radians(45 + 90 * k)
        p = V(math.cos(a) * 0.15, math.sin(a) * 0.15, ringz + 0.03)
        for d in (-0.08, 0.08):
            struts.append(rod(p, V(math.cos(a) * 0.22 + d * math.sin(a), math.sin(a) * 0.22 - d * math.cos(a), bot - 0.01), 0.008, 4))
    m.add("spider", "body", DARK, merge(struts))
    return palette(m, {(None, "#3A3F48"): DARK})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
