"""TJS-2, TJS-5, TJS-6 and TJS-13 (Tongxin Jishu Shiyan; 2017 onward), SISE's (SAST's) geostationary 'communications technology test'
craft: drawn as A SAST geostationary test satellite, the kind of thing and not any one craft, for no picture of them is public.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S41911, S44978, S47613): maker SISE, bus 'FY-4?', 4,000 kg (2,500 kg dry), 5.0 m long, 2.5 m
across, 30 m over the wings, 'Box+ 2 panels'; GCAT names them Huoyan-1 to -3 (with its own doubt).
OURS (not published; no picture followed): the box's 2.3 x 2.1 x 3.2 m; no payload is published, so the deck carries only a low
blanketed equipment box, TT&C omnis, an Earth sensor and whips; OSR radiators north and south; straight wings of three panels on
plain V yokes to GCAT's 30 m; every size and place.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "tjs-sast-5000"
SX, SY, SZ = 2.3, 2.1, 3.2
SPAN = 30.0


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=k.GOLD_D, patch=(k.GOLD, k.GOLD_L), seed=83, rad_tiles=(4, 7), engine_r=(0.08, 0.3, 0.7), ring=0.55)
    k.deck(m, SX, SY, SZ, omnis=((-0.8, 0.8), (0.8, -0.8)), sensor=(0.0, 0.8))
    m.add("deck-box", "foil", k.GOLD_L, k.lib.box((0.0, -0.1, zf + 0.2), (1.2, 1.0, 0.4), crinkle=0.025, seed=5, div=0.22))
    m.add("rod-antenna", "body", k.WHITE, k.merge([k.rod(V(x, y, zf), V(x, y, zf + 0.7), 0.015, 4) for (x, y) in ((-0.8, -0.8), (0.8, 0.8))]))
    k.flib.tracker(m, V(SX * 0.3, -SY / 2 - 0.02, zf - 0.4), (0.2, -1.0, 0.4))
    k.wings(m, SX, SPAN, 3, 2.2, (8, 12), yoke=0.9, sada=0.4)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
