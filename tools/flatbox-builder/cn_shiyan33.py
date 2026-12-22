"""Shiyan-33 (2026), a PLA experimental satellite launched from Jiuquan in March 2026, drawn from Vantor's satellite-to-satellite images
of it in orbit (23 Aug and 10 Nov 2026), as the press reproduced them in December 2026.

Metres, the app's axes: the antenna face on +Z, the two wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0), 2026-064A: maker CAST, 2,500 kg (its size fields, 2.5 x 0.8 m and a 2.5 m span, are a placeholder
and are not used). The press on Vantor's images (Dec 2026): "roughly SUV-sized", solar panels "spanning about 10 meters", steerable
(gimballed) thrusters, star trackers, a fixed antenna, rib-like protrusions on a side.
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved, Vantor; nothing of them is in any file): the 10 Nov image with Vantor's own 10 m
scale bar (as The Next Web shows it) and the 23 Aug image (as GadgetReview shows it). Against the bar: each wing about 2.3 m wide and
3.4 m long, the whole about 9.8 m tip to tip; each wing two panels hinged end to end, each panel's cells in two long strips with thin
light lines between them and a few small light studs; the wings on short arms from the middle of the side faces. The body a box in
bright crinkled gold film on most faces, the launch adapter ring on one face; one side ("side 1") dark, with a large pale square
plate and gold strips; the fixed antenna at one upper corner, its back wrapped in silver crinkled insulation; a cluster of gimballed
nozzles on short brackets along a lower edge; two star trackers at a corner; a white box low on one side; ribs along a side.
OURS (not published): the body's 2.3 x 2.2 x 2.0 m, the antenna's 1.2 m and its insulated back, its tilt, the nozzles' number and the brackets' sizes,
the ribs' count, every small part's size and place. The weapon payload reported by the press is not shown in any picture and is
not drawn.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, thrusters, sensor, ring, radiator, WHITE, GREY, DARK
from clib import dish
import cn_clear  # noqa: E402

FILE_ID = "shiyan-33"
BX, BY, BZ = 2.3, 2.2, 2.0


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    # the gold film on every face but side 1 (+Y), which is dark
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xXyzZ", seed=71, cut=0.24, crinkle=0.024, panels=(3, 3))
    blanket(m, "side-1", V(0, BY / 2 + 0.012, 0), (1, 0, 0), (0, 0, 1), BX, BZ, FOIL_BLACK, seed=72, cut=0.3, crinkle=0.01, panels=(2, 2))
    # side 1: the large pale square plate and the gold strips beside it, flush in one plane (one plate, cut by its own lines)
    radiator(m, V(-0.25, BY / 2 + 0.014, -0.1), (0, 1, 0), (1, 0, 0), 1.15, 1.15, col="#C9CDD2", line_col="#9EA4AC", nl=1, label="plate")
    m.add("gold-strip", "body", FOIL_GOLD[0], merge([box(V(0.72, BY / 2 + 0.045, -0.55 + 0.3 * k), (0.55, 0.03, 0.1)) for k in range(5)]))
    # the ribs along the -Y side
    m.add("rib", "body", GREY, merge([box(V(-0.8 + 0.4 * k, -BY / 2 - 0.05, 0.0), (0.05, 0.1, BZ - 0.4)) for k in range(5)]))
    top, bot = BZ / 2, -BZ / 2
    # the fixed antenna at the -X/-Y upper corner, tilted out; its back in silver crinkled insulation
    a = V(-BX / 2 + 0.3, -BY / 2 + 0.3, top + 0.25)
    ax = unit(V(-0.45, -0.45, 1))
    m.add("antenna-post", "body", GREY, merge([rod(V(-BX / 2 + 0.55 + dx, -BY / 2 + 0.55 + dy, top), a - ax * 0.2, 0.05, 8) for dx, dy in ((0.25, 0), (0, 0.25), (-0.1, -0.1))]))
    blanket_box(m, "antenna-back", a - ax * 0.05, (1.25, 1.25, 0.5), FOIL_SILVER, faces="xXyYZz", seed=77, cut=0.14, crinkle=0.05, panels=(3, 3))
    m.add("antenna-back-core", "body", GREY, box(a - ax * 0.05, (1.23, 1.23, 0.48)))
    m.add("antenna", "body", "#D4D8DD", dish(a + ax * 0.22, ax, 0.6, 0.18, seg=22))
    m.add("antenna-feed", "body", DARK, rod(a + ax * 0.22, a + ax * 0.65, 0.025, 5))
    # gimballed nozzles on brackets along the lower +X/+Y edge
    for k in range(4):
        b = V(BX / 2 + 0.04, 0.15 + 0.25 * k, bot + 0.18)
        m.add("thruster-bracket", "body", GREY, merge([box(b + V(0.06, 0, 0), (0.12, 0.05, 0.05)), box(b + V(0.13, 0, -0.04), (0.05, 0.08, 0.1))]))
        thrusters(m, [b + V(0.13, 0, -0.09)], (0.25, 0.1, -1), r=0.04, length=0.13, col="#B0A27E")
    # star trackers at the +X/-Y upper corner, a sun sensor, a whip
    tracker(m, V(BX / 2 - 0.2, -BY / 2 + 0.2, top), (0.4, -0.4, 1), r=0.055)
    tracker(m, V(BX / 2 - 0.45, -BY / 2 + 0.15, top), (0.2, -0.6, 1), r=0.055)
    sensor(m, V(0.6, 0.6, top), (0, 0, 1), r=0.05)
    whip(m, V(BX / 2 - 0.15, BY / 2 - 0.15, top), (0.2, 0.2, 1), 0.5)
    # the white box low on the -X side
    m.add("white-box", "body", WHITE, box(V(-BX / 2 - 0.16, 0.45, bot + 0.35), (0.3, 0.85, 0.35)))
    # the launch adapter ring on the anti-Earth face, the apogee engine inside it
    ring(m, bot - 0.01, 0.6, 0.1)
    m.add("engine", "body", "#7B6A55", frustum((0, 0, bot - 0.02), (0, 0, bot - 0.32), 0.07, 0.17, 14, caps=False))
    # THE WINGS: two 1.7 x 2.3 m panels end to end a side, each panel's cells in two long strips, on a short arm from the side's middle
    for s in (-1, 1):
        x0 = s * BX / 2
        m.add("sada", "body", DARK, frustum((x0, 0, 0), (x0 + s * 0.12, 0, 0), 0.1, 0.08, 10))
        m.add("arm", "body", GREY, merge([rod((x0 + s * 0.12, 0, 0), (x0 + s * 0.4, 0, k * 0.7), 0.03, 6) for k in (-1, 1)]))
        for i in range(2):
            c = V(x0 + s * (0.42 + 0.85 + i * 1.75), 0, 0)
            panel(m, c, (s, 0, 0), (0, 0, -s), 1.7, 2.3, (6, 8), cell_col="#2B2E36", frame_col="#2A2D33", back_col="#3A3F48")
            m.add("strip-line", "body", "#9AA3B2", box(c + V(0, 0.017, 0), (1.66, 0.006, 0.025), faces="Y"))
            m.add("stud", "body", "#C9CED6", merge([box(c + V(dx, 0.018, dz), (0.03, 0.008, 0.03), faces="Y") for dx, dz in ((-0.4, 0.6), (0.45, -0.55))]))
            if i == 0:
                m.add("hinge", "body", "#C9CED6", box(c + V(s * 0.875, 0, 0), (0.05, 0.05, 2.3)))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#7B6A55"): GREY,
                       (None, "#33373F"): FOIL_BLACK[0], (None, "#24272D"): FOIL_BLACK[0], (None, "#9AA1AB"): GREY, (None, "#9EA4AC"): GREY,
                       (None, "#B0A27E"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
