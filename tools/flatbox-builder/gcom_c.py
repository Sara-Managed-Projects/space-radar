"""GCOM-C (SHIKISAI), JAXA's climate imager, launched 23 Dec 2017 on H-IIA, NORAD 43065.

REDRAWN 22 Dec 2026 (the owner's licence rule): the first file came out of a private tool whose layout was read off pictures on a site
whose terms forbid reuse. This drawing is read off JAXA's own render on its project page, LOOKED AT ONLY
(global.jaxa.jp/projects/sat/gcom_c/, image gcom_c_main_001.jpg, all rights reserved; nothing of it is in the file).
READ OFF THE RENDER: a squat box in crinkled gold blanket with its instruments on the Earth face and one side; a lighter box with dark
windows (SGLI's visible camera) and a scanner drum beside a dark cooler (its infrared scanner); white radiators on a side face; two
wings of narrow dark panels in white frames on long open yokes, three panels on one side and two on the other.
PUBLISHED (JAXA's page, read 2026-12-22): 'Weight 2000kg', 'Power 4kw', design life 5 years, 798 km sun-synchronous orbit, H-IIA from
Tanegashima, launched December 23, 2017; SGLI (Wikipedia: 'Second generation GLobal Imager', UV to infrared).
OURS: every size: the 2.2 x 2.2 x 2.4 m box, the panels' 1.6 x 0.8 m, the yokes' 1.4 m, the instruments' boxes.
Metres, the app's axes: SGLI's windows to the Earth (+Z), the wings along X with their cells on +Y.
No coplanar layers: windows, radiators and cells are cut flush or stand clear.
"""
import flib
from flib import *  # noqa: F401,F403

FILE_ID = "gcom-c"
B, H = 2.2, 2.4
CELL = "#1B2236"
FRAME = "#D5D8DB"
DARK = "#23262C"
WHITE = "#E4E5E1"
GREY = "#9AA1AB"


def instruments(m):
    z = H / 2
    # SGLI-VNR: a lighter box with three dark windows looking down
    vc = V(-0.45, 0.2, z + 0.32)
    flib.blanket_box(m, "vnr-foil", vc, (0.9, 1.1, 0.6), ["#D9D2B8", "#CFC6A6", "#E2DCC6"], faces="xXyY", seed=71, panels=(1, 1))
    wm, sm = flib.flush_field(vc + V(0, 0, 0.3 + 0.001), (1, 0, 0), (0, 1, 0), 0.9, 1.1, 1, 3, margin=0.12, gap=0.1)
    m.add("vnr-windows", "mirror", "#0F1217", wm)
    m.add("vnr-face", "body", WHITE, sm)
    # SGLI-IRS: the scanner drum on its fork and the dark cooler
    ic = V(0.5, -0.35, z)
    m.add("irs-box", "body", "#C6BE9C", box(ic + V(0, 0, 0.25), (0.8, 0.8, 0.5)))
    m.add("irs-drum", "body", GREY, frustum(ic + V(-0.3, 0, 0.7), ic + V(0.3, 0, 0.7), 0.22, 0.22, 20))
    m.add("irs-drum-port", "mirror", "#0F1217", box(ic + V(0, 0, 0.92 + 0.012), (0.3, 0.14, 0.02)))
    m.add("irs-fork", "body", GREY, merge([box(ic + V(sx * 0.36, 0, 0.6), (0.06, 0.3, 0.22)) for sx in (-1, 1)]))
    m.add("cooler", "body", DARK, box(ic + V(0, -0.62, 0.3), (0.7, 0.44, 0.04)))
    m.add("cooler-shade", "body", WHITE, merge([box(ic + V(sx * 0.37, -0.62, 0.4), (0.03, 0.44, 0.2)) for sx in (-1, 1)]))
    # antennas on the Earth face
    m.add("antenna", "body", WHITE, frustum((0.75, 0.75, z + 0.01), (0.75, 0.75, z + 0.25), 0.1, 0.06, 12))
    m.add("antenna", "body", WHITE, frustum((-0.85, -0.8, z + 0.01), (-0.85, -0.8, z + 0.18), 0.08, 0.05, 12))


def build():
    m = Model(FILE_ID)
    flib.blanket_box(m, "bus-foil", (0, 0, 0), (B, B, H), FOIL_GOLD, faces="xXyYzZ", seed=61, panels=(3, 3), crinkle=0.02)
    # white radiators on -Y and +Y standing clear of the blanket, cut into tiles
    for s in (-1, 1):
        uv = ((0, 0, 1), (1, 0, 0), 1.2, 1.5, 2, 3) if s > 0 else ((1, 0, 0), (0, 0, 1), 1.5, 1.2, 3, 2)  # each faces out
        el, ln = flib.flush_field((0, s * (B / 2 + 0.045), -0.3), *uv, margin=0.03, gap=0.02)   # clear of the crinkles
        m.add("radiator", "body", WHITE, el)
        m.add("radiator-line", "body", GREY, ln)
        m.add("radiator-edge", "body", GREY, box((0, s * (B / 2 + 0.0225), -0.3), (1.5, 0.045, 1.2), faces="xXzZ"))
    instruments(m)
    # the sky end: the launch ring and two star trackers
    m.add("ring", "body", GREY, frustum((0, 0, -H / 2 - 0.02), (0, 0, -H / 2 - 0.12), 0.6, 0.58, 32, caps=False))
    m.add("ring", "body", GREY, disc((0, 0, -H / 2 - 0.12), (0, 0, -1), 0.58, 32, r_in=0.52))
    for sx in (-1, 1):
        flib.tracker_clear(m, (sx * 0.7, 0.7, -H / 2 - 0.02), (sx * 0.3, 0.3, -1), up=(1, 0, 0), r=0.07)
    # the wings: three panels on -X, two on +X, on long open yokes
    for s, n in ((-1, 3), (1, 2)):
        flib.array_wing_flush(m, s, s * (B / 2 + 0.02), n, 1.6, 0.8, (8, 4), yoke=1.4, gap=0.06, cell_col=CELL, frame_col=FRAME,
                              back_col="#3A3F48", line_col="#3C455A", sada_col=DARK, z=0.2, thick=0.05, sada_r=0.16)
    fold = {"#3A3F48": DARK, "#1E2025": DARK, "#2E3238": DARK, "#C6BE9C": "#CFC6A6", "#E2DCC6": WHITE}
    return palette(m, {(None, k): v for k, v in fold.items()})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
