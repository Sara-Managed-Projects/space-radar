"""Shiyan-33 (2026), a PLA experimental satellite launched from Jiuquan in March 2026, drawn from a commercial satellite-to-satellite
image of it in orbit.

Metres, the app's axes: the antenna face on +Z, the two wings along X, the cells to +Y.

PUBLISHED: Gunter's Space Page (sy-33.htm): about 2500 kg; "approximately the size of an SUV", "equipped with maneuvering thrusters
and a fixed antenna", "Its solar panels span approximately 10 m, with each panel measuring about 2.5 x 3.5 m"; steerable thrusters
seen in commercial imagery. GCAT (McDowell, CC BY 4.0), 2026-064A: CAST, 2500 kg, 2.5 m long, 0.8 m across, 2.5 m span (GCAT's
size fields here are a placeholder; the published span and panel size are used).
READ OFF PICTURES, LOOKED AT ONLY: the image of the craft in orbit on Gunter's Space Page (sy-33__1.jpg, credited Vantor): a near-
cubic body, its top in bright crinkled silver film round a grey fixed antenna in a housing, its sides dark; a cluster of small
nozzles low on the body; on each side ONE wide panel of dark cells divided by thin light lines into four long strips, on a short
arm from the body's middle.
OURS (not published): the body 2.3 x 2.3 x 2.0 m, the antenna's 0.9 m and its housing, the nozzles' number and place, every small
part. The weapon payload reported by the press is not shown in any picture and is not drawn.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, WHITE, GREY, DARK
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "shiyan-33"
BX, BY, BZ = 2.3, 2.3, 2.0


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_BLACK, faces="xXyYz", seed=71, cut=0.28, crinkle=0.02, panels=(2, 2))
    top = BZ / 2
    blanket(m, "top", V(0, 0, top + 0.014), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=73, cut=0.2, crinkle=0.026, panels=(3, 3))
    # the fixed antenna in its housing on the top
    h = V(-0.2, 0.15, top + 0.02)
    blanket_box(m, "housing", h + V(0, 0, 0.3), (1.2, 1.1, 0.6), FOIL_SILVER, faces="xXyY", seed=77, cut=0.2, crinkle=0.024, panels=(1, 1))
    m.add("housing-core", "body", GREY, box(h + V(0, 0, 0.3), (1.18, 1.08, 0.6)))
    m.add("antenna", "body", "#9AA1AB", dish(h + V(0, 0, 0.62), (0, 0.2, 1), 0.45, 0.16, seg=22))
    m.add("antenna-feed", "body", DARK, rod(h + V(0, 0, 0.62), h + V(0, 0.07, 0.95), 0.025, 5))
    # nozzles low on the body: steerable thruster clusters on the lower corners
    pts = []
    for sx in (-1, 1):
        for sy in (-1, 1):
            for k in range(3):
                pts.append(V(sx * (BX / 2 + 0.01), sy * (BY / 2 - 0.25 - 0.18 * k), -BZ / 2 + 0.25))
    m.add("thruster-block", "body", GREY, merge([box(V(sx * (BX / 2 + 0.06), sy * (BY / 2 - 0.43), -BZ / 2 + 0.25), (0.12, 0.6, 0.22)) for sx in (-1, 1) for sy in (-1, 1)]))
    thrusters(m, [p + V(np.sign(p[0]) * 0.1, 0, 0) for p in pts], (0, 0, -1), r=0.035, length=0.12, col="#C9A24A")
    whip(m, V(BX / 2 - 0.15, -BY / 2 + 0.15, top), (0.2, -0.2, 1), 0.6)
    tracker(m, V(0.7, -0.7, top), (0.3, -0.3, 1), r=0.05)
    tracker(m, V(0.85, -0.45, top), (0.4, -0.1, 1), r=0.05)
    sensor(m, V(-0.85, -0.85, top), (0, 0, 1), r=0.05)
    ring(m, -BZ / 2 - 0.01, 0.75, 0.12)
    m.add("engine", "body", "#7B6A55", frustum((0, 0, -BZ / 2 - 0.13), (0, 0, -BZ / 2 - 0.45), 0.07, 0.2, 14, caps=False))
    # THE WINGS: one 3.5 x 2.5 m panel a side, its cells in four long strips, on a short arm from the body's middle
    for s in (-1, 1):
        x0 = s * BX / 2
        m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + s * 0.12, 0, 0), 0.1, 0.08, 10))
        m.add("arm", "body", GREY, rod((x0 + s * 0.12, 0, 0), (x0 + s * 0.35, 0, 0), 0.035, 6))
        c = V(x0 + s * (0.35 + 1.75), 0, 0)
        panel(m, c, (s, 0, 0), (0, 0, -s), 3.5, 2.5, (14, 10), cell_col="#2B3550", frame_col="#2A2D33", back_col="#3A3F48")
        m.add("strip-line", "body", "#9AA3B2", merge([box(c + V(0, 0.022, -1.25 + 2.5 * k / 4), (3.44, 0.004, 0.02), faces="Y") for k in range(1, 4)]))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#7B6A55"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#9AA1AB"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
