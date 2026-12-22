"""Shijian-9A (SJ-9A, 2012), a technology satellite on CAST's CAST2000 bus: drawn as A CAST2000 technology satellite, the kind of thing
and not this exact one, for no picture of the craft was found that this project may follow.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0, S38860): maker SAST, bus 'CAST-2000', 800 kg, 2.9 m long, 2.5 m across, 8.6 m over the wings,
'Box + 2 Pan'. Wikipedia (CC BY-SA, Shijian): optical imaging and environmental monitoring; flew with Shijian-9B.
THE BUS'S LOOK, LOOKED AT ONLY (all rights reserved; nothing of it is in any file): CNSA's render of Gaofen-1, the CAST2000 platform
(as for the cast2000-form row): a gold-wrapped box, two wings of three panels on A-frame yokes.
OURS (not published; no picture followed): the body's 1.7 x 1.5 x 1.4 m (shared CAST2000 bus code, cn_tianhui1.cast2000_bus), three
1.0 x 1.2 m panels a wing to GCAT's 8.6 m; on the Earth face one camera barrel with its hood and a data horn; every size and place.
"""
import flib
from flib import *  # noqa: F401,F403
from cn_tianhui1 import cast2000_bus, WHITE, DARK, GREY, BLACKLENS
import cn_clear  # noqa: E402

FILE_ID = "shijian-9a"


def build():
    m = Model(FILE_ID)
    BX, BY, BZ = 1.7, 1.5, 1.4
    top = cast2000_bus(m, BX, BY, BZ, panels=3, plen=1.0, pw=1.2, foil=FOIL_GOLD, seed=21, cells=(5, 5))
    blanket(m, "deck", V(0, 0, top + 0.012), (1, 0, 0), (0, 1, 0), BX, BY, FOIL_SILVER, seed=23, cut=0.22, crinkle=0.01, panels=(2, 2))
    # the camera: a short wide barrel in black blanket with a white hood ring, off centre
    c = V(-0.25, 0.1, top)
    blanket_box(m, "camera", c + V(0, 0, 0.25), (0.62, 0.62, 0.5), FOIL_BLACK, faces="xXyY", seed=25, cut=0.2, crinkle=0.012, panels=(1, 1))
    m.add("camera-core", "body", DARK, box(c + V(0, 0, 0.25), (0.6, 0.6, 0.5)))
    m.add("camera-hood", "body", WHITE, frustum(c + V(0, 0, 0.5), c + V(0, 0, 0.66), 0.27, 0.3, 20, caps=False))
    m.add("camera-mouth", "mirror", BLACKLENS, disc(c + V(0, 0, 0.51), (0, 0, 1), 0.26, 20))
    tracker(m, V(0.5, -0.55, top), (0.3, -0.5, 1), up=(1, 0, 0), r=0.05, body_col=DARK, baffle_col=WHITE)
    m.add("xband-horn", "body", WHITE, frustum((0.55, 0.5, top), (0.55, 0.5, top + 0.18), 0.04, 0.08, 12, caps=False))
    cn_clear.hidden(m)
    return palette(m, {(None, "#2A2D33"): DARK, (None, "#1E2025"): DARK, (None, "#2E3238"): DARK, (None, "#9AA1AB"): GREY, (None, "#B9BEC6"): GREY,
                       (None, "#3A3F48"): DARK, (None, "#33373F"): DARK, (None, "#24272D"): DARK, (None, "#B1B8C1"): "#C3C9D0", (None, "#D1D6DC"): "#C3C9D0"})


if __name__ == "__main__":
    flib.finish(build(), FILE_ID)
