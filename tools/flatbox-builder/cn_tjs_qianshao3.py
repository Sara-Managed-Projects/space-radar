"""TJS-1, TJS-4 and TJS-9 (Tongxin Jishu Shiyan 1, 4, 9; 2015-2021), CAST's geostationary 'communications technology test' craft that
GCAT names Qianshao-3 (with its own question mark): drawn as A CAST geostationary satellite with a large dish, the kind of thing and
not any one craft, for no picture of them is public.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

PUBLISHED: GCAT (McDowell, CC BY 4.0; S40892, S44637, S50574): maker CAST, bus 'DFH-4?', 4,000 kg (2,500 kg dry), 5.0 m long, 2.5 m
across, 32 m over the wings, 'Box+ 2 panels +dish'.
OURS (not published; no picture followed): the box's 2.4 x 2.5 x 3.6 m; GCAT's dish drawn as one large reflector of 4.2 m on a boom
over the Earth deck (its size and place are ours); the DFH-4 family's straight wings of three panels with crossing struts; the deck's
omnis and Earth sensor; every size and place.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS

FILE_ID = "tjs-qianshao-3"
SX, SY, SZ = 2.4, 2.5, 3.6
SPAN = 32.0


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    k.bus(m, SX, SY, SZ, foil=k.GOLD, seed=73, rad_tiles=(5, 8), engine_r=(0.09, 0.32, 0.7), ring=0.6)
    k.deck(m, SX, SY, SZ, omnis=((-0.9, 0.95), (0.9, 0.95)), sensor=(-0.5, -0.9))
    # GCAT's 'dish': one large reflector on a boom from the deck's -Y edge, looking down at the Earth
    base = V(0.0, -SY / 2 + 0.3, zf)
    m.add("boom-root", "body", k.GREY, k.box(base + V(0, 0, 0.15), (0.5, 0.4, 0.3)))
    m.add("boom", "body", k.SILVER_D, k.rod(base + V(0, 0, 0.3), base + V(0, -0.9, 1.6), 0.06, 8))
    k.gp.reflector(m, "reflector", (0.0, -SY / 2 - 0.9, zf + 2.1), (0, 0.25, 1), 2.1, 2.1, 0.35, up=(1, 0, 0), arm_from=tuple(base + V(0, -0.9, 1.6)), feed=False, ribs=12)
    m.add("feed-tower", "body", k.SILVER_D, k.frustum((0.0, 0.2, zf), (0.0, 0.2, zf + 0.9), 0.18, 0.12, 12))
    m.add("feed", "body", k.WHITE, k.frustum((0.0, 0.2, zf + 0.9), (0.0, 0.05, zf + 1.15), 0.12, 0.2, 12, caps=False))
    k.wings(m, SX, SPAN, 3, 2.4, (8, 12), yoke=1.4, sada=0.4, xbrace=True)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
