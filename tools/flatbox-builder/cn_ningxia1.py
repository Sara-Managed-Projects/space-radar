"""Ningxia-1 (Zhongzi 1-01..1-05, launched 13 Nov 2019 on a Long March 6), Ningxia Jingui Information Technology's smallsats built by DFH
Satellite Co., drawn from Xinhua's video of their final assembly and encapsulation.

Metres, the app's axes: +Z the top (the end that faced up on the dispenser), the stowed-panel back on -Y, the wings along X, cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S44779-S44783 and the second group): maker DFHZ, bus 'NX-1', 100 kg, 'Box + 2 pan?' (its 0.5 x
0.2 m and 1.0 m span are marked doubtful and are not used). Xinhua's video of the launch (13 Nov 2019): 'mainly used for remote
sensing detection'.
READ OFF PICTURES, LOOKED AT ONLY (all rights reserved, Xinhua / New China TV; nothing of them is in any file): the video stills as
newspace.im reproduces them -- four craft on trolleys in the clean room, the stack round the dispenser's black column, the
fairing closing. Each craft a tall box about as high as a person's chest: its front and one side in crinkled gold blanket, a white
square plate high on the front and an octagonal patch antenna with a grey cross low on it; the other side a silver honeycomb plate
with rows of holes and small grey boxes; a white faceted antenna cover standing out from an upper corner of each side; a gold box
low on the side; a white bar of patches slanted across the top; the back (on the dispenser) black, with the stowed panels in white
and gold frames.
OURS (not published): the body's 0.62 x 0.52 x 1.05 m (against the people beside it), the wings' deployed state (one 0.95 x 0.62 m
panel each side, hinged off the back's edges), every part's size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_syparts import panel, whip, sensor, ring, radiator, WHITE, GREY, DARK
import cn_clear  # noqa: E402

FILE_ID = "ningxia-1"
BX, BY, BZ = 0.62, 0.52, 1.05


def faceted(m, c, out, r=0.13):
    """The white faceted antenna cover: an eight-sided drum standing out of a side, its end bevelled."""
    c, out = V(c), unit(V(out))
    m.add("ant-cover", "body", WHITE, frustum(c, c + out * 0.16, r, r, 8))
    m.add("ant-cover", "body", WHITE, frustum(c + out * 0.16, c + out * 0.22, r, r * 0.7, 8))


def build():
    m = Model(FILE_ID)
    m.add("structure", "body", DARK, box((0, 0, 0), (BX - 0.02, BY - 0.02, BZ - 0.02)))
    blanket_box(m, "blanket", (0, 0, 0), (BX, BY, BZ), FOIL_GOLD, faces="xYZ", seed=101, cut=0.16, crinkle=0.016, panels=(1, 2))
    # +X: the silver honeycomb plate with its rows of holes (flush cells) and small grey boxes
    radiator(m, V(BX / 2 + 0.002, 0, 0), (1, 0, 0), (0, 1, 0), BY - 0.03, BZ - 0.03, col="#C9CDD2", line_col="#8F97A3", nl=6, label="honeycomb")
    m.add("side-box", "body", GREY, merge([box(V(BX / 2 + 0.04, dy, dz), (0.06, 0.1, 0.08)) for dy, dz in ((-0.12, 0.05), (0.1, -0.2), (-0.05, -0.32))]))
    # +Y front: the white square plate high, the octagonal patch antenna low
    radiator(m, V(0.06, BY / 2 + 0.002, 0.22), (0, 1, 0), (1, 0, 0), 0.3, 0.3, col="#E4E6E8", nl=1, label="plate")
    m.add("patch-oct", "body", "#C9CDD2", frustum((-0.1, BY / 2, -0.2), (-0.1, BY / 2 + 0.03, -0.2), 0.1, 0.1, 8))
    m.add("patch-cross", "body", GREY, merge([box((-0.1, BY / 2 + 0.032, -0.2), (0.18, 0.004, 0.02)), box((-0.1, BY / 2 + 0.032, -0.2), (0.02, 0.004, 0.18))]))
    # the faceted antenna covers at the upper corners of both sides, the gold box low on -X
    faceted(m, V(BX / 2 + 0.01, 0.12, BZ / 2 - 0.16), (1, 0.2, 0))
    faceted(m, V(-BX / 2 - 0.01, 0.12, BZ / 2 - 0.16), (-1, 0.2, 0))
    blanket_box(m, "low-box", V(-BX / 2 - 0.07, 0.05, -BZ / 2 + 0.12), (0.14, 0.22, 0.16), FOIL_GOLD, faces="xyYZ", seed=103, cut=0.1, crinkle=0.01, panels=(1, 1))
    m.add("low-box-core", "body", DARK, box(V(-BX / 2 - 0.07, 0.05, -BZ / 2 + 0.12), (0.13, 0.21, 0.15)))
    m.add("sensor-sq", "body", WHITE, box((-0.15, BY / 2 + 0.03, BZ / 2 - 0.1), (0.07, 0.05, 0.07)))
    # the white bar of patches slanted across the top
    R = rot((1, 0, 0), -25)
    m.add("patch-bar", "body", WHITE, box(V(0, -0.02, BZ / 2 + 0.07), (0.14, 0.42, 0.04), R=R))
    m.add("patch", "body", "#C9CDD2", merge([box(V(0, -0.15 + 0.13 * k, BZ / 2 + 0.07) + R @ V(0, 0, 0.022), (0.1, 0.08, 0.004), R=R) for k in range(3)]))
    m.add("bar-post", "body", GREY, merge([rod((0, y, BZ / 2), (0, y, BZ / 2 + 0.06), 0.012, 5) for y in (-0.12, 0.08)]))
    # the black back with its interface; the separation fittings
    m.add("back", "body", "#22252B", box((0, -BY / 2 - 0.002, 0), (BX, 0.016, BZ)))
    m.add("sep-fitting", "body", GREY, merge([box((dx, -BY / 2 - 0.025, dz), (0.08, 0.04, 0.08)) for dx in (-0.2, 0.2) for dz in (-0.4, 0.4)]))
    # THE WINGS (deployed state ours): one panel a side, hinged off the back's edges, in white and gold frames, cells to +Y
    for s in (-1, 1):
        m.add("hinge", "body", WHITE, merge([box((s * (BX / 2 + 0.03), -BY / 2 + 0.02, dz), (0.06, 0.04, 0.06)) for dz in (-0.3, 0.3)]))
        panel(m, V(s * (BX / 2 + 0.06 + 0.475), -BY / 2 + 0.02, 0), (s, 0, 0), (0, 0, -s), 0.95, 0.62, (4, 3), cell_col="#1B1E26", frame_col="#E6E8E6", back_col="#C9A24A")
    cn_clear.hidden(m)
    return palette(m, {(None, "#3A3F48"): DARK, (None, "#2A2D33"): DARK, (None, "#2E3238"): DARK, (None, "#1E2025"): DARK, (None, "#9AA1AB"): GREY,
                       (None, "#8F97A3"): GREY})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
