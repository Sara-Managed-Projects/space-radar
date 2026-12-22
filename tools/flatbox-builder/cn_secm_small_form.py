"""ILLUSTRATIVE: a small satellite of about 1,000 kg from the Shanghai Engineering Center for Microsatellites (SECM), for Shijian-29B, the
companion launched with Shijian-29A, which no picture shows.

Metres, the app's axes: +Z the Earth face, the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. It is a form of the published maker, mass and size; the payload is not published, so none is drawn.
PUBLISHED: McDowell's GCAT (CC BY 4.0, S67403): maker SECM, bus 'SJ29', 1,000 kg, 1.0 m long, 1.5 m across, 5.0 m over the wings, 'Box + 2
Pan'; Gunter's Space Page sj-29 ('1000 kg ?' for 29B).
OURS: everything else -- the box's 1.3 x 1.5 x 1.2 m, a blanket of black and gold film, the panels' 1.0 m width (the length from the 5.0 m
span), the small antennas, the star tracker and the adapter ring.
"""
import cn_geokit as k
from cn_geokit import V, palette, FOLDS
import cn_clear  # noqa: E402

FILE_ID = "secm-small-form"
SX, SY, SZ = 1.3, 1.5, 1.2


def build():
    m = k.Model(FILE_ID)
    zf = SZ / 2
    m.add("structure", "body", k.GREY, k.box((0, 0, 0), (SX - 0.02, SY - 0.02, SZ - 0.02)))
    k.flib.blanket_box(m, "blanket", (0, 0, 0), (SX, SY, SZ), k.flib.FOIL_BLACK, faces="yYz", seed=3, cut=0.2, crinkle=0.015)
    k.flib.blanket_box(m, "blanket-gold", (0, 0, 0), (SX, SY, SZ), k.flib.FOIL_GOLD, faces="Z", seed=5, cut=0.2, crinkle=0.015)
    for sgn in (-1, 1):
        m.add("osr", "body", k.WHITE_OSR, k.box((sgn * (SX / 2 + 0.02), 0, 0), (0.02, SY * 0.9, SZ * 0.9)))
    k.small_dish(m, "deck-dish", (0.3, 0.35, zf), (0.2, 0.2, 1), 0.22, post=0.15)
    k.gp.omni(m, (-0.4, -0.5, zf), (0, 0, 1), 0.35)
    k.flib.tracker(m, V(-0.35, 0.55, zf), (-0.3, 0.4, 1.0), r=0.035)
    m.add("adapter", "body", k.SILVER_D, k.frustum((0, 0, -zf), (0, 0, -zf - 0.1), 0.42, 0.42, 20, caps=False))
    m.add("thruster", "body", k.GREY, k.merge([k.frustum((sx * 0.45, sy * 0.55, -zf), (sx * 0.47, sy * 0.57, -zf - 0.08), 0.02, 0.04, 6, caps=False) for sx in (-1, 1) for sy in (-1, 1)]))
    k.wings(m, SX, 5.0, 1, 1.0, (4, 5), yoke=0.3, sada=0.12)
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
