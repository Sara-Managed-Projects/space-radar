"""ILLUSTRATIVE: a CAST geostationary satellite of the 10,000 to 12,000 kg class, for TJS-11, TJS-20, TJS-23, TJS-25 and Yaogan-41, which no
picture shows.

Metres, the app's axes: +Z the Earth deck, the wings along X, the cells to +Y.

THIS DRAWS NO ONE CRAFT. It is a form of the published maker, mass and size; the payloads are not published (GCAT's 'dish?' carries its own
question mark), so none is drawn.
PUBLISHED: McDowell's GCAT (CC BY 4.0): S59020, S66142, S67226, S69474 TJS-11, 20, 23, 25: maker CAST, bus 'TJS11', 10,000 kg, 7.0 m long,
4.0 m across, 30 m over the wings, 'Box+ 2 pan+dish?'; S58582 Yaogan-41: maker CAST, bus 'YG41', 12,000 kg, 7.0 m long, 4.0 m across, 40 m
over the wings, 'Box+ 2 pan?'. Gunter's Space Page tjs-11 (TJS 11, 20, 23, 25 as one series, CAST, '10000 kg ?') and yaogan-41 ('12000 kg ?').
LOOKED AT ONLY, for the size class's general look: the renders of CAST's heaviest bus, the DFH-5 (Gunter's Space Page dfh-5, sj-20): a tall
box in copper-gold blanket, long wings. No source names the DFH-5 for these craft, so its cross-shaped wings are NOT drawn.
OURS: the box's 3.0 x 3.2 x 5.6 m inside GCAT's 7.0 x 4.0 m, two straight wings of four panels to 34 m (between GCAT's 30 and 40 m), the
deck's dishes, omnis and tower.
"""
import cn_geokit as k
from cn_geokit import palette, FOLDS
import cn_clear  # noqa: E402

FILE_ID = "cast-heavy-form"


def build():
    m = k.Model(FILE_ID)
    k.geo_form(m, 3.0, 3.2, 5.6, 34.0, 4, 3.0, (7, 9), yoke=1.4, xbrace=True, seed=131, foil="#C27A34",
               dishes=((-0.3, -0.3, 0.6), (0.35, 0.3, 0.45), (0.35, -0.35, 0.3)))
    cn_clear.hidden(m)  # the inside faces a blanket covers (the coplanar rule; cn_clear.py)
    return palette(m, {**FOLDS})


if __name__ == "__main__":
    k.finish(build(), FILE_ID)
