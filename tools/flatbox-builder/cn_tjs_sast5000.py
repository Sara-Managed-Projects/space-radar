"""TJS-2, TJS-5, TJS-6 and TJS-13 (Tongxin Jishu Shiyan; called Huoyan-1 with a question mark by Gunter's Space Page), SAST's
geostationary craft of 2017 to 2021 and the TJS-13 of 2024 in a 12-hour orbit.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

PUBLISHED: maker SAST, 'SAST-5000 ?', about 4,000 kg, two deployable arrays (Gunter's Space Page tjs-2, which lists TJS 2, 5, 6 and 13 as
one series; its application 'Early warning ?'); McDowell's GCAT (CC BY 4.0, S41911, S44978, S47613, S62188): maker SISE (SAST's Shanghai
Institute of Satellite Engineering), bus 'FY-4?' for 2, 5 and 6 and 'TJS13' for 13, 4,000 kg, 5.0 m long, 2.5 m across, 30 m over the
wings, 'Box+ 2 panels'.
READ OFF PICTURES, LOOKED AT ONLY: SAST's render of TJS-5 on Gunter's Space Page tjs-2 (tjs-5__1, copyright held by its owner): a tall box
in crinkled gold blanket; along one wall and past the far end two large white panels at an angle to each other (radiators); thin rod
antennas standing on the deck; two wings of three panels on short yokes.
OURS (not published): the box's 2.3 x 2.1 x 3.2 m, the white panels' sizes and angle, the rods' number, the panels' 2.2 m width (the length
from the 30 m span). Nothing on the Earth deck is drawn beyond what the render shows: the payload is not published.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "tjs-sast-5000"
SX, SY, SZ = 2.3, 2.1, 3.2
SPAN = 30.0
WHITE_PANEL = "#E6E8E6"


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=k.GOLD, seed=81, rad_tiles=(4, 7), engine_r=(0.08, 0.3, 0.7), ring=0.55)
    k.deck(m, SX, SY, SZ, omnis=((-0.8, 0.8), (0.8, -0.8)), sensor=(0.0, 0.8))
    blanket_top = k.lib.box((0.0, 0.0, zf + 0.25), (1.3, 1.2, 0.5), crinkle=0.025, seed=3, div=0.22)
    m.add("deck-box", "foil", k.GOLD_L, blanket_top)
    m.add("rod-antenna", "body", k.WHITE, k.merge([k.rod(V(x, y, zf), V(x, y, zf + 0.9), 0.015, 4) for (x, y) in ((-0.7, 0.6), (0.7, 0.6), (0.0, -0.75))]))
    # the two large white panels: one flat against the west wall and running 1.2 m past the far end, one hinged off its edge at an angle
    y0 = -(SY / 2 + 0.12)
    m.add("white-panel", "body", WHITE_PANEL, k.box((0.0, y0, -0.6), (SX * 0.9, 0.06, SZ + 0.6)))
    m.add("white-panel-frame", "body", k.SILVER_D, k.merge([k.box((s * SX * 0.45, y0, -0.6), (0.04, 0.08, SZ + 0.62)) for s in (-1, 1)]))
    hinge = V(SX * 0.45, y0, -0.6)
    R = k.rot((0, 0, 1), -35)
    m.add("white-panel", "body", WHITE_PANEL, k.box(hinge + R @ V(0.75, 0, 0), (1.5, 0.05, SZ * 0.85), R=R))
    m.add("white-panel-strut", "body", k.SILVER_D, k.merge([k.rod(V(SX * 0.3, y0, z), hinge + R @ V(1.2, 0, 0) + V(0, 0, z + 0.6), 0.02, 4) for z in (-1.4, 0.4)]))
    k.wings(m, SX, SPAN, 3, 2.2, (8, 12), yoke=0.8, sada=0.4)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
